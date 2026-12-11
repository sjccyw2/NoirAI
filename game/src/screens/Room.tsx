import { useCallback, useEffect, useRef, useState } from 'react';
import { MOCK, api } from '../api';
import { PARTNER, PARTNER_FIRST, PARTNER_NAME, PARTNER_ROLE, asset, caseById, isLast, partnerPortrait } from '../cases';
import { type Conversation, LiveSession, type LiveStatus } from '../live/session';
import { TextSession } from '../live/text';
import type { CommandResponse, Progress, Turn } from '../shared';
import { type RoomMode, useStore } from '../store';
import { play } from '../sound';
import { Coach, useTouring } from '../tour';
import { Corner, Icon, Key, Lightbox } from '../ui';
import HEADROOM from '../headroom.json';

interface Props {
  caseId: string;
  characterId: string;
  mode: RoomMode;
}

const STATUS: Record<LiveStatus, string> = {
  connecting: 'Connecting',
  standby: 'Waiting for you to speak',
  live: 'Listening',
  closed: 'Conversation ended',
  error: 'Not connected',
};

// Speech recognition does not always spell the partner's name the same way.
const WAKE = /\b(conan|konan|conon|connan|conin)\b/i;

/** In a last case there is no partner: Conan is one of the five, and his desk is not there to go to. */
export function Room(props: Props) {
  const refused = isLast(caseById(props.caseId)) && props.characterId === PARTNER;
  const replace = useStore((s) => s.replace);
  useEffect(() => {
    if (refused) replace({ name: 'board', caseId: props.caseId });
  }, [refused, replace, props.caseId]);
  return refused ? null : <Interview {...props} />;
}

function Interview({ caseId, characterId, mode }: Props) {
  const c = caseById(caseId)!;
  // A last case has no partner to speak to, so nothing said is a command to him: the buttons do everything, and a
  // line that names Conan is meant for Conan, who is one of the people being questioned.
  const wake = isLast(c) ? null : WAKE;
  const suspect = c.suspects.find((s) => s.id === characterId);
  const isPartner = characterId === PARTNER;
  const name = isPartner ? PARTNER_NAME : suspect!.name;
  const role = isPartner ? PARTNER_ROLE : suspect!.role;
  const portrait = isPartner ? partnerPortrait(caseId) : suspect!.portrait;
  // A portrait drawn tight to the top edge has a taller copy with room above the head, made for this screen.
  const lift = (HEADROOM as Record<string, number>)[portrait] ?? 0;
  const backdrop = asset(lift ? `room/${portrait}` : portrait);
  // The portrait's own shape, so it can be framed whole rather than cropped to the screen.
  const [aspect, setAspect] = useState(1.5);
  const [viewing, setViewing] = useState(false);
  const closeView = useCallback(() => setViewing(false), []);

  const replace = useStore((s) => s.replace);
  const up = useStore((s) => s.up);
  const addLine = useStore((s) => s.addLine);
  const pin = useStore((s) => s.pin);
  const patchCase = useStore((s) => s.patchCase);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const log = state.log[characterId] ?? [];
  const typing = input === 'text';
  // The first time at a suspect's door, or at his own desk, in the first case: Conan has a word before anyone else speaks.
  const stop = isPartner ? 'partner' : 'room';
  const touring = useTouring(stop, caseId) && mode !== 'confession';

  const [status, setStatus] = useState<LiveStatus>('connecting');
  const [detail, setDetail] = useState('');
  const [caption, setCaption] = useState({ user: '', assistant: '' });
  const [thinking, setThinking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [drawer, setDrawer] = useState<'evidence' | 'transcript' | null>(null);
  const [toast, setToast] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [draft, setDraft] = useState('');
  // Anything said to the partner on the way in from a suspect's room.
  const [handoff] = useState(() => (isPartner ? useStore.getState().handoff : null));

  const session = useRef<Conversation | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const judging = useRef(false);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);

  const judge = useCallback(async () => {
    if (mode !== 'interrogation' || judging.current) return;
    const current = useStore.getState().caseState(caseId);
    if (current.revealed[characterId]) return;
    const exchange: Turn[] = (current.log[characterId] ?? [])
      .slice(-6)
      .map((l) => ({ role: l.role === 'assistant' ? 'assistant' : 'user', text: l.role === 'evidence' ? `(shows evidence) ${l.text}` : l.text }));
    judging.current = true;
    try {
      const verdict = await api.judge(caseId, characterId, exchange);
      patchCase(caseId, (s) => ({
        ...s,
        pressure: { ...s.pressure, [characterId]: Math.max(s.pressure[characterId] ?? 0, verdict.pressure) },
        revealed: verdict.revealed && verdict.secret ? { ...s.revealed, [characterId]: verdict.secret } : s.revealed,
      }));
      if (verdict.revealed) {
        setToast(`${name} gave up their secret. It is in your notes.`);
        if (verdict.secret) session.current?.revealed(verdict.secret);
      }
    } catch {
      /* the referee is best-effort; the conversation carries on */
    } finally {
      judging.current = false;
    }
  }, [caseId, characterId, mode, name, patchCase]);

  // ---- Commands: things the detective asks the partner to do, spoken or typed ----

  const act = useCallback(
    async (result: CommandResponse, said: string): Promise<boolean> => {
      const { action, suspectId } = result;
      // With the partner, give him a moment to answer before the scene changes.
      const soon = (move: () => void) => {
        clearTimeout(later.current);
        later.current = setTimeout(move, isPartner ? 2200 : 0);
      };
      switch (action) {
        case 'question':
          if (!suspectId || suspectId === characterId) return false;
          // One room gives way to the next, so leaving the new one still leads to the case file.
          soon(() => replace({ name: 'room', caseId, characterId: suspectId, mode: 'interrogation' }));
          return true;
        case 'partner':
          useStore.getState().setHandoff({ text: said });
          soon(() => replace({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' }));
          return true;
        case 'file':
          soon(() => up({ name: 'board', caseId }));
          return true;
        case 'briefing':
          soon(() => replace({ name: 'brief', caseId }));
          return true;
        case 'pin': {
          const last = [...(useStore.getState().caseState(caseId).log[characterId] ?? [])].reverse().find((l) => l.role === 'assistant');
          if (last) {
            pin(caseId, characterId, name, last.text);
            setToast('Noted. It is in your notes.');
          }
          return true;
        }
        case 'gather':
        case 'accuse':
          // The killer is named in front of everyone: Conan fetches them all into one room.
          soon(() => replace({ name: 'gathering', caseId }));
          return true;
        default:
          return false;
      }
    },
    [caseId, characterId, replace, up, isPartner, name, pin],
  );

  /** Works out whether something the detective said was a command, and carries it out. */
  const command = useCallback(
    async (said: string): Promise<boolean> => {
      if (mode === 'confession') return false;
      // With a suspect, only lines addressed to the partner by name are commands.
      if (!isPartner && !wake?.test(said)) return false;
      try {
        const result = await api.command({ caseId, where: isPartner ? 'partner' : 'suspect', utterance: said });
        return await act(result, said);
      } catch {
        return false; // commands are a convenience; the conversation carries on without them
      }
    },
    [act, caseId, isPartner, mode, wake],
  );

  useEffect(() => {
    // While he is showing the detective round, the conversation waits: one voice at a time, and a suspect never hears him.
    if (touring) return;
    const current = useStore.getState().caseState(caseId);
    const turns = (): Turn[] =>
      (useStore.getState().caseState(caseId).log[characterId] ?? [])
        // Evidence is replayed separately, and asides to the partner are not part of a suspect's conversation.
        .filter((l) => l.role !== 'evidence' && !(l.role === 'user' && !isPartner && wake?.test(l.text)))
        .map((l) => ({ role: l.role as Turn['role'], text: l.text }));
    // The partner reasons from exactly what the detective has gathered: every conversation so far, and the pinned lines.
    const progress: Progress = {
      conversations: Object.fromEntries(
        c.suspects
          .filter((s) => (current.log[s.id]?.length ?? 0) > 0)
          .map((s) => [
            s.id,
            current.log[s.id].slice(-16).map((l): Turn => ({ role: l.role === 'assistant' ? 'assistant' : 'user', text: l.role === 'evidence' ? `(shows evidence) ${l.text}` : l.text })),
          ]),
      ),
      pins: current.pins.map((p) => ({ source: p.source, text: p.text })),
      secretsFound: Object.keys(current.revealed),
    };
    const carried = attempt === 0 && handoff ? handoff.text : undefined;
    if (handoff) useStore.getState().setHandoff(null);
    let clearCaption: ReturnType<typeof setTimeout>;
    // Once this conversation is replaced (switching to typing, or starting again),
    // nothing it reports late, such as its own closing, may touch the screen.
    let live = true;

    const handlers = {
      onStatus: (s: LiveStatus, d?: string) => {
        if (!live) return;
        // The tape machine starts when the line opens and stops when it closes.
        if (s === 'live') play('tapeOn');
        if (s === 'closed' || s === 'error') play('tapeOff');
        setStatus(s);
        setDetail(d ?? '');
      },
      onCaption: (speaker: 'user' | 'assistant', text: string) => {
        if (!live) return;
        clearTimeout(clearCaption);
        setCaption((prev) => ({ ...prev, [speaker]: text }));
      },
      onTurn: (speaker: 'user' | 'assistant', text: string) => {
        // A line finished as the conversation closed is still part of the record.
        addLine(caseId, characterId, speaker, text);
        if (!live) return;
        if (speaker === 'user') {
          setCaption((prev) => ({ ...prev, user: '' }));
          // Spoken lines are checked for commands here; typed ones are checked before they are sent.
          if (!typing) void command(text);
        } else {
          if (!typing) clearCaption = setTimeout(() => setCaption((prev) => ({ ...prev, assistant: '' })), 6000);
          void judge();
        }
      },
      onThinking: (on: boolean) => live && setThinking(on),
      onLevel: (level: number) => live && stage.current?.style.setProperty('--voice', level.toFixed(3)),
    };
    const request = { caseId, characterId, mode, revealed: Boolean(current.revealed[characterId]), progress: isPartner ? progress : undefined, handoff: carried };
    const conversation: Conversation = typing
      ? new TextSession(request, turns, handlers)
      : new LiveSession({ ...request, history: mode === 'confession' ? [] : turns() }, handlers);
    session.current = conversation;
    setCaption({ user: '', assistant: '' });
    setThinking(false);
    setStatus(typing ? 'live' : 'connecting');
    setDetail('');
    void conversation.start();
    const leave = () => void conversation.close();
    window.addEventListener('pagehide', leave);
    return () => {
      live = false;
      clearTimeout(clearCaption);
      clearTimeout(later.current);
      window.removeEventListener('pagehide', leave);
      void conversation.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, typing, touring]);

  // A running clock, like a tape counter: spoken conversations are billed by the minute.
  useEffect(() => {
    if (typing || (status !== 'live' && status !== 'standby')) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [status, typing]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 7000);
    return () => clearTimeout(t);
  }, [toast]);

  function present(text: string, source: string) {
    session.current?.present(text, source);
    addLine(caseId, characterId, 'evidence', text);
    setDrawer(null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const said = draft.trim();
    if (!said || (typing && thinking)) return;
    setDraft('');
    if (!typing) return session.current?.say(said); // mock voice: the box stands in for the microphone
    if (isPartner) {
      // The partner answers, and the game acts on anything that was a request.
      session.current?.say(said);
      void command(said);
    } else if (!(await command(said))) {
      // A line for the partner ("Conan, that's all") never reaches the suspect.
      session.current?.say(said);
    }
  }

  const switchInput = (next: 'voice' | 'text') => {
    setElapsed(0);
    setInput(next);
  };

  const leaveTo = mode === 'confession' ? ({ name: 'verdict', caseId } as const) : ({ name: 'board', caseId } as const);
  const leave = () => up(leaveTo);
  const leaveLabel = mode === 'confession' ? 'Back to the verdict' : 'Back to the case file';
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
  const ended = status === 'closed' || status === 'error';
  const otherPins = state.pins.filter((p) => p.sourceId !== characterId);
  const statusLabel = touring ? 'Not recording yet' : thinking && !ended ? 'Thinking' : typing && !ended ? 'Quiet mode' : muted && !ended ? 'Your microphone is off' : STATUS[status];
  const idle = !caption.user && !caption.assistant && !ended && !thinking && status !== 'connecting';

  return (
    <main className="room" ref={stage}>
      <img className="room-backdrop room-backdrop-fill" src={backdrop} alt="" />
      <img
        className="room-backdrop room-portrait"
        src={backdrop}
        alt=""
        style={{ '--ar': aspect, '--lift': lift } as React.CSSProperties}
        onLoad={(e) => e.currentTarget.naturalHeight && setAspect(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      <div className="room-shade" />

      <header className="room-head">
        <p className={`recorder recorder-${thinking && !ended ? 'thinking' : typing && !ended ? 'standby' : status}`} role="status">
          <span className="recorder-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
          {!typing && <span className="recorder-clock" aria-label="Time in this conversation">{clock}</span>}
        </p>
        <Corner>
          <button className="btn btn-quiet btn-icon" aria-label={`See the portrait of ${name}`} title="See the portrait" onClick={() => setViewing(true)}>
            <Icon name="portrait" />
          </button>
        </Corner>
      </header>
      {/* The whole picture, as drawn, for a proper look at it. */}
      {viewing && <Lightbox src={backdrop} alt={`${name}, ${role}`} fit={aspect < 1.25} onClose={closeView} />}

      <div className="nameplate">
        <p className="nameplate-role">{role}</p>
        <p className="nameplate-name">{name}</p>
      </div>

      <div className="subtitles" aria-live="polite">
        {caption.user && <p className="subtitle subtitle-you">{caption.user}</p>}
        {caption.assistant && <p className="subtitle">{caption.assistant}</p>}
        {idle && log.length === 0 && mode === 'interrogation' && (
          <p className="subtitle subtitle-hint">{typing ? 'Type your first question below.' : 'Speak when you are ready. They can hear you.'}</p>
        )}
        {idle && isPartner && (
          <p className="subtitle subtitle-hint">
            {typing ? 'Ask' : 'Ask aloud'} what you are missing, or {typing ? 'type' : 'say'} "{PARTNER_FIRST}, bring me {c.suspects[0].name.split(' ').at(-1)}", "back to the case file" or, when you know who did it, "let's bring the suspects in".
          </p>
        )}
        {idle && mode === 'interrogation' && log.length > 0 && !typing && wake && (
          <p className="subtitle subtitle-hint">Say "{PARTNER_FIRST}, that's all" to finish, or "{PARTNER_FIRST}, note that" to keep the last answer.</p>
        )}
      </div>

      {ended && (
        <div className="room-ended" role="alert">
          <p>{detail || (status === 'error' ? 'The conversation could not be started.' : 'This conversation has ended.')}</p>
          <div className="room-ended-actions">
            <button className="btn btn-lamp" onClick={() => { setElapsed(0); setAttempt((a) => a + 1); }}>Start again</button>
            {!typing && <button className="btn btn-glass" onClick={() => switchInput('text')}>Type instead</button>}
            <button className="btn btn-glass" onClick={leave}>{leaveLabel}</button>
          </div>
        </div>
      )}

      <footer className="room-foot">
        {(typing || MOCK) && (
          <form className="say" onSubmit={submit}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={ended}
              autoFocus={typing}
              placeholder={typing ? (isPartner ? `Ask ${PARTNER_FIRST}, or tell him what to do` : mode === 'confession' ? 'Ask anything else' : 'Type your question') : 'Mock mode: type what you would say'}
              aria-label={typing ? 'Your question' : 'Say (mock mode)'}
            />
            {typing && <button className="btn btn-lamp" type="submit" disabled={ended || thinking || !draft.trim()}>Ask</button>}
          </form>
        )}
        {/* The controls: round keys with their names underneath, like a phone call. */}
        <div className="dock">
          {!typing && (
            <Key icon={muted ? 'micOff' : 'mic'} label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Turn microphone on' : 'Mute microphone'} on={muted} disabled={ended} onClick={() => { session.current?.setMuted(!muted); setMuted(!muted); }} />
          )}
          {mode === 'interrogation' && (
            <Key tour="evidence" icon="folder" label="Evidence" title="Show evidence" on={drawer === 'evidence'} disabled={ended} onClick={() => setDrawer(drawer === 'evidence' ? null : 'evidence')} />
          )}
          <Key tour="transcript" icon="list" label="Transcript" on={drawer === 'transcript'} onClick={() => setDrawer(drawer === 'transcript' ? null : 'transcript')} />
          <Key icon={typing ? 'mic' : 'keys'} label={typing ? 'Speak' : 'Type'} title={typing ? 'Speak instead' : 'Type instead'} onClick={() => switchInput(typing ? 'voice' : 'text')} />
          <Key tour="leave" icon="back" label="Back" title={leaveLabel} onClick={leave} />
        </div>
      </footer>

      {toast && <p className="toast" role="status">{toast}</p>}

      {touring && <Coach stop={stop} />}

      {drawer === 'evidence' && (
        <aside className="drawer" aria-label="Evidence to show">
          <div className="drawer-head">
            <h2>Put something in front of {name.split(' ')[0]}</h2>
            <button className="btn btn-glass btn-small" onClick={() => setDrawer(null)}><Icon name="close" />Close</button>
          </div>
          <h3>Found at the scene</h3>
          <ul className="drawer-list">
            {c.crimeScene.clues.map((clue, i) => (
              <li key={i}><button className="slip" onClick={() => present(clue, 'evidence from the scene')}>{clue}</button></li>
            ))}
          </ul>
          <h3>From your notes</h3>
          {otherPins.length === 0 && <p className="empty empty-light">Lines you pin while questioning other people appear here.</p>}
          <ul className="drawer-list">
            {otherPins.map((p) => (
              <li key={p.id}><button className="slip" onClick={() => present(p.text, `a statement by ${p.source}`)}><span className="note-source">{p.source} said</span>{p.text}</button></li>
            ))}
          </ul>
        </aside>
      )}

      {drawer === 'transcript' && (
        <aside className="drawer" aria-label="Transcript">
          <div className="drawer-head">
            <h2>What has been said</h2>
            <button className="btn btn-glass btn-small" onClick={() => setDrawer(null)}><Icon name="close" />Close</button>
          </div>
          {log.length === 0 && <p className="empty empty-light">Nothing yet. Everything said in this room is written down here.</p>}
          <ul className="transcript">
            {log.map((l) => {
              const pinned = state.pins.some((p) => p.text === l.text && p.sourceId === characterId);
              return (
                <li key={l.id} className={`line line-${l.role}`}>
                  <span className="line-who">{l.role === 'assistant' ? name : l.role === 'evidence' ? 'You showed' : 'You'}</span>
                  <span className="line-text">{l.text}</span>
                  {l.role === 'assistant' && (
                    <button className="link link-light" disabled={pinned} onClick={() => pin(caseId, characterId, name, l.text)}>{pinned ? 'Pinned' : 'Pin to notes'}</button>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
      )}
    </main>
  );
}
