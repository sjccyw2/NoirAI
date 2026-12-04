import { useCallback, useEffect, useRef, useState } from 'react';
import { MOCK, api } from '../api';
import { PARTNER, PARTNER_NAME, PARTNER_PORTRAIT, PARTNER_ROLE, asset, caseById } from '../cases';
import { LiveSession, type LiveStatus } from '../live/session';
import type { Progress, SessionMode, Turn } from '../shared';
import { useStore } from '../store';
import { Icon } from '../ui';

interface Props {
  caseId: string;
  characterId: string;
  mode: SessionMode;
}

const STATUS: Record<LiveStatus, string> = {
  connecting: 'Connecting',
  standby: 'Waiting for you to speak',
  live: 'Listening',
  closed: 'Conversation ended',
  error: 'Not connected',
};

export function Room({ caseId, characterId, mode }: Props) {
  const c = caseById(caseId)!;
  const suspect = c.suspects.find((s) => s.id === characterId);
  const isPartner = characterId === PARTNER;
  const name = isPartner ? PARTNER_NAME : suspect!.name;
  const role = isPartner ? PARTNER_ROLE : suspect!.role;
  const backdrop = asset(isPartner ? PARTNER_PORTRAIT : suspect!.portrait);

  const back = useStore((s) => s.back);
  const addLine = useStore((s) => s.addLine);
  const pin = useStore((s) => s.pin);
  const patchCase = useStore((s) => s.patchCase);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const log = state.log[characterId] ?? [];

  const [status, setStatus] = useState<LiveStatus>('connecting');
  const [detail, setDetail] = useState('');
  const [caption, setCaption] = useState({ user: '', assistant: '' });
  const [thinking, setThinking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [drawer, setDrawer] = useState<'evidence' | 'transcript' | null>(null);
  const [toast, setToast] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const session = useRef<LiveSession | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const judging = useRef(false);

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

  useEffect(() => {
    const current = useStore.getState().caseState(caseId);
    const history: Turn[] = (current.log[characterId] ?? [])
      .filter((l) => l.role !== 'evidence')
      .map((l) => ({ role: l.role as Turn['role'], text: l.text }));
    // Lou reasons from exactly what the detective has gathered: every conversation so far, and the pinned lines.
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
    let clearCaption: ReturnType<typeof setTimeout>;

    const live = new LiveSession(
      { caseId, characterId, mode, revealed: Boolean(current.revealed[characterId]), history: mode === 'confession' ? [] : history, progress: isPartner ? progress : undefined },
      {
        onStatus: (s, d) => {
          setStatus(s);
          setDetail(d ?? '');
        },
        onCaption: (speaker, text) => {
          clearTimeout(clearCaption);
          setCaption((prev) => ({ ...prev, [speaker]: text }));
        },
        onTurn: (speaker, text) => {
          addLine(caseId, characterId, speaker, text);
          if (speaker === 'user') setCaption((prev) => ({ ...prev, user: '' }));
          else {
            clearCaption = setTimeout(() => setCaption((prev) => ({ ...prev, assistant: '' })), 6000);
            void judge();
          }
        },
        onThinking: setThinking,
        onLevel: (level) => stage.current?.style.setProperty('--voice', level.toFixed(3)),
      },
    );
    session.current = live;
    void live.start();
    const leave = () => void live.close();
    window.addEventListener('pagehide', leave);
    return () => {
      clearTimeout(clearCaption);
      window.removeEventListener('pagehide', leave);
      void live.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  // A running clock, like a tape counter: conversations are billed by the minute.
  useEffect(() => {
    if (status !== 'live' && status !== 'standby') return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [status]);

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

  const leaveTo = mode === 'confession' ? ({ name: 'verdict', caseId } as const) : ({ name: 'board', caseId } as const);
  const leave = () => back(leaveTo);
  const leaveLabel = mode === 'confession' ? 'Back to the verdict' : 'Back to the case file';
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
  const ended = status === 'closed' || status === 'error';
  const otherPins = state.pins.filter((p) => p.sourceId !== characterId);

  return (
    <main className="room" ref={stage}>
      <img className="room-backdrop" src={backdrop} alt="" />
      <div className="room-shade" />

      <header className="room-head">
        <button className="btn btn-glass" onClick={leave}><Icon name="back" />{leaveLabel}</button>
        <p className={`recorder recorder-${thinking && !ended ? 'thinking' : status}`} role="status">
          <span className="recorder-dot" aria-hidden="true" />
          <span>{thinking && !ended ? 'Thinking' : muted && !ended ? 'Your microphone is off' : STATUS[status]}</span>
          <span className="recorder-clock" aria-label="Time in this conversation">{clock}</span>
        </p>
      </header>

      <div className="nameplate">
        <p className="nameplate-role">{role}</p>
        <p className="nameplate-name">{name}</p>
      </div>

      <div className="subtitles" aria-live="polite">
        {caption.user && <p className="subtitle subtitle-you">{caption.user}</p>}
        {caption.assistant && <p className="subtitle">{caption.assistant}</p>}
        {!caption.user && !caption.assistant && !ended && log.length === 0 && status !== 'connecting' && mode === 'interrogation' && (
          <p className="subtitle subtitle-hint">Speak when you are ready. They can hear you.</p>
        )}
      </div>

      {ended && (
        <div className="room-ended" role="alert">
          <p>{detail || (status === 'error' ? 'The conversation could not be started.' : 'This conversation has ended.')}</p>
          <div className="room-ended-actions">
            <button className="btn btn-lamp" onClick={() => { setElapsed(0); setAttempt((a) => a + 1); }}>Start again</button>
            <button className="btn btn-glass" onClick={leave}>{leaveLabel}</button>
          </div>
        </div>
      )}

      <footer className="room-foot">
        <button className={`btn btn-glass ${muted ? 'is-on' : ''}`} aria-pressed={muted} disabled={ended} onClick={() => { session.current?.setMuted(!muted); setMuted(!muted); }}>
          <Icon name={muted ? 'micOff' : 'mic'} />{muted ? 'Turn microphone on' : 'Mute microphone'}
        </button>
        {mode === 'interrogation' && (
          <button className="btn btn-glass" disabled={ended} onClick={() => setDrawer(drawer === 'evidence' ? null : 'evidence')}><Icon name="folder" />Show evidence</button>
        )}
        <button className="btn btn-glass" onClick={() => setDrawer(drawer === 'transcript' ? null : 'transcript')}><Icon name="list" />Transcript</button>
        {MOCK && (
          <form className="mock-say" onSubmit={(e) => { e.preventDefault(); const input = e.currentTarget.elements.namedItem('say') as HTMLInputElement; if (input.value.trim()) window.__noirMock?.say(input.value.trim()); input.value = ''; }}>
            <input name="say" placeholder="Mock mode: type what you would say" aria-label="Say (mock mode)" />
          </form>
        )}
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
