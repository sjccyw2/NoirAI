// The gathering: every suspect in one room, and the detective lays out the case.
//
// The player speaks (or types). A stage director on the server, which knows
// the truth, decides who answers and what they say, and keeps score of what
// the detective has established: whose secrets are out, how it was done, why,
// and who stands accused. Each answer is then said aloud in that character's
// own voice.
//
// Naming the killer is what closes the case. Once the right person stands
// accused, Conan asks for the rest one question at a time, how it was done and
// then why, a couple of tries each (worker/src/gather.ts); with both shown the
// killer confesses. What was and was not shown is marked on the verdict sheet. The player's words reach the game through a silent listener that
// only writes them down.
import { useCallback, useEffect, useRef, useState } from 'react';
import { asking } from '../../../worker/src/gather';
import { ApiError, MOCK, api } from '../api';
import { PARTNER, PARTNER_FIRST, asset, caseById, isLast, surname, walkerOf } from '../cases';
import { prepareLine, speakLine, type Spoken, type Standby } from '../live/line';
import { LiveSession, type LiveStatus } from '../live/session';
import type { GatherEvent, GatherLine, GatherResponse, GatherState } from '../shared';
import { play } from '../sound';
import { useStore } from '../store';
import { Corner, Key } from '../ui';
import { watch } from '../watch';

// Speech recognition does not always spell the partner's name the same way.
const WAKE = /\b(conan|konan|conon|connan|conin)\b/i;
/** In a last case there is nobody to read a reply as a command: a plain yes or no to "is that your accusation?" is read here. */
const YES = /^\s*(yes|yeah|yep|aye|i do|i am|i'm sure|i am sure|sure|certain|it is|that's right|that is right)\b/i;
const NO = /^\s*(no|nope|not yet|wait|hold on|never mind)\b/i;
/** Someone summing up pauses for breath: wait this long after a finished line before the room answers. */
const BREATH_MS = 700;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** undefined: no accusation in hand. null: the detective is about to name someone. Otherwise who, awaiting a yes. */
type Naming = string | null | undefined;

export function Gathering({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const up = useStore((s) => s.up);
  const replace = useStore((s) => s.replace);
  const patchCase = useStore((s) => s.patchCase);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const typing = input === 'text';
  // Who keeps the floor: Conan, or in a last case its guide, who speaks as "host". There Conan is one of the five,
  // and nothing said to him is a command.
  const walker = walkerOf(caseId);
  const host = c.guide ? 'host' : 'conan';
  const wake = isLast(c) ? null : WAKE;
  const nameOf = (id: string) => (id === host ? walker.first : id === 'conan' ? PARTNER_FIRST : (c.suspects.find((s) => s.id === id)?.name ?? ''));

  const [scene, setScene] = useState<GatherState>({ cleared: [], accused: null, why: false, how: false });
  const [spot, setSpot] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [caption, setCaption] = useState<GatherLine | null>(null);
  const [you, setYou] = useState('');
  const [naming, setNaming] = useState<Naming>(undefined);
  const [busy, setBusy] = useState(true);
  const [over, setOver] = useState(false);
  const [status, setStatus] = useState<LiveStatus>('connecting');
  const [detail, setDetail] = useState('');
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState('');
  const [draft, setDraft] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [spoken, setSpoken] = useState(false); // whether the detective has said anything yet

  // The scene as the director last left it. Kept outside React state so a line
  // heard while another is being answered is always judged against the latest.
  const stage = useRef<HTMLElement>(null);
  const sceneRef = useRef(scene);
  const transcript = useRef<GatherLine[]>([]);
  const spotRef = useRef<string | null>(null);
  const namingRef = useRef<Naming>(undefined);
  const overRef = useRef(false);
  const mutedRef = useRef(false);
  const listener = useRef<LiveSession | null>(null);
  const line = useRef<Spoken | null>(null);
  /** The speaker after the one now talking, made ready ahead of their turn. */
  const standby = useRef<Standby | null>(null);
  const waiting = useRef<string[]>([]);
  const pumping = useRef(false);
  const breath = useRef<ReturnType<typeof setTimeout>>(undefined);
  const alive = useRef(true);
  const performing = useRef(false);
  const outcome = useRef<'broken' | 'unproven' | 'wrong'>('unproven');
  const typingRef = useRef(typing);
  typingRef.current = typing;
  /** Requests to the director still out. */
  const asked = useRef(0);

  const turnTo = useCallback((id: string | null) => {
    if (id && id !== spotRef.current) play('lamp');
    spotRef.current = id;
    setSpot(id);
  }, []);
  const name = useCallback((next: Naming) => {
    namingRef.current = next;
    setNaming(next);
  }, []);

  /** The room answers: each line in its speaker's voice, one after another. */
  const perform = useCallback(
    async (lines: GatherLine[]) => {
      if (!lines.length) return;
      // The detective's microphone is closed while the others speak, so the room is not heard as the detective.
      performing.current = true;
      listener.current?.setMuted(true);
      setYou('');
      const voiced = (l: GatherLine) => ({ caseId, characterId: l.speaker === 'conan' ? PARTNER : l.speaker, line: l.text });
      for (const [i, l] of lines.entries()) {
        if (!alive.current) break;
        setSpeaking(l.speaker);
        setCaption(l);
        const ready = standby.current;
        standby.current = null;
        if (typingRef.current) {
          ready?.drop();
          await sleep(900 + l.text.length * 45); // time to read it
        } else {
          const on = { onLevel: (level: number) => stage.current?.style.setProperty('--voice', level.toFixed(3)) };
          line.current = ready ? ready.go(on) : speakLine(voiced(l), on);
          // Whoever speaks next is made ready while this one talks, so that there is no silence between them
          // while a voice line is put up.
          const after = lines[i + 1];
          if (after) standby.current = prepareLine(voiced(after)) ?? null;
          const heard = await line.current.done;
          line.current = null;
          if (!heard && alive.current) await sleep(900 + l.text.length * 45); // the voice failed; leave the words up long enough to read
        }
      }
      standby.current?.drop();
      standby.current = null;
      performing.current = false;
      setSpeaking(null);
      listener.current?.setMuted(mutedRef.current);
    },
    [caseId],
  );

  /**
   * Someone named with the buttons rather than aloud. Where the case asks the question in fixed words
   * (PublicCase.confirm), they are said now, as the Worker has them said when someone is named aloud:
   * the lines kept for naming this one suspect if there are any, each by its own speaker, or else the one default line.
   */
  const nameByHand = (next: Naming) => {
    const before = namingRef.current;
    name(next);
    if (!next || next === before || !c.confirm || performing.current) return;
    const asked: GatherLine[] = (c.confirm.when?.[next] ?? [c.confirm]).map((l) => ({ speaker: l.speaker, text: l.line }));
    transcript.current.push(...asked);
    void perform(asked);
  };

  /** The case is over: file the verdict and move on to it. */
  const conclude = useCallback(
    async (how: 'broken' | 'unproven' | 'wrong') => {
      outcome.current = how;
      overRef.current = true;
      setOver(true);
      const accused = sceneRef.current.accused;
      if (!accused) return;
      await sleep(1200);
      for (let tries = 0; alive.current; tries++) {
        try {
          const verdict = await api.accuse(caseId, accused);
          if (!alive.current) return;
          if (verdict.open) {
            // A last case named wrongly is not over. Nothing is kept of this gathering but who was named and the
            // guide's last word on it, if hers was the last line said, so the case is just as it was before the room was called.
            const last = transcript.current.at(-1);
            const said = last?.speaker === host ? last.text : undefined;
            patchCase(caseId, (s) => ({ ...s, reopened: { ...verdict.accused, ...(said ? { said } : {}) } }));
            replace({ name: 'verdict', caseId });
            return;
          }
          patchCase(caseId, (s) => ({ ...s, result: verdict, reopened: undefined, summation: { ...sceneRef.current, outcome: how } }));
          replace({ name: 'verdict', caseId });
          return;
        } catch (err) {
          if (tries >= 2) return setToast(err instanceof ApiError ? err.message : 'The verdict could not be filed. Check your connection.');
          await sleep(1500);
        }
      }
    },
    [caseId, host, patchCase, replace],
  );

  /** Sends one event to the director and plays out what comes back. */
  const direct = useCallback(
    async (event: GatherEvent): Promise<void> => {
      if (overRef.current) return;
      setBusy(true);
      let res: GatherResponse;
      asked.current++;
      try {
        res = await api.gathering({
          caseId,
          transcript: transcript.current,
          found: Object.keys(useStore.getState().caseState(caseId).revealed),
          state: sceneRef.current,
          event,
        });
      } catch (err) {
        setBusy(false);
        setToast(err instanceof ApiError ? err.message : 'The room did not hear that. Say it again.');
        return;
      } finally {
        asked.current--;
      }
      if (!alive.current) return;
      setBusy(false);
      if (event.type === 'say') transcript.current.push({ speaker: 'detective', text: event.text });
      transcript.current.push(...res.lines);

      // What landed: a secret out in the open, or a point of the case made.
      const before = sceneRef.current;
      if (res.state.cleared.length > before.cleared.length) play('stir');
      if ((res.state.why && !before.why) || (res.state.how && !before.how)) play('point', 0.15);
      sceneRef.current = res.state;
      setScene(res.state);
      if (res.spotlight) turnTo(res.spotlight);
      if (res.naming) {
        name(res.naming);
        play('accusation');
      }
      // An accusation that does not end the scene there and then is the right one: the detective has the killer.
      if (event.type === 'accuse') play(res.outcome === 'wrong' ? 'stir' : 'reveal', 0.1);

      await perform(res.lines);
      if (!alive.current) return;
      if (res.outcome !== 'continue') return conclude(res.outcome);
    },
    [caseId, conclude, name, perform, turnTo],
  );

  const accuse = useCallback(
    (suspectId: string) => {
      name(undefined);
      turnTo(suspectId);
      return direct({ type: 'accuse', suspectId });
    },
    [direct, name, turnTo],
  );

  const leave = useCallback(() => up({ name: 'board', caseId }), [up, caseId]);

  /** Something the detective said, start to finish. */
  const hear = useCallback(
    async (said: string) => {
      setSpoken(true);
      setCaption(null);
      setYou(said);
      const pending = namingRef.current;
      if (!wake && pending !== undefined) {
        // No partner: a yes makes it formal, a no takes it back, and anything else is the detective carrying on.
        if (pending && YES.test(said)) return accuse(pending);
        name(undefined);
        if (NO.test(said)) return setYou('');
      }
      // A word to the partner, or an answer to "is that your accusation?", is read as a command first.
      else if (pending !== undefined || wake?.test(said)) {
        const result = await api.command({ caseId, where: 'partner', utterance: said, pending: pending !== undefined ? { accuse: pending } : undefined }).catch(() => null);
        if (!alive.current) return;
        if (result?.action === 'file' && !sceneRef.current.accused) return leave();
        if (pending === undefined && result && result.action !== 'none') {
          // "Conan, I'm ready to name the killer" opens the accusation; his other errands wait until the room is empty.
          if (result.action === 'accuse' && !sceneRef.current.accused) {
            if (result.suspectId) turnTo(result.suspectId);
            name(result.suspectId ?? null);
          } else setToast(`${PARTNER_FIRST} stays where he is. Everyone is in the room: carry on, or say "back to the case file" to send them away.`);
          return setYou('');
        }
        if (pending !== undefined) {
          // "Yes", or the same name said again, makes it formal.
          if (pending && (result?.action === 'confirm' || (result?.action === 'accuse' && result.suspectId === pending))) return accuse(pending);
          if (result?.action === 'accuse' && result.suspectId && !sceneRef.current.accused) {
            // A name given, or a change of mind: the lamp moves, and the question is asked again.
            turnTo(result.suspectId);
            return name(result.suspectId);
          }
          name(undefined);
          if (result?.action === 'cancel') return;
          // Anything else is the detective carrying on with the case.
        }
      }
      await direct({ type: 'say', text: said, to: spotRef.current });
      setYou('');
    },
    [accuse, caseId, direct, leave, name, turnTo, wake],
  );

  /** Lines are answered one at a time; anything said meanwhile is taken together as the next speech. */
  const pump = useCallback(async () => {
    if (pumping.current) return;
    pumping.current = true;
    while (waiting.current.length && alive.current && !overRef.current) {
      await hear(waiting.current.splice(0).join(' '));
    }
    pumping.current = false;
  }, [hear]);

  const said = useCallback(
    (text: string, pause = 0) => {
      if (overRef.current || !text.trim()) return;
      waiting.current.push(text.trim());
      clearTimeout(breath.current);
      breath.current = setTimeout(() => void pump(), pause);
    },
    [pump],
  );

  // The scene opens once: the door closes, and Conan hands over the floor.
  useEffect(() => {
    alive.current = true;
    // For developer mode's playtester, which reads the room as a player would.
    watch.gathering = {
      transcript: () => transcript.current,
      scene: () => sceneRef.current,
      naming: () => namingRef.current,
      over: () => overRef.current,
      working: () => pumping.current || performing.current || asked.current > 0 || waiting.current.length > 0,
    };
    if (useStore.getState().caseState(caseId).result) {
      replace({ name: 'verdict', caseId });
      return;
    }
    // A last case called together again after a wrong name: that name is behind it now.
    patchCase(caseId, (s) => (s.reopened ? { ...s, reopened: undefined } : s));
    pumping.current = true; // nothing the detective says is answered until the room has settled
    void direct({ type: 'open' }).then(() => {
      pumping.current = false;
      void pump();
    });
    return () => {
      alive.current = false;
      watch.gathering = undefined;
      clearTimeout(breath.current);
      line.current?.cancel();
      standby.current?.drop();
      standby.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The listener: a live session that says nothing and writes down what the detective says.
  useEffect(() => {
    if (typing) {
      setStatus('live');
      return;
    }
    let live = true;
    const session = new LiveSession(
      { caseId, characterId: PARTNER, mode: 'listen' },
      {
        onStatus: (s, d) => {
          if (!live) return;
          // A line that connects while the room is speaking starts with the microphone closed.
          if ((s === 'live' || s === 'standby') && (performing.current || mutedRef.current)) session.setMuted(true);
          setStatus(s);
          setDetail(d ?? '');
        },
        onCaption: (speaker, text) => {
          if (!live || speaker !== 'user' || performing.current) return;
          // Still talking: hold the room's answer until the thought is finished.
          clearTimeout(breath.current);
          const held = waiting.current.join(' ');
          setYou(`${held} ${text}`.trim());
        },
        onTurn: (speaker, text) => {
          // Anything picked up while the others are speaking is the room, not the detective.
          if (live && speaker === 'user' && !performing.current) said(text, BREATH_MS);
        },
        onThinking: () => undefined,
        onLevel: () => undefined,
      },
    );
    listener.current = session;
    setStatus('connecting');
    setDetail('');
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

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    if (typing) {
      setYou(text);
      said(text);
    } else listener.current?.say(text); // mock voice: the box stands in for the microphone
  }

  const accused = scene.accused ? c.suspects.find((s) => s.id === scene.accused) : undefined;
  const lit = speaking && speaking !== host ? speaking : spot;
  const litSuspect = c.suspects.find((s) => s.id === lit);
  const ended = !typing && (status === 'closed' || status === 'error') && !over;
  /** With the killer accused, what Conan is asking for: how, then why. */
  const question = asking(scene);
  const idle = !busy && !speaking && !you && !over && naming === undefined;
  const statusLabel = over
    ? 'The case is closed'
    : speaking
      ? `${surname(nameOf(speaking))} is speaking`
      : busy
        ? 'The room is silent'
        : typing
          ? 'Quiet mode'
          : muted
            ? 'Your microphone is off'
            : status === 'connecting'
              ? 'Connecting'
              : ended
                ? 'Not connected'
                : 'The floor is yours';
  const chip = over ? 'closed' : speaking ? 'live' : busy ? 'thinking' : ended ? 'error' : typing || status !== 'live' ? 'standby' : 'live';

  return (
    <main className="room gathering" ref={stage}>
      <img className="room-backdrop gathering-backdrop" src={asset(c.crimeScene.image)} alt="" />
      <div className="room-shade" />

      <header className="room-head">
        <p className={`recorder recorder-${chip}`} role="status">
          <span className="recorder-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
        </p>
        <Corner />
      </header>

      <div className="gathering-stage">
        {/* The case as it stands: what the detective has shown in front of everyone. */}
        <ol className="docket typed" aria-label="Your case">
          <li className={accused ? 'is-made' : 'is-asked'}>
            <span aria-hidden="true">{accused ? '☑' : '☐'}</span> {accused ? `The killer: ${accused.name}` : 'Name the killer'}
          </li>
          {(['how', 'why'] as const).map((point) => {
            const state = scene[point] ? 'made' : scene.passed?.includes(point) ? 'missed' : question === point ? 'asked' : 'waiting';
            return (
              <li key={point} className={`is-${state}`}>
                <span aria-hidden="true">{state === 'made' ? '☑' : '☐'}</span> {point === 'how' ? 'How it was done' : 'Why'}
                <span className="sr-only">{state === 'made' ? ': shown' : state === 'missed' ? ': not shown' : state === 'asked' ? `: ${walker.first} is asking` : ': not yet shown'}</span>
              </li>
            );
          })}
        </ol>

        {/* The five of them, side by side. Tap someone to turn the lamp on them: what you say next is said to their face. */}
        <ul className="parade" aria-label="The suspects">
          {c.suspects.map((s) => {
            const cleared = scene.cleared.includes(s.id);
            const isAccused = scene.accused === s.id;
            const picked = naming === s.id;
            return (
              <li key={s.id} className={`${lit === s.id ? 'is-lit' : ''} ${speaking === s.id ? 'is-speaking' : ''} ${cleared ? 'is-cleared' : ''} ${isAccused || picked ? 'is-accused' : ''}`}>
                <button
                  className="parade-head"
                  aria-pressed={spot === s.id}
                  aria-label={`${s.name}, ${s.role}${cleared ? ', secret out' : ''}${isAccused ? ', accused' : ''}. Turn to them.`}
                  disabled={over}
                  onClick={() => {
                    turnTo(s.id);
                    if (naming !== undefined && !scene.accused) nameByHand(s.id);
                  }}
                >
                  <img src={asset(s.portrait)} alt="" />
                  <span className="parade-name">{surname(s.name)}</span>
                  {(isAccused || picked) && <span className="stamp stamp-small parade-stamp">{isAccused ? 'Accused' : 'Accusing'}</span>}
                  {cleared && !isAccused && !picked && <span className="stamp stamp-small stamp-ok parade-stamp">Secret out</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="nameplate gathering-plate">
        {speaking === host ? (
          <p className="gathering-conan"><img src={asset(walker.portrait)} alt="" /><span className="nameplate-role">{walker.first}, at your shoulder</span></p>
        ) : litSuspect ? (
          <>
            <p className="nameplate-role">{speaking ? litSuspect.role : `You are facing ${litSuspect.role.replace(/^The /, 'the ')}`}</p>
            <p className="nameplate-name">{litSuspect.name}</p>
          </>
        ) : (
          <>
            <p className="nameplate-role">{c.title}</p>
            <p className="nameplate-name">The gathering</p>
          </>
        )}
      </div>

      <div className="subtitles" aria-live="polite">
        {naming !== undefined && !over && (
          <div className="intent gathering-intent" role="alertdialog" aria-label="Accusation">
            {naming ? (
              <>
                <p>You are accusing {nameOf(naming)} of murder. {typing ? 'Type' : 'Say'} yes to make it formal. There is no taking it back.</p>
                <div className="gathering-intent-actions">
                  <button className="btn btn-stamp btn-small" onClick={() => void accuse(naming)}>Yes, I accuse {surname(nameOf(naming))}</button>
                  <button className="btn btn-glass btn-small" onClick={() => name(undefined)}>Not yet</button>
                </div>
              </>
            ) : (
              <>
                <p>Who killed {c.crimeScene.victimName}? {typing ? 'Type' : 'Say'} the name, or tap them.</p>
                <div className="gathering-intent-actions">
                  <button className="btn btn-glass btn-small" onClick={() => name(undefined)}>Not yet</button>
                </div>
              </>
            )}
          </div>
        )}
        {you && <p className="subtitle subtitle-you">{you}</p>}
        {caption && (
          <p className="subtitle"><span className="subtitle-who">{nameOf(caption.speaker)}</span>{caption.text}</p>
        )}
        {busy && !speaking && !over && <p className="subtitle subtitle-hint" aria-hidden="true">. . .</p>}
        {idle && !spoken && (
          <p className="subtitle subtitle-hint">
            Name the killer when you are ready: that closes the case. {walker.first} will then ask you how and why. Exposing what the others were hiding first earns extra stars.
          </p>
        )}
        {idle && spoken && !accused && !caption && (
          <p className="subtitle subtitle-hint">Tap a face to turn to them. When you are ready, name the killer: that closes the case.</p>
        )}
        {accused && !over && !busy && !speaking && (
          <p className="subtitle subtitle-hint">
            You have your killer. {question ? `${typing ? 'Type' : 'Say'} ${question === 'how' ? 'how it was done' : `why ${surname(accused.name)} did it`}${scene.tries ? ': one more try' : ''}, or rest your case.` : ''}
          </p>
        )}
      </div>

      {ended && (
        <div className="room-ended" role="alert">
          <p>{detail || 'The microphone line dropped. Everyone is still in the room.'}</p>
          <div className="room-ended-actions">
            <button className="btn btn-lamp" onClick={() => setAttempt((a) => a + 1)}>Carry on</button>
            <button className="btn btn-glass" onClick={() => setInput('text')}>Type instead</button>
            <button className="btn btn-glass" onClick={leave}>Send them away</button>
          </div>
        </div>
      )}

      <footer className="room-foot">
        {(typing || MOCK) && (
          <form className="say" onSubmit={submit}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={over}
              autoFocus={typing}
              placeholder={typing ? (litSuspect && !speaking ? `Say it to ${surname(litSuspect.name)}` : 'Address the room') : 'Mock mode: type what you would say'}
              aria-label={typing ? 'What you say to the room' : 'Say (mock mode)'}
            />
            {typing && <button className="btn btn-lamp" type="submit" disabled={over || !draft.trim()}>Say</button>}
          </form>
        )}
        <div className="dock">
          {!typing && (
            <Key
              icon={muted ? 'micOff' : 'mic'}
              label={muted ? 'Unmute' : 'Mute'}
              title={muted ? 'Turn microphone on' : 'Mute microphone'}
              on={muted}
              disabled={over || ended}
              onClick={() => {
                mutedRef.current = !muted;
                if (!speaking) listener.current?.setMuted(!muted);
                setMuted(!muted);
              }}
            />
          )}
          <Key icon={typing ? 'mic' : 'keys'} label={typing ? 'Speak' : 'Type'} title={typing ? 'Speak instead' : 'Type instead'} disabled={over} onClick={() => setInput(typing ? 'voice' : 'text')} />
          {!accused && (
            <Key
              icon="accuse"
              label="Accuse"
              title={litSuspect ? `Accuse ${litSuspect.name}` : 'Name the killer'}
              tone="oxblood"
              on={naming !== undefined}
              disabled={over || busy || Boolean(speaking)}
              onClick={() => nameByHand(naming !== undefined ? undefined : spot)}
            />
          )}
          {accused ? (
            <Key icon="leave" label="Rest case" title="Rest your case: say no more" disabled={over || busy || Boolean(speaking)} onClick={() => void direct({ type: 'close' })} />
          ) : (
            <Key icon="back" label="Back" title="Send everyone away and go back to the case file" onClick={leave} />
          )}
        </div>
      </footer>

      {toast && (
        <p className="toast" role="status">
          {toast} {over && <button className="link" onClick={() => void conclude(outcome.current)}>Try again</button>}
        </p>
      )}
      {over && <div className="gathering-curtain" aria-hidden="true" />}
    </main>
  );
}
