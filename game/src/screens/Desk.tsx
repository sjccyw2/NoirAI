// Conan's desk, between cases: the arc across cases (arc.ts). TRIAL BUILD: there only when an arc is being tried.
//
// The desk is seen from above, with his things on it. A thing can be picked up for a closer look, and he says
// something about it that is never the truth. He can be asked about himself, aloud or by typing: a bare question
// gets a joke, and a deduction made from what is on the desk gets the admission. His words are written by a text
// model on the Worker that holds only as much of the truth as he could be made to admit tonight, and are said
// aloud in his own voice by a short session with no microphone, as the room's lines are at the gathering. The
// boss's words reach the game the same way as there: through a listener that says nothing and writes them down.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ApiError, MOCK, api } from '../api';
import { AFTER, ARCS, type DeskState, type Exhibit, FILE, GLASS_FROM, type Paper, coins, lastCaseOf, lineId, namedInLast, onDesk, stageNow, useArc } from '../arc';
import '../arc.css';
import { PARTNER, PARTNER_FIRST, asset, partnerPortrait } from '../cases';
import { type Spoken, speakLine } from '../live/line';
import { LiveSession, type LiveStatus } from '../live/session';
import type { DeskResponse, Turn } from '../shared';
import { play } from '../sound';
import { type LogLine, useStore } from '../store';
import { TOUR_CASE } from '../tour';
import { Corner, Icon, Key } from '../ui';

/** How long the boss may pause mid-thought before what they said is put to him. */
const BREATH_MS = 800;
/** An upright phone, where the desk is laid out in two rows (arc.css has the same test). */
const NARROW = '(max-aspect-ratio: 4 / 5)';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const STATUS: Record<LiveStatus, string> = {
  connecting: 'Connecting',
  standby: 'Waiting for you to speak',
  live: 'Listening',
  closed: 'The line has dropped',
  error: 'Not connected',
};

/** The desk's conversation as the director is given it. A thing picked up is told as something the boss did. */
const turns = (log: LogLine[]): Turn[] =>
  log.slice(-14).map((l) => (l.role === 'assistant' ? { role: 'assistant', text: l.text } : { role: 'user', text: l.role === 'evidence' ? `(${l.text})` : l.text }));

export function Desk() {
  const arcId = useArc((s) => s.arc)!;
  const arc = ARCS[arcId];
  const stage = useArc(stageNow);
  const desk = useArc((s) => s.desks[arcId]);
  const closed = useArc((s) => s.closed);
  const force = useArc((s) => s.force);
  const purse = useMemo(() => coins({ closed, force }), [closed, force]);
  const up = useStore((s) => s.up);
  const go = useStore((s) => s.go);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const typing = input === 'text';

  const [open, setOpen] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [you, setYou] = useState('');
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [status, setStatus] = useState<LiveStatus>('connecting');
  const [muted, setMuted] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState('');
  const [draft, setDraft] = useState('');
  const [glass, setGlass] = useState<'down' | 'up' | 'grey'>('down');
  const [reading, setReading] = useState(false);
  /**
   * The grey file, handed over: its case, where it has been written, opened like any other (from its verdict, its
   * case file or its beginning). Where it has not, what is in the file so far.
   */
  const openFile = () => {
    const c = lastCaseOf(arcId);
    if (!c) return setReading(true);
    const state = useStore.getState().cases[c.id];
    go(state?.result ? { name: 'verdict', caseId: c.id } : state?.briefed ? { name: 'board', caseId: c.id } : { name: c.opening ? 'open' : 'brief', caseId: c.id });
  };
  const [attempt, setAttempt] = useState(0);
  const [narrow, setNarrow] = useState(() => matchMedia(NARROW).matches);
  useEffect(() => {
    const query = matchMedia(NARROW);
    const sync = () => setNarrow(query.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const stageEl = useRef<HTMLElement>(null);
  const listener = useRef<LiveSession | null>(null);
  const line = useRef<Spoken | null>(null);
  const alive = useRef(true);
  const performing = useRef(false);
  const mutedRef = useRef(false);
  const typingRef = useRef(typing);
  typingRef.current = typing;
  /** Counts what he has been given to say: a new thing to say cuts off the one before. */
  const turn = useRef(0);
  const waiting = useRef<string[]>([]);
  const breath = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** One question is answered at a time. */
  const asking = useRef<Promise<void>>(Promise.resolve());

  const patch = useCallback((change: (d: DeskState) => DeskState) => useArc.getState().patch(arcId, change), [arcId]);
  const write = useCallback((role: LogLine['role'], text: string) => patch((d) => ({ ...d, log: [...d.log, { id: lineId(), role, text }].slice(-300) })), [patch]);

  /** He speaks: each line in his own voice, one after another. Something new to say cuts off what he was saying. */
  const perform = useCallback(
    async (lines: string[]) => {
      const mine = ++turn.current;
      line.current?.cancel();
      line.current = null;
      if (!lines.length) return;
      for (const text of lines) write('assistant', text);
      // The microphone is closed while he speaks, so that he is not heard as the boss.
      performing.current = true;
      listener.current?.setMuted(true);
      setYou('');
      for (const [i, text] of lines.entries()) {
        if (!alive.current || turn.current !== mine) return;
        setCaption(text);
        setSpeaking(true);
        const more = i < lines.length - 1;
        if (typingRef.current) {
          if (more) await sleep(1400 + text.length * 45); // time to read it before the next one
        } else {
          const spoken = speakLine({ caseId: TOUR_CASE, characterId: PARTNER, line: text, setting: 'desk' }, { onLevel: (level) => stageEl.current?.style.setProperty('--voice', level.toFixed(3)) });
          line.current = spoken;
          const heard = await spoken.done;
          if (line.current === spoken) line.current = null;
          // The voice failed: the words are on the screen, and stay long enough to read.
          if (!heard && more && alive.current && turn.current === mine) await sleep(1400 + text.length * 45);
        }
      }
      if (turn.current !== mine) return;
      performing.current = false;
      setSpeaking(false);
      listener.current?.setMuted(mutedRef.current);
    },
    [write],
  );

  /** Takes in what the Worker answered: anything he has now admitted, and what he says. */
  const take = useCallback(
    (res: DeskResponse) => {
      patch((d) => ({
        ...d,
        out: Math.max(d.out, res.out),
        ...(res.small ? { small: res.small, seen: d.seen.includes('sixth') ? d.seen : [...d.seen, 'sixth'] } : {}),
        ...(res.seventh ? { seventh: res.seventh } : {}),
        ...(res.last ? { last: res.last } : {}),
      }));
      if (res.admitted) {
        play('reveal', 0.3);
        setToast(`${PARTNER_FIRST} has told you something true. It is in the transcript.`);
      }
      return perform(res.lines);
    },
    [patch, perform],
  );

  const request = useCallback(
    async (event: Parameters<typeof api.desk>[0]['event'], history: Turn[] = []) => {
      const state = useArc.getState();
      const d = state.desks[arcId];
      setBusy(true);
      try {
        await take(await api.desk({ arc: arcId, stage: stageNow(state), seen: d.seen, out: d.out, proof: namedInLast(arcId), event, history }));
      } catch (err) {
        if (alive.current) setToast(err instanceof ApiError ? err.message : `${PARTNER_FIRST} did not answer. Try again.`);
      } finally {
        if (alive.current) setBusy(false);
      }
    },
    [arcId, take],
  );

  /** The boss says something to him. */
  const ask = useCallback(
    (said: string) => {
      const text = said.trim();
      if (!text) return;
      asking.current = asking.current.then(async () => {
        if (!alive.current) return;
        const history = turns(useArc.getState().desks[arcId].log);
        write('user', text);
        setYou(text);
        await request({ type: 'say', text }, history);
      });
    },
    [arcId, request, write],
  );

  /** The boss picks something up. */
  const pick = useCallback(
    (e: Exhibit) => {
      const d = useArc.getState().desks[arcId];
      play('paper');
      setOpen(e.id);
      setGlass('down');
      setReading(false);
      if (!d.seen.includes(e.id)) patch((x) => ({ ...x, seen: [...x.seen, e.id] }));
      write('evidence', `picks up ${e.label.charAt(0).toLowerCase()}${e.label.slice(1)}`);
      // The grey file is the one thing he answers for through the Worker: what he says of it depends on what is out.
      if (e.id !== FILE) void perform([e.says]);
      else if (d.last) void perform([]);
      else void request({ type: 'file' });
    },
    [arcId, patch, perform, request, write],
  );

  // He greets the boss: at more length the first time at each stage. Arriving for the grey file, he is asked about that instead.
  useEffect(() => {
    alive.current = true;
    const state = useArc.getState();
    const now = stageNow(state);
    const wanted = state.reach && onDesk(arcId, now).find((e) => e.id === state.reach);
    state.setReach(null);
    if (wanted) pick(wanted);
    else {
      const first = state.desks[arcId].greeted < now;
      if (first) patch((d) => ({ ...d, greeted: now }));
      void perform([first ? arc.greetings[now] : arc.hello]);
    }
    return () => {
      alive.current = false;
      clearTimeout(breath.current);
      line.current?.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The listener: a live session that says nothing and writes down what the boss says.
  useEffect(() => {
    if (typing) {
      setStatus('live');
      return;
    }
    let live = true;
    const session = new LiveSession(
      { caseId: TOUR_CASE, characterId: PARTNER, mode: 'listen' },
      {
        onStatus: (s) => {
          if (!live) return;
          // A line that connects while he is speaking starts with the microphone closed.
          if ((s === 'live' || s === 'standby') && (performing.current || mutedRef.current)) session.setMuted(true);
          setStatus(s);
        },
        onCaption: (speaker, text) => {
          if (!live || speaker !== 'user' || performing.current) return;
          clearTimeout(breath.current);
          setYou(`${waiting.current.join(' ')} ${text}`.trim());
        },
        onTurn: (speaker, text) => {
          // Anything picked up while he is speaking is him, not the boss.
          if (!live || speaker !== 'user' || performing.current || !text.trim()) return;
          waiting.current.push(text.trim());
          clearTimeout(breath.current);
          breath.current = setTimeout(() => ask(waiting.current.splice(0).join(' ')), BREATH_MS);
        },
        onThinking: () => undefined,
        onLevel: () => undefined,
      },
    );
    listener.current = session;
    setStatus('connecting');
    void session.start();
    const hangUp = () => void session.close();
    window.addEventListener('pagehide', hangUp);
    return () => {
      live = false;
      listener.current = null;
      window.removeEventListener('pagehide', hangUp);
      void session.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typing, attempt]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 7000);
    return () => clearTimeout(t);
  }, [toast]);

  // Escape puts down whatever is in hand.
  useEffect(() => {
    if (!open && !drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (reading) setReading(false);
      else if (open) setOpen(null);
      else setDrawer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, drawer, reading]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    if (typing) ask(text);
    else listener.current?.say(text); // mock voice: the box stands in for the microphone
  }

  /**
   * The card's small lines, through the glass. What they say is asked of the Worker the first time, and asked again
   * once the last case has put a seventh under the sixth.
   */
  async function lookThrough(paper: Paper) {
    if (desk.small && !(paper.kind === 'terms' && paper.seventh && !desk.seventh)) return setGlass('up');
    if (stage < GLASS_FROM) return setGlass('grey');
    await request({ type: 'glass' });
    if (alive.current) setGlass(useArc.getState().desks[arcId].small ? 'up' : 'grey');
  }

  const things = onDesk(arcId, stage).filter((e) => e.id !== 'coins' || purse.length > 0);
  // On an upright phone the desk is too narrow to lay his things in a line: they go in two rows, the grey file last.
  const upper = Math.ceil(things.length / 2);
  const place = (e: Exhibit, i: number) => {
    if (!narrow) return e.at;
    const [row, col, cols] = i < upper ? [0, i, upper] : [1, i - upper, things.length - upper];
    return { ...e.at, x: (col + 0.5) / cols, y: row ? 0.7 : 0.26 };
  };
  const inHand = things.find((e) => e.id === open);
  const down = !typing && (status === 'closed' || status === 'error');
  const chip = busy ? 'thinking' : speaking ? 'live' : typing ? 'standby' : down ? 'error' : status;
  const chipLabel = busy ? 'Thinking' : speaking ? `${PARTNER_FIRST} is speaking` : typing ? 'Quiet mode' : muted && !down ? 'Your microphone is off' : STATUS[status];
  const idle = !busy && !speaking;
  const leave = () => up({ name: 'files' });

  return (
    <main className="deskroom" ref={stageEl}>
      <div className="deskroom-wood" style={{ backgroundImage: `url("${asset('art/desk.webp')}")` }} />

      <header className="deskroom-head">
        <button className="btn btn-quiet" onClick={leave}><Icon name="back" />Case files</button>
        <p className={`recorder recorder-${chip}`} role="status">
          <span className="recorder-dot" aria-hidden="true" />
          <span>{chipLabel}</span>
        </p>
        <Corner />
      </header>

      <div className="deskroom-top">
        <div className="desktop" role="group" aria-label={`What is on ${PARTNER_FIRST}'s desk`}>
          {things.map((e, i) => (
            <button
              key={e.id}
              className={`deskprop deskprop-${e.id} ${desk.seen.includes(e.id) ? '' : 'is-new'} ${e.id === FILE && desk.last ? 'is-handed' : ''}`}
              style={{ '--x': place(e, i).x, '--y': place(e, i).y, '--w': e.at.w, '--turn': `${e.at.turn}deg` } as React.CSSProperties}
              aria-label={e.label}
              onClick={() => pick(e)}
            >
              <img src={asset(e.art)} alt="" draggable={false} />
              {e.id === 'coins' && heap(e.paper, purse) > 3 && <span className="deskprop-count typed">{heap(e.paper, purse)}</span>}
              {/* His cup stands on the label until the day he hands the file over; after that there is only the ring it left. */}
              {e.id === FILE && <img className="deskprop-ring" src={asset('art/coffee.webp')} alt="" />}
              {e.id === FILE && <img className="deskprop-cup" src={asset('art/arc/cup.webp')} alt="" draggable={false} />}
              {/* Afterwards the file is gone, and the cup stands in the ring it left. */}
              {e.id === 'stain' && <img className="deskprop-cup deskprop-cup-home" src={asset('art/arc/cup.webp')} alt="" draggable={false} />}
              <span className="deskprop-tag typed">{e.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="deskroom-shade" />

      <div className="deskroom-talk">
        <div className="deskroom-plate">
          <img className={`deskroom-face ${speaking ? 'is-speaking' : ''}`} src={asset(partnerPortrait())} alt="" />
          <div>
            <p className="nameplate-role">Between cases</p>
            <p className="deskroom-name">{PARTNER_FIRST}'s desk</p>
          </div>
        </div>
        <div className="subtitles deskroom-subtitles" aria-live="polite">
          {you && <p className="subtitle subtitle-you">{you}</p>}
          {caption && <p className="subtitle">{caption}</p>}
          {idle && !you && (desk.log.length < 5 || (stage >= AFTER && !desk.seen.includes('reply'))) && (
            <p className="subtitle subtitle-hint">
              {stage >= AFTER
                ? `Pick up anything on his desk, or ask him about himself${typing ? '' : ', aloud'}. He has nothing left to hide.`
                : `Pick up anything on his desk, or ask him about himself${typing ? '' : ', aloud'}. A guess gets you a joke. Tell him what you have worked out, and why.`}
            </p>
          )}
          {down && (
            <p className="subtitle subtitle-hint">
              The microphone line dropped. <button className="link link-light" onClick={() => setAttempt((a) => a + 1)}>Try again</button> or <button className="link link-light" onClick={() => setInput('text')}>type instead</button>.
            </p>
          )}
        </div>
      </div>

      <footer className="room-foot deskroom-foot">
        {(typing || MOCK) && (
          <form className="say" onSubmit={submit}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={typing ? `Ask ${PARTNER_FIRST} about himself` : 'Mock mode: type what you would say'}
              aria-label={typing ? `What you say to ${PARTNER_FIRST}` : 'Say (mock mode)'}
            />
            {typing && <button className="btn btn-lamp" type="submit" disabled={!draft.trim()}>Ask</button>}
          </form>
        )}
        <div className="dock">
          {!typing && (
            <Key
              icon={muted ? 'micOff' : 'mic'}
              label={muted ? 'Unmute' : 'Mute'}
              title={muted ? 'Turn microphone on' : 'Mute microphone'}
              on={muted}
              disabled={down}
              onClick={() => {
                mutedRef.current = !muted;
                if (!performing.current) listener.current?.setMuted(!muted);
                setMuted(!muted);
              }}
            />
          )}
          <Key icon="list" label="Transcript" on={drawer} onClick={() => setDrawer(!drawer)} />
          <Key icon={typing ? 'mic' : 'keys'} label={typing ? 'Speak' : 'Type'} title={typing ? 'Speak instead' : 'Type instead'} onClick={() => setInput(typing ? 'voice' : 'text')} />
          <Key icon="back" label="Back" title="Back to the case files" onClick={leave} />
        </div>
      </footer>

      {toast && <p className="toast" role="status">{toast}</p>}

      {inHand && (
        <div className="closeup" role="dialog" aria-modal="true" aria-label={inHand.label} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="closeup-body">
            <figure className={`closeup-art ${inHand.id === FILE && desk.last ? 'is-handed' : ''}`}>
              <img src={asset(inHand.art)} alt="" />
              {inHand.id === FILE && <img className="deskprop-ring" src={asset('art/coffee.webp')} alt="" />}
              {inHand.id === FILE && <img className="deskprop-cup" src={asset('art/arc/cup.webp')} alt="" />}
              {inHand.id === 'stain' && <img className="deskprop-cup deskprop-cup-home" src={asset('art/arc/cup.webp')} alt="" />}
            </figure>
            <div className="sheet closeup-sheet">
              <p className="typed-label">On his desk</p>
              <h2 className="report-title">{inHand.label}</h2>
              <p className="typed">{inHand.id === FILE && desk.last ? 'A grey file. The cup has gone from the label, and has left a ring.' : inHand.look}</p>
              <PaperView paper={inHand.paper} desk={desk} purse={purse} glass={glass} busy={busy} onGlass={() => void lookThrough(inHand.paper)} />
              <div className="closeup-actions">
                {inHand.id === FILE && desk.last && <button className="btn btn-stamp" onClick={openFile}>Open the file</button>}
                <button className="btn btn-ink" onClick={() => setOpen(null)}>Put it down</button>
              </div>
            </div>
          </div>
          {caption && <p className="subtitle closeup-says"><span className="closeup-who">{PARTNER_FIRST}</span>{caption}</p>}
        </div>
      )}

      {reading && desk.last && (
        <div className="closeup closeup-last" role="dialog" aria-modal="true" aria-label="The last case" onClick={(e) => e.target === e.currentTarget && setReading(false)}>
          <div className="lastcase">
            <div className="lastcase-tab typed">The last case</div>
            <div className="lastcase-body">
              <p className="typed">{desk.last.era}</p>
              <h2 className="lastcase-title">{desk.last.title}</h2>
              {desk.last.lines.map((text) => (
                <p key={text} className="typed">{text}</p>
              ))}
              <p className="lastcase-note typed"><span className="stamp">Not written yet</span>This is as far as the trial build goes. The last case needs a backbone of its own.</p>
              <button className="btn btn-ink" onClick={() => setReading(false)}>Close the file</button>
            </div>
          </div>
        </div>
      )}

      {drawer && (
        // It opens at the latest thing said.
        <aside className="drawer" aria-label="Transcript" ref={(el) => void el?.scrollTo(0, el.scrollHeight)}>
          <div className="drawer-head">
            <h2>At his desk</h2>
            <button className="btn btn-glass btn-small" onClick={() => setDrawer(false)}><Icon name="close" />Close</button>
          </div>
          <h3>What he has told you about himself: {desk.out} of 2</h3>
          {desk.log.length === 0 && <p className="empty empty-light">Nothing yet. Everything said at his desk is written down here.</p>}
          <ul className="transcript">
            {desk.log.map((l) => (
              <li key={l.id} className={`line line-${l.role}`}>
                <span className="line-who">{l.role === 'assistant' ? PARTNER_FIRST : l.role === 'evidence' ? 'You looked' : 'You'}</span>
                <span className="line-text">{l.role === 'evidence' ? l.text.replace(/^picks up /, '') : l.text}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </main>
  );
}

/** How many coins are in the heap: one for each case closed, and the last case's own where it has one. */
const heap = (paper: Paper, purse: string[]) => purse.length + (paper.kind === 'coins' && paper.last ? 1 : 0);

/** A thing from the desk, seen close: what is written or printed on it, set as the thing itself. */
function PaperView({ paper, desk, purse, glass, busy, onGlass }: { paper: Paper; desk: DeskState; purse: string[]; glass: 'down' | 'up' | 'grey'; busy: boolean; onGlass: () => void }) {
  switch (paper.kind) {
    case 'note':
      return (
        <div className="paper paper-note">
          <p>{paper.text}</p>
          <p className="paper-signed">{paper.signed}</p>
        </div>
      );
    case 'cutting':
      return (
        <div className="paper paper-cutting">
          <p className="cutting-paper">{paper.paper}</p>
          <p className="cutting-date">{paper.date}</p>
          <h3 className="cutting-headline">{paper.headline}</h3>
          {paper.body.map((text) => (
            <p key={text} className="cutting-text">{text}</p>
          ))}
        </div>
      );
    case 'letters':
      return (
        <div className="paper paper-envelope">
          <p className="envelope-string" aria-label="The string lies across the name" />
          {paper.to.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <span className="stamp envelope-stamp">{paper.stamp}</span>
          <p className="envelope-means typed">{paper.means}</p>
        </div>
      );
    case 'terms':
      return (
        <div className="paper paper-terms">
          <ol>
            {paper.lines.map((text, i) =>
              i === paper.struck ? (
                <li key={text} className="is-struck">
                  <s>{text}</s>
                  <span className="sr-only"> (struck through in pencil)</span>
                </li>
              ) : (
                <li key={text}>{text}</li>
              ),
            )}
          </ol>
          {glass === 'up' && desk.small ? (
            <p className="terms-lens"><span>6.</span> {desk.small}</p>
          ) : (
            <p className="terms-hair" aria-label="A sixth line, too small to read" />
          )}
          {paper.seventh &&
            (glass === 'up' && desk.seventh ? (
              <p className="terms-lens terms-lens-seventh"><span>7.</span> {desk.seventh}</p>
            ) : (
              <p className="terms-hair terms-hair-seventh" aria-label="A seventh line, smaller still" />
            ))}
          {glass === 'grey' && <p className="typed terms-note">Even through the glass the sixth line is a hair of grey. Not yet.</p>}
          {glass !== 'up' && (
            <button className="btn btn-ink terms-glass" disabled={busy} onClick={onGlass}><Icon name="zoom" />Look through the glass</button>
          )}
        </div>
      );
    case 'list':
      return (
        <div className="paper paper-list">
          <table>
            <tbody>
              {paper.rows.map((row) => (
                <tr key={row.place}>
                  <td>{row.place}</td>
                  <td>{row.name}</td>
                  <td>{row.fate}</td>
                </tr>
              ))}
              <tr className="list-last">
                <td />
                <td>{paper.last}</td>
                <td />
              </tr>
              {paper.then && (
                <tr className="list-then">
                  <td>{paper.then.place}</td>
                  <td>{paper.then.name}</td>
                  <td>{paper.then.fate}</td>
                </tr>
              )}
            </tbody>
          </table>
          {!paper.then && <p className="typed list-note">After the last name there is nothing written.</p>}
        </div>
      );
    case 'coins':
      return (
        <div className="paper paper-coins">
          <p className="typed-label">{heap(paper, purse) === 1 ? 'One coin' : `${heap(paper, purse)} coins`}, one for each case you have closed</p>
          <ul className="typed">
            {purse.map((place, i) => (
              <li key={`${place}${i}`}>{place}</li>
            ))}
            {/* The last case's coin: an ordinary one-euro coin, drawn here until it has a picture of its own. */}
            {paper.last && <li className="coin-euro"><span className="euro" aria-hidden="true" />{paper.last}, one euro</li>}
          </ul>
        </div>
      );
    case 'label':
      return (
        <div className={`paper paper-label ${paper.hand ? 'is-hand' : ''}`}>
          {paper.lines.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {paper.stamp && <span className="stamp">{paper.stamp}</span>}
          {desk.last && <img className="label-ring" src={asset('art/coffee.webp')} alt="" />}
        </div>
      );
    default:
      return null;
  }
}
