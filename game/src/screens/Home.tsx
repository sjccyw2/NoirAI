import { CASES, asset, caseNumber } from '../cases';
import { useStore } from '../store';

const LANGUAGE: Record<string, string> = { yue: 'Spoken in Cantonese', zh: 'Spoken in Mandarin' };

export function Home() {
  const go = useStore((s) => s.go);
  const cases = useStore((s) => s.cases);
  const solved = CASES.filter((c) => cases[c.id]?.result?.correct).length;

  return (
    <main className="home">
      <header className="hero" style={{ backgroundImage: `url("${asset('art/hero.webp')}")` }}>
        <div className="hero-text">
          <h1 className="wordmark">Noir AI</h1>
          <p className="hero-line">
            Thirteen deaths. Five suspects each. Sit across from them and ask your questions out loud. They will lie to
            you until you give them a reason not to.
          </p>
          <a className="btn btn-lamp" href="#files" onClick={(e) => { e.preventDefault(); document.getElementById('files')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Open the case files
          </a>
        </div>
      </header>

      <section id="files" className="files">
        <div className="files-head">
          <h2 className="section-title">Case files</h2>
          <p className="typed">{solved} of {CASES.length} closed</p>
        </div>
        <ul className="dossiers">
          {CASES.map((c) => {
            const state = cases[c.id];
            const status = state?.result ? (state.result.correct ? 'Closed' : 'Wrong suspect') : state?.briefed ? 'Open' : '';
            return (
              <li key={c.id}>
                <button
                  className="dossier"
                  onClick={() => go(state?.result ? { name: 'verdict', caseId: c.id } : state?.briefed ? { name: 'board', caseId: c.id } : { name: 'brief', caseId: c.id })}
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
      </section>
    </main>
  );
}
