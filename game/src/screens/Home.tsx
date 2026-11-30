import { CASES, asset } from '../cases';
import { useStore } from '../store';

const LANGUAGE: Record<string, string> = { yue: 'Spoken in Cantonese', zh: 'Spoken in Mandarin' };

export function Home() {
  const go = useStore((s) => s.go);
  const cases = useStore((s) => s.cases);

  return (
    <main className="home">
      <header className="home-head">
        <h1 className="wordmark">Noir AI</h1>
        <p>
          Thirteen deaths, five suspects each. Sit across from them and ask your questions out loud. They will lie to
          you until you give them a reason not to.
        </p>
      </header>

      <ul className="case-grid">
        {CASES.map((c) => {
          const state = cases[c.id];
          const status = state?.result ? (state.result.correct ? 'Solved' : 'Wrong suspect') : state?.briefed ? 'Open' : '';
          return (
            <li key={c.id}>
              <button
                className="case-card"
                onClick={() => go(state?.result ? { name: 'verdict', caseId: c.id } : state?.briefed ? { name: 'board', caseId: c.id } : { name: 'brief', caseId: c.id })}
              >
                <img src={asset(c.crimeScene.image)} alt="" loading="lazy" />
                <span className="case-card-text">
                  <span className="case-era">{c.era}</span>
                  <span className="case-title">{c.title}</span>
                  <span className="case-summary">{c.summary}</span>
                  {LANGUAGE[c.language] && <span className="case-lang">{LANGUAGE[c.language]}</span>}
                </span>
                {status && <span className={`stamp ${status === 'Solved' ? 'stamp-ok' : status === 'Open' ? 'stamp-open' : ''}`}>{status}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
