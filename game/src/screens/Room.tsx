import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, MOCK, api } from '../api';
import { PARTNER, PARTNER_FIRST, PARTNER_NAME, PARTNER_ROLE, asset, caseById, partnerPortrait } from '../cases';
import { type Conversation, LiveSession, type LiveStatus } from '../live/session';
import { TextSession } from '../live/text';
import type { CommandResponse, Progress, Turn } from '../shared';
import { type RoomMode, useStore } from '../store';
import { play } from '../sound';
import { Corner, Icon, Key } from '../ui';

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

/** An accusation in progress: null until the detective has said who. */
type Accusing = { accuse: string | null } | undefined;

export function Room({ caseId, characterId, mode }: Props) {
  const c = caseById(caseId)!;
  const suspect = c.suspects.find((s) => s.id === characterId);
  const isPartner = characterId === PARTNER;
  const accusation = mode === 'accusation';
  const name = isPartner ? PARTNER_NAME : suspect!.name;
  const role = isPartner ? PARTNER_ROLE : accusation ? 'The accused' : suspect!.role;
  const backdrop = asset(isPartner ? partnerPortrait(caseId) : suspect!.portrait);

  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const addLine = useStore((s) => s.addLine);
  const pin = useStore((s) => s.pin);
  const patchCase = useStore((s) => s.patchCase);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const log = state.log[characterId] ?? [];
  const typing = input === 'text';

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
  const [resting, setResting] = useState(false);
  // Anything said to the partner on the way in from a suspect's room.
  const [handoff] = useState(() => (isPartner ? useStore.getState().handoff : null));
  const [accusing, setAccusing] = useState<Accusing>(handoff && handoff.accuse !== undefined ? { accuse: handoff.accuse } : undefined);

  const session = useRef<Conversation | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const judging = useRef(false);
  const restingRef = useRef(false);
  const accusingRef = useRef<Accusing>(accusing);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  accusingRef.current = accusing;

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
      if (verdict.revealed) setToast(`${name} gave up their secret. It is in your notes.`);
    } catch {
      /* the referee is best-effort; the conversation carries on */
    } finally {
      judging.current = false;
    }
  }, [caseId, characterId, mode, name, patchCase]);

  // ---- The accusation: the detective puts the case to the accused, then rests it ----

  // Where in this suspect's transcript the accusation began. Arriving by a link or a reload starts it here.
  useEffect(() => {
    if (!accusation) return;
    const current = useStore.getState().caseState(caseId);
    if (current.accusation?.suspectId === characterId) return;
    patchCase(caseId, (s) => ({ ...s, accusation: { suspectId: characterId, from: s.log[characterId]?.length ?? 0 } }));
  }, [accusation, caseId, characterId, patchCase]);

  /** Close the case on what the detective has said to the accused. */
  const rest = useCallback(async () => {
    if (!accusation || restingRef.current) return;
    restingRef.current = true;
    setResting(true);
    const current = useStore.getState().caseState(caseId);
    const argument = (current.log[characterId] ?? [])
      .slice(current.accusation?.suspectId === characterId ? current.accusation.from : 0)
      // The detective's own words and what they showed; asides to the partner are not part of the case.
      .filter((l) => l.role === 'evidence' || (l.role === 'user' && !WAKE.test(l.text)))
      .map((l) => (l.role === 'evidence' ? `(shows evidence) ${l.text}` : l.text));
    try {
      const verdict = await api.accuse(caseId, characterId, argument);
      patchCase(caseId, (s) => ({ ...s, result: verdict, accusation: undefined, closingSeen: false }));
      go({ name: 'verdict', caseId });
    } catch (err) {
      setToast(err instanceof ApiError ? err.message : 'The accusation could not be filed. Try again.');
      restingRef.current = false;
      setResting(false);
    }
  }, [accusation, caseId, characterId, go, patchCase]);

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
          soon(() => go({ name: 'room', caseId, characterId: suspectId, mode: 'interrogation' }));
          return true;
        case 'partner':
          useStore.getState().setHandoff({ text: said });
          soon(() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' }));
          return true;
        case 'file':
          soon(() => go({ name: 'board', caseId }));
          return true;
        case 'briefing':
          soon(() => go({ name: 'brief', caseId }));
          return true;
        case 'pin': {
          const last = [...(useStore.getState().caseState(caseId).log[characterId] ?? [])].reverse().find((l) => l.role === 'assistant');
          if (last) {
            pin(caseId, characterId, name, last.text);
            setToast('Noted. It is in your notes.');
          }
          return true;
        }
        case 'accuse':
          if (isPartner) setAccusing({ accuse: suspectId });
          else {
            useStore.getState().setHandoff({ text: said, accuse: suspectId });
            soon(() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' }));
          }
          return true;
        case 'cancel':
          setAccusing(undefined);
          return true;
        case 'rest':
          if (!accusation) return false;
          void rest();
          return true;
        case 'confirm': {
          const accused = accusingRef.current?.accuse;
          if (!accused) return false;
          if (c.finale) {
            // Cases with an ending: the detective puts it to the accused in person.
            const from = useStore.getState().caseState(caseId).log[accused]?.length ?? 0;
            patchCase(caseId, (s) => ({ ...s, accusation: s.accusation?.suspectId === accused ? s.accusation : { suspectId: accused, from } }));
            soon(() => go({ name: 'room', caseId, characterId: accused, mode: 'accusation' }));
            return true;
          }
          try {
            const verdict = await api.accuse(caseId, accused);
            patchCase(caseId, (s) => ({ ...s, result: verdict }));
            go({ name: 'verdict', caseId });
          } catch (err) {
            setToast(err instanceof ApiError ? err.message : 'The accusation could not be filed. Try again.');
          }
          return true;
        }
        default:
          return false;
      }
    },
    [accusation, c.finale, caseId, characterId, go, isPartner, name, patchCase, pin, rest],
  );

  /** Works out whether something the detective said was a command, and carries it out. */
  const command = useCallback(
    async (said: string): Promise<boolean> => {
      if (mode === 'confession') return false;
      // With a suspect, only lines addressed to the partner by name are commands.
      if (!isPartner && !WAKE.test(said)) return false;
      try {
        const result = await api.command({ caseId, where: isPartner ? 'partner' : 'suspect', utterance: said, pending: accusingRef.current, accusing: accusation || undefined });
        return await act(result, said);
      } catch {
        return false; // commands are a convenience; the conversation carries on without them
      }
    },
    [accusation, act, caseId, isPartner, mode],
  );

  useEffect(() => {
    const current = useStore.getState().caseState(caseId);
    // Evidence is replayed separately, and asides to the partner are not part of a suspect's conversation.
    const spoken = (l: { role: string; text: string }) => l.role !== 'evidence' && !(l.role === 'user' && !isPartner && WAKE.test(l.text));
    const turns = (): Turn[] =>
      (useStore.getState().caseState(caseId).log[characterId] ?? []).filter(spoken).map((l) => ({ role: l.role as Turn['role'], text: l.text }));
    // How many of those turns belong to the accusation, so the accused can tell it from the earlier questioning.
    const accusationTurns = (): number => {
      const now = useStore.getState().caseState(caseId);
      const from = now.accusation?.suspectId === characterId ? now.accusation.from : (now.log[characterId]?.length ?? 0);
      return (now.log[characterId] ?? []).slice(from).filter(spoken).length;
    };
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
      ? new TextSession({ ...request, accusationTurns: mode === 'accusation' ? accusationTurns : undefined }, turns, handlers)
      : new LiveSession({ ...request, history: mode === 'confession' ? [] : turns(), accusationTurns: mode === 'accusation' ? accusationTurns() : undefined }, handlers);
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
  }, [attempt, typing]);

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
  const leave = () => back(leaveTo);
  const leaveLabel = mode === 'confession' ? 'Back to the verdict' : accusation ? 'Not yet: back to the case file' : 'Back to the case file';
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
  const ended = status === 'closed' || status === 'error';
  const otherPins = state.pins.filter((p) => p.sourceId !== characterId);
  const accused = accusing?.accuse ? c.suspects.find((s) => s.id === accusing.accuse)?.name : undefined;
  const statusLabel = thinking && !ended ? 'Thinking' : typing && !ended ? 'Quiet mode' : muted && !ended ? 'Your microphone is off' : STATUS[status];
  const idle = !caption.user && !caption.assistant && !ended && !thinking && status !== 'connecting';
  // How much of the case the detective has put so far, in this accusation.
  const made = accusation ? log.slice(state.accusation?.suspectId === characterId ? state.accusation.from : 0).filter((l) => l.role !== 'assistant').length : 0;

  return (
    <main className="room" ref={stage}>
      <img className="room-backdrop" src={backdrop} alt="" />
      <div className="room-shade" />

      <header className="room-head">
        <p className={`recorder recorder-${thinking && !ended ? 'thinking' : typing && !ended ? 'standby' : status}`} role="status">
          <span className="recorder-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
          {!typing && <span className="recorder-clock" aria-label="Time in this conversation">{clock}</span>}
        </p>
        <Corner />
      </header>

      <div className="nameplate">
        <p className="nameplate-role">{role}</p>
        <p className="nameplate-name">{name}</p>
      </div>

      <div className="subtitles" aria-live="polite">
        {accusing && (
          <p className="intent" role="status">
            {accused ? `Accusing ${accused}. ${typing ? 'Type' : 'Say'} yes to close the case, or no to keep investigating.` : `Naming the killer: ${typing ? 'type' : 'say'} who.`}
          </p>
        )}
        {caption.user && <p className="subtitle subtitle-you">{caption.user}</p>}
        {caption.assistant && <p className="subtitle">{caption.assistant}</p>}
        {accusation && !ended && (
          <p className="intent intent-accusation" role="status">
            The accusation. Everyone is listening.{' '}
            <button className="link link-light intent-back" onClick={leave}>Not yet</button>
          </p>
        )}
        {idle && log.length === 0 && mode === 'interrogation' && (
          <p className="subtitle subtitle-hint">{typing ? 'Type your first question below.' : 'Speak when you are ready. They can hear you.'}</p>
        )}
        {idle && isPartner && !accusing && (
          <p className="subtitle subtitle-hint">
            {typing ? 'Ask' : 'Ask aloud'} what you are missing, or {typing ? 'type' : 'say'} "{PARTNER_FIRST}, bring me {c.suspects[0].name.split(' ').at(-1)}", "back to the case file" or "I'm ready to name the killer".
          </p>
        )}
        {idle && accusation && (
          <p className="subtitle subtitle-hint">
            {made === 0
              ? `Tell ${name.split(' ').at(-1)} how it was done: when, how, and why it could only be them. ${typing ? 'Type it below.' : 'They can hear you.'}`
              : `When you have made your case, press Rest case${typing ? '' : `, or say "${PARTNER_FIRST}, that's my case"`}.`}
          </p>
        )}
        {idle && mode === 'interrogation' && log.length > 0 && !typing && (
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
              placeholder={typing ? (isPartner ? `Ask ${PARTNER_FIRST}, or tell him what to do` : mode === 'confession' ? 'Ask anything else' : accusation ? 'Make your case' : 'Type your question') : 'Mock mode: type what you would say'}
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
          {(mode === 'interrogation' || accusation) && (
            <Key icon="folder" label="Evidence" title="Show evidence" on={drawer === 'evidence'} disabled={ended} onClick={() => setDrawer(drawer === 'evidence' ? null : 'evidence')} />
          )}
          <Key icon="list" label="Transcript" on={drawer === 'transcript'} onClick={() => setDrawer(drawer === 'transcript' ? null : 'transcript')} />
          <Key icon={typing ? 'mic' : 'keys'} label={typing ? 'Speak' : 'Type'} title={typing ? 'Speak instead' : 'Type instead'} onClick={() => switchInput(typing ? 'voice' : 'text')} />
          {/* Five keys are all a phone has room for: while accusing, the way back is the "Not yet" link above. */}
          {accusation ? (
            <Key icon="accuse" label="Rest case" title="Rest my case: close the case on what you have said" tone="oxblood" disabled={resting} onClick={() => void rest()} />
          ) : (
            <Key icon="leave" label="Leave" title={leaveLabel} tone="oxblood" onClick={leave} />
          )}
        </div>
      </footer>

      {toast && <p className="toast" role="status">{toast}</p>}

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
