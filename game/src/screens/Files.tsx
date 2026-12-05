import { CASES, asset, caseNumber } from '../cases';
import { useStore } from '../store';
import { Corner, Icon } from '../ui';

const LANGUAGE: Record<string, string> = { yue: 'Spoken in Cantonese', zh: 'Spoken in Mandarin' };

/** The case files, dealt out on the desk. */
export function Files() {
  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const cases = useStore((s) => s.cases);
  const solved = CASES.filter((c) => cases[c.id]?.result?.correct).length;

  return (
    <main className="desk files">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'home' })}><Icon name="back" />Title</button>
        <Corner />
      </nav>
      <div className="files-head">
        <h1 className="section-title">Case files</h1>
        <p className="typed">{solved} of {CASES.length} closed</p>
      </div>
      <ul className="dossiers">
        {CASES.map((c, i) => {
          const state = cases[c.id];
          const status = state?.result ? (state.result.correct ? 'Closed' : 'Wrong suspect') : state?.briefed ? 'Open' : '';
          return (
            <li key={c.id} style={{ '--deal': i } as React.CSSProperties}>
              <button
                className="dossier"
                onClick={() => go(state?.result ? { name: 'verdict', caseId: c.id } : state?.briefed ? { name: 'board', caseId: c.id } : { name: c.opening ? 'open' : 'brief', caseId: c.id })}
              >
                <span className="dossier-tab typed">Case {caseNumber(c.id)}</span>
                <span className="dossier-body">
                  <span className="print dossier-photo">
                    <img className="prop prop-clip" src={asset('art/paperclip.webp')} alt="" />
                    <img src={asset(c.crimeScene.image)} alt="" loading="lazy" />
                  </span>
                  <span className="dossier-label">
                    <span className="dossier-title">{c.title}</span>
                    <span className="typed">{c.era}</span>
                    <span className="dossier-summary">{c.summary}</span>
                    {LANGUAGE[c.language] && <span className="typed dossier-lang">{LANGUAGE[c.language]}</span>}
                  </span>
                  {status && <span className={`stamp ${status === 'Closed' ? 'stamp-ok' : status === 'Open' ? 'stamp-open' : ''}`}>{status}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
