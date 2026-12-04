import { asset, caseById, caseNumber } from '../cases';
import { useStore } from '../store';
import { FullScreen, Icon } from '../ui';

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

  return (
    <main className="desk verdict">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'files' })}><Icon name="back" />Case files</button>
        <button className="btn btn-quiet" onClick={() => { resetCase(caseId); go({ name: 'brief', caseId }); }}>Start this case over</button>
        <FullScreen />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">Case no. {caseNumber(caseId)}</div>
        <div className="folder-body">
          <header className="verdict-head">
            <p className="typed">{c.title}</p>
            <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{result.correct ? 'Case closed' : 'Wrong suspect'}</h1>
            <p className="verdict-line">
              {result.correct
                ? `You named ${result.killer.name}, and you were right.`
                : `You named ${result.accused.name}. The killer was ${result.killer.name}.`}
            </p>
          </header>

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
