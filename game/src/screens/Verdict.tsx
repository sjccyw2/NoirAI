import { asset, caseById } from '../cases';
import { useStore } from '../store';

export function Verdict({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const resetCase = useStore((s) => s.resetCase);
  const state = useStore((s) => s.cases[caseId]);
  const result = state?.result;
  if (!result) {
    return (
      <main className="verdict">
        <p>This case is still open.</p>
        <button className="btn btn-ink-ghost" onClick={() => go({ name: 'board', caseId })}>Go to the case board</button>
      </main>
    );
  }
  const killer = c.suspects.find((s) => s.id === result.killer.id)!;
  const found = Object.keys(state.revealed).length;

  return (
    <main className="verdict">
      <header className="verdict-head">
        <p className="case-era">{c.title}</p>
        <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{result.correct ? 'Case closed' : 'Wrong suspect'}</h1>
        <p className="verdict-line">
          {result.correct
            ? `You named ${result.killer.name}, and you were right.`
            : `You named ${result.accused.name}. The killer was ${result.killer.name}.`}
        </p>
      </header>

      <section className="verdict-killer">
        <figure className="photo"><img src={asset(killer.portrait)} alt={killer.name} /></figure>
        <div>
          <h2>What happened</h2>
          <p>{result.killer.reveal}</p>
          {!result.correct && (<><h2>Why {result.accused.name} is innocent</h2><p>{result.accused.reveal}</p></>)}
          {result.correct && (
            <button className="btn btn-stamp" onClick={() => go({ name: 'room', caseId, characterId: killer.id, mode: 'confession' })}>Hear the confession</button>
          )}
        </div>
      </section>

      <section>
        <h2>Secrets: you uncovered {found} of {c.suspects.length}</h2>
        <ul className="secrets">
          {result.suspects.map((s) => {
            const pub = c.suspects.find((p) => p.id === s.id)!;
            const got = Boolean(state.revealed[s.id]);
            return (
              <li key={s.id} className={got ? 'is-found' : ''}>
                <img src={asset(pub.portrait)} alt="" loading="lazy" />
                <div>
                  <p className="placard-name">{pub.name} <span className={`tag ${got ? 'tag-ok' : 'tag-quiet'}`}>{got ? 'Uncovered' : 'Missed'}</span></p>
                  <p><strong>Was hiding:</strong> {s.secret}</p>
                  <p>{s.reveal}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="verdict-foot">
        <button className="btn btn-ink-ghost" onClick={() => go({ name: 'home' })}>Case files</button>
        <button className="btn btn-ink-ghost" onClick={() => { resetCase(caseId); go({ name: 'brief', caseId }); }}>Start this case over</button>
      </footer>
    </main>
  );
}
