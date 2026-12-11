import { useEffect, useState } from 'react';
import { API_BASE, ApiError, MOCK, accessCode, api } from './api';
import { Board } from './screens/Board';
import { Brief } from './screens/Brief';
import { ColdOpen } from './screens/ColdOpen';
import { Desk } from './screens/Desk';
import { Files } from './screens/Files';
import { Gathering } from './screens/Gathering';
import { Home } from './screens/Home';
import { Room } from './screens/Room';
import { Scene } from './screens/Scene';
import { Setup } from './screens/Setup';
import { Verdict } from './screens/Verdict';
import { mayOpen, useArc } from './arc';
import { caseById } from './cases';
import { installKeys } from './keys';
import { ambience, bedFor, installSound, play, setSoundEnabled } from './sound';
import { pathOf, useStore, viewOf } from './store';
import { TOUR_CASE, useSetupDue } from './tour';
import { Wordmark } from './ui';

type Gate = 'checking' | 'open' | 'locked' | 'unconfigured' | 'unreachable';

export function App() {
  const view = useStore((s) => s.view);
  const [gate, setGate] = useState<Gate>(MOCK ? 'open' : 'checking');
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  const setupDue = useSetupDue();
  // The arc across cases is a trial: his desk is there only when an arc has been chosen.
  const arc = useArc((s) => s.arc);

  // Keep the screen in step with the address bar: on load, and whenever the
  // player uses the browser's Back or Forward buttons.
  useEffect(() => {
    const sync = () => {
      const view = viewOf(location.hash, (id) => Boolean(caseById(id)));
      // A last case opens only once its arc has come that far (arc.ts); before that its address is the case files.
      if ('caseId' in view && !mayOpen(view.caseId)) {
        history.replaceState(history.state, '', pathOf({ name: 'files' }));
        return useStore.getState().sync({ name: 'files' });
      }
      useStore.getState().sync(view);
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  // Sound follows the game without the screens having to ask for it: the room
  // tone changes with the place, keys clack, paper slides, and the moments
  // that matter (a secret given up, a verdict) get their own cue.
  const sound = useStore((s) => s.sound);
  const input = useStore((s) => s.input);
  useEffect(() => {
    installSound();
    const removeKeys = installKeys();
    // Watch the case files for the two events worth a cue.
    const stop = useStore.subscribe((now, before) => {
      for (const [id, c] of Object.entries(now.cases)) {
        const was = before.cases[id];
        if (Object.keys(c.revealed).length > Object.keys(was?.revealed ?? {}).length) play('reveal', 0.3);
        if (c.pins.length > (was?.pins.length ?? 0)) play('pin');
        if (c.result && !was?.result) {
          play('stamp', 0.5);
          play(c.result.correct ? 'solved' : 'failed', 1.1);
        }
      }
    });
    return () => {
      removeKeys();
      stop();
    };
  }, []);
  useEffect(() => setSoundEnabled(sound), [sound]);
  useEffect(() => {
    // The room tone is quiet everywhere, rises and falls by itself (bedChain in sound.ts), and drops further while a voice is speaking (voiceLevel).
    if (view.name === 'home' || view.name === 'files') ambience('rain', 0.18);
    // His desk is by the same window. Under a live microphone the rain stays low, as a room's air does.
    else if (view.name === 'desk') ambience('rain', input === 'voice' ? 0.05 : 0.14);
    // Under a live microphone the room's air stays very low, so it is never mistaken for someone speaking.
    else if (view.name === 'room' || view.name === 'gathering') ambience('tape', input === 'voice' ? 0.04 : 0.08);
    else ambience(bedFor(view.caseId), 0.15);
  }, [view, input]);
  useEffect(() => {
    if (view.name === 'room' || view.name === 'gathering') play('door', 0.05);
    else if (view.name !== 'home') play('paper', 0.05);
  }, [view]);

  useEffect(() => {
    if (MOCK) return;
    if (!API_BASE) return setGate('unconfigured');
    api
      .health()
      .then((h) => (h.locked ? api.unlock().then(() => setGate('open'), () => setGate('locked')) : setGate('open')))
      .catch(() => setGate('unreachable'));
  }, []);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    accessCode.set(code.trim());
    try {
      await api.unlock();
      setGate('open');
    } catch (err) {
      setWrong(err instanceof ApiError && err.status === 401);
      if (!(err instanceof ApiError && err.status === 401)) setGate('unreachable');
    }
  }

  if (gate === 'checking') return <main className="gate" aria-busy="true" />;

  if (gate !== 'open') {
    return (
      <main className="gate">
        <Wordmark />
        {gate === 'locked' && (
          <form onSubmit={unlock} className="gate-form">
            <label htmlFor="code">Enter the access code to open the case files.</label>
            <input id="code" type="password" autoFocus autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} />
            <button className="btn btn-lamp" type="submit">Open the files</button>
            {wrong && <p role="alert" className="gate-error">That code was not accepted.</p>}
          </form>
        )}
        {gate === 'unconfigured' && (
          <p className="gate-note">
            This copy of the game has no server address. Build it with <code>VITE_API_BASE</code> set to your Cloudflare
            Worker's URL, or add <code>?api=https://your-worker.workers.dev</code> to the address. To look around without
            a server, add <code>?mock</code>.
          </p>
        )}
        {gate === 'unreachable' && (
          <p className="gate-note">
            The game server at <code>{API_BASE}</code> did not answer. Check that the Worker is deployed and that this
            site's address is in its allowed origins, then reload.
          </p>
        )}
      </main>
    );
  }

  // A first visit to the first case: before any of it, Conan introduces himself and settles how the detective will play.
  // The verdict and what follows it are not part of the investigation, and are left alone.
  const investigating = view.name === 'open' || view.name === 'scene' || view.name === 'brief' || view.name === 'board' || (view.name === 'room' && view.mode !== 'confession');
  if (setupDue && investigating && view.caseId === TOUR_CASE) {
    const fresh = !useStore.getState().caseState(TOUR_CASE).briefed;
    // The way out is the way out of the screen he is standing in front of.
    const out = view.name === 'board' || ((view.name === 'open' || view.name === 'brief') && fresh) ? ({ name: 'files' } as const) : ({ name: 'board', caseId: TOUR_CASE } as const);
    return (
      <Setup
        opening={view.name === 'open' && Boolean(caseById(TOUR_CASE)?.opening)}
        exit={{ label: out.name === 'files' ? 'Case files' : 'Case file', go: () => useStore.getState().up(out) }}
      />
    );
  }

  switch (view.name) {
    case 'files':
      return <Files />;
    case 'desk':
      return arc ? <Desk key={arc} /> : <Files />;
    case 'open':
      return <ColdOpen caseId={view.caseId} />;
    case 'scene':
      return <Scene caseId={view.caseId} at={view.at ?? 0} />;
    case 'brief':
      return <Brief caseId={view.caseId} />;
    case 'board':
      return <Board caseId={view.caseId} />;
    case 'room':
      return <Room key={`${view.caseId}:${view.characterId}:${view.mode}`} caseId={view.caseId} characterId={view.characterId} mode={view.mode} />;
    case 'gathering':
      return <Gathering key={view.caseId} caseId={view.caseId} />;
    case 'verdict':
      return <Verdict caseId={view.caseId} />;
    default:
      return <Home />;
  }
}
