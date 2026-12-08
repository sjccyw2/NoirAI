import { gradeOf, starRow } from '../grade';
import { CASES, asset, caseNumber } from '../cases';
import { useStore } from '../store';
import { TOUR_CASE, useTour } from '../tour';
import { Corner, Icon } from '../ui';

const LANGUAGE: Record<string, string> = { yue: 'Spoken in Cantonese', zh: 'Spoken in Mandarin' };

/** The case files, dealt out on the desk. */
export function Files() {
  const go = useStore((s) => s.go);
  const up = useStore((s) => s.up);
  const cases = useStore((s) => s.cases);
  const solved = CASES.filter((c) => cases[c.id]?.result?.correct).length;
  // On a first visit the first case is marked as the place to begin: Conan shows a new detective round in it.
  const touring = useTour((s) => s.on);

  return (
    <main className="desk files">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => up({ name: 'home' })}><Icon name="back" />Title</button>
        <Corner />
      </nav>
      <div className="files-head">
        <h1 className="section-title">Case files</h1>
        <p className="typed">{solved} of {CASES.length} closed</p>
      </div>
      <ul className="dossiers">
        {CASES.map((c, i) => {
          const state = cases[c.id];
          // A case that went through the gathering carries its marks out of five.
          const marks = state?.result ? gradeOf(c, state.result, state.summation) : null;
          const status = state?.result ? (state.result.correct ? 'Closed' : 'Wrong suspect') : state?.briefed ? 'Open' : touring && c.id === TOUR_CASE ? 'Start here' : '';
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
                    {marks && <span className="dossier-stars" role="img" aria-label={`${marks.stars} of ${marks.of} stars`}>{starRow(marks.stars, marks.of)}</span>}
                  </span>
                  {status && <span className={`stamp ${status === 'Closed' || status === 'Start here' ? 'stamp-ok' : status === 'Open' ? 'stamp-open' : ''}`}>{status}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
