import { asset, caseById, caseNumber } from '../cases';
import { useStore } from '../store';
import { Corner, Icon } from '../ui';

export function Verdict({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const resetCase = useStore((s) => s.resetCase);
  const state = useStore((s) => s.cases[caseId]);
  const result = state?.result;
  if (!result) {
    return (
      <main className="desk verdict">
        <div className="sheet warrant">
          <p className="typed">This case is still open.</p>
          <button className="btn btn-ink" onClick={() => go({ name: 'board', caseId })}>Go to the case file</button>
        </div>
      </main>
    );
  }
  const killer = c.suspects.find((s) => s.id === result.killer.id)!;
  const found = Object.keys(state.revealed).length;
  // How the case stood when the room emptied: graded on what was shown in front of everyone, not only on the name.
  const sum = state.summation;
  const others = c.suspects.length - 1;
  const proven = !sum || sum.outcome === 'broken';
  const grade = !sum
    ? null
    : !result.correct
      ? { name: 'Collapsed', line: 'You accused an innocent person in front of everyone, and the killer left the room with the rest.' }
      : sum.outcome !== 'broken'
        ? { name: 'Circumstantial', line: `The right name, but you never showed ${!sum.how && !sum.why ? 'how it was done or why' : !sum.how ? 'how it was done' : 'why'}. ${result.killer.name} admitted nothing.` }
        : sum.cleared.length >= others
          ? { name: 'Airtight', line: 'Every secret in the open, the method and the motive shown, and a confession in front of witnesses.' }
          : { name: 'Sound', line: `You showed how and why, and the killer broke. ${others - sum.cleared.length} of the others left that room with their secrets intact.` };
  const points: [boolean, string][] = sum
    ? [
        [result.correct, 'Named the killer'],
        [sum.how, 'Showed how it was done'],
        [sum.why, 'Showed why'],
        [sum.cleared.length >= others, `Brought the others' secrets into the open: ${sum.cleared.length} of ${others}`],
      ]
    : [];

  return (
    <main className="desk verdict">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'files' })}><Icon name="back" />Case files</button>
        <button className="btn btn-quiet" onClick={() => { resetCase(caseId); go({ name: 'brief', caseId }); }}>Start this case over</button>
        <Corner />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">Case no. {caseNumber(caseId)}</div>
        <div className="folder-body">
          <header className="verdict-head">
            <p className="typed">{c.title}</p>
            <h1 className={`verdict-stamp ${result.correct && proven ? 'is-ok' : ''}`}>{!result.correct ? 'Wrong suspect' : proven ? 'Case closed' : 'Unproven'}</h1>
            <p className="verdict-line">
              {result.correct
                ? `You named ${result.killer.name}, and you were right${proven ? '.' : ', but you could not make it stick.'}`
                : `You named ${result.accused.name}. The killer was ${result.killer.name}.`}
            </p>
          </header>

          {grade && (
            <section className="sheet summation" aria-labelledby="h-summation">
              <h2 id="h-summation" className="section-title section-title-ink">Your case in front of the room</h2>
              <p className="summation-grade"><span className={`stamp ${grade.name === 'Airtight' || grade.name === 'Sound' ? 'stamp-ok' : ''}`}>{grade.name}</span></p>
              <p className="typed">{grade.line}</p>
              <ul className="summation-points typed">
                {points.map(([made, label]) => (
                  <li key={label} className={made ? 'is-made' : ''}><span aria-hidden="true">{made ? '☒' : '☐'}</span> {label}<span className="sr-only">{made ? ' (done)' : ' (not done)'}</span></li>
                ))}
              </ul>
            </section>
          )}

          <section className="verdict-killer">
            <figure className="print">
              <img className="prop prop-clip" src={asset('art/paperclip.webp')} alt="" />
              <img src={asset(killer.portrait)} alt={killer.name} />
              <figcaption className="typed">{killer.name}</figcaption>
            </figure>
            <div className="sheet">
              <h2 className="section-title section-title-ink">What happened</h2>
              <p className="typed">{result.killer.reveal}</p>
              {!result.correct && (<><h2 className="section-title section-title-ink">Why {result.accused.name} is innocent</h2><p className="typed">{result.accused.reveal}</p></>)}
              {result.correct && (
                <button className="btn btn-stamp" onClick={() => go({ name: 'room', caseId, characterId: killer.id, mode: 'confession' })}>Hear the confession</button>
              )}
            </div>
          </section>

          <section>
            <h2 className="section-title section-title-ink">Secrets: you uncovered {found} of {c.suspects.length}</h2>
            <ul className="secrets">
              {result.suspects.map((s) => {
                const pub = c.suspects.find((p) => p.id === s.id)!;
                const got = Boolean(state.revealed[s.id]);
                return (
                  <li key={s.id} className={`sheet ${got ? 'is-found' : ''}`}>
                    <img className="print" src={asset(pub.portrait)} alt="" loading="lazy" />
                    <div>
                      <p className="placard-name">{pub.name} <span className={`stamp stamp-small ${got ? 'stamp-ok' : 'stamp-ink'}`}>{got ? 'Uncovered' : 'Missed'}</span></p>
                      <p className="typed"><strong>Was hiding:</strong> {s.secret}</p>
                      <p className="typed">{s.reveal}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
