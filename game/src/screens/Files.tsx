import { FILE, lastCaseOf, useArc, useDesk, useStage } from '../arc';
import '../arc.css';
import { gradeOf, starRow } from '../grade';
import { CASES, PARTNER_FIRST, asset, caseNumber, partnerPortrait } from '../cases';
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
  // The arc across cases, when one is being tried: his desk, and the grey file that cannot be opened yet.
  const trial = useDesk();
  const reach = useArc((s) => s.setReach);
  // Something has come onto his desk since the boss was last there (and before the first visit, everything has).
  const stage = useStage();
  const fresh = trial !== null && stage > trial.desk.greeted;
  // Once he has handed the grey file over, it is a case like the others, where its case has been written.
  const last = trial?.desk.last ? lastCaseOf(trial.arc.id) : undefined;
  const lastState = last ? cases[last.id] : undefined;
  /** Where a case's file opens: its verdict, its case file, or its beginning. */
  const into = (c: { id: string; opening?: unknown }, state: (typeof cases)[string] | undefined) =>
    state?.result ? ({ name: 'verdict', caseId: c.id } as const) : state?.briefed ? ({ name: 'board', caseId: c.id } as const) : ({ name: c.opening ? 'open' : 'brief', caseId: c.id } as const);
  /** The stamp on a file: how its case stands. */
  const statusOf = (state: (typeof cases)[string] | undefined) => (state?.result ? (state.result.correct ? 'Closed' : 'Wrong suspect') : state?.briefed ? 'Open' : '');
  const stampClass = (status: string) => `stamp ${status === 'Closed' || status === 'Start here' ? 'stamp-ok' : status === 'Open' ? 'stamp-open' : ''}`;

  return (
    <main className="desk files">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => up({ name: 'home' })}><Icon name="back" />Title</button>
        {trial && (
          <button className="btn btn-quiet files-desk" onClick={() => go({ name: 'desk' })}>
            <img src={asset(partnerPortrait())} alt="" />{PARTNER_FIRST}'s desk
            {fresh && <span className="files-desk-new" role="img" aria-label="Something new is on it" />}
          </button>
        )}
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
          const status = statusOf(state) || (touring && c.id === TOUR_CASE ? 'Start here' : '');
          return (
            <li key={c.id} style={{ '--deal': i } as React.CSSProperties}>
              <button
                className="dossier"
                onClick={() => go(into(c, state))}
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
                  {status && <span className={stampClass(status)}>{status}</span>}
                </span>
              </button>
            </li>
          );
        })}
        {trial && (
          <li style={{ '--deal': CASES.length } as React.CSSProperties}>
            {/* The last file. It is on his desk, under his cup, and reaching for it here goes there. Once he has handed it over it opens like any other. */}
            <button
              className="dossier dossier-grey"
              onClick={() => {
                if (last) return go(into(last, lastState));
                reach(FILE);
                go({ name: 'desk' });
              }}
            >
              <span className="dossier-tab typed">{trial.arc.file.tab}</span>
              <span className="dossier-body">
                <span className="dossier-photo">
                  <span className="greyfile">
                    <img className="prop greyfile-art" src={asset('art/arc/file.webp')} alt="" loading="lazy" />
                    {!trial.desk.last && <img className="prop greyfile-cup" src={asset('art/arc/cup.webp')} alt="" />}
                  </span>
                </span>
                <span className="dossier-label">
                  <span className="dossier-title">{trial.desk.last ? trial.desk.last.title : trial.arc.file.title}</span>
                  <span className="typed">{trial.desk.last ? trial.desk.last.era : `On ${PARTNER_FIRST}'s desk`}</span>
                  <span className="dossier-summary">{trial.desk.last ? 'He has handed it over.' : trial.arc.file.line}</span>
                </span>
                {!trial.desk.last && <span className="stamp stamp-ink">{trial.arc.file.stamp}</span>}
                {last && statusOf(lastState) && <span className={stampClass(statusOf(lastState))}>{statusOf(lastState)}</span>}
              </span>
            </button>
          </li>
        )}
      </ul>
    </main>
  );
}
