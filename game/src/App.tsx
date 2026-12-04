import { useEffect, useState } from 'react';
import { API_BASE, ApiError, MOCK, accessCode, api } from './api';
import { Board } from './screens/Board';
import { Brief } from './screens/Brief';
import { Files } from './screens/Files';
import { Home } from './screens/Home';
import { Room } from './screens/Room';
import { Verdict } from './screens/Verdict';
import { caseById } from './cases';
import { useStore, viewOf } from './store';

type Gate = 'checking' | 'open' | 'locked' | 'unconfigured' | 'unreachable';

export function App() {
  const view = useStore((s) => s.view);
  const [gate, setGate] = useState<Gate>(MOCK ? 'open' : 'checking');
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);

  // Keep the screen in step with the address bar: on load, and whenever the
  // player uses the browser's Back or Forward buttons.
  useEffect(() => {
    const sync = () => useStore.getState().sync(viewOf(location.hash, (id) => Boolean(caseById(id))));
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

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
        <h1 className="wordmark">Noir AI</h1>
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

  switch (view.name) {
    case 'files':
      return <Files />;
    case 'brief':
      return <Brief caseId={view.caseId} />;
    case 'board':
      return <Board caseId={view.caseId} />;
    case 'room':
      return <Room key={`${view.caseId}:${view.characterId}:${view.mode}`} caseId={view.caseId} characterId={view.characterId} mode={view.mode} />;
    case 'verdict':
      return <Verdict caseId={view.caseId} />;
    default:
      return <Home />;
  }
}
