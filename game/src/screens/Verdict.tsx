import { useEffect, useState } from 'react';
import { asset, caseById, caseNumber } from '../cases';
import { Comic } from '../comic';
import { useStore } from '../store';
import { Corner, Icon } from '../ui';

/**
 * A case with an ending is closed in three steps: the stamp comes down, a short
 * comic shows what really happened, and then the verdict sheet is on the desk.
 * The first two are seen once; after that the sheet opens directly.
 */
type Step = 'beat' | 'comic' | 'sheet';

/** How long the stamp is held before the comic starts, unless the player taps first. */
const BEAT_MS = 2200;

/** One word for how much of the proof was made, when the right person was named. */
function gradeOf(made: number, of: number): { word: string; line: string; tone: string } {
  if (made === of) return { word: 'Airtight', line: 'You made every point of the proof.', tone: 'stamp-ok' };
  if (made === 0) return { word: 'A lucky guess', line: 'The right name, and none of the proof.', tone: '' };
  if (of >= 3 && made === of - 1) return { word: 'Sound', line: 'You made all but one point of the proof.', tone: 'stamp-ok' };
  if (of >= 3 && made === 1) return { word: 'A lucky guess', line: `The right name, and one point of the proof out of ${of}.`, tone: '' };
  return { word: 'Thin', line: `You made ${made} of the ${of} points of the proof.`, tone: 'stamp-open' };
}

export function Verdict({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const resetCase = useStore((s) => s.resetCase);
  const patchCase = useStore((s) => s.patchCase);
  const state = useStore((s) => s.cases[caseId]);
  const result = state?.result;
  const finale = result?.finale;
  const hasComic = Boolean(finale?.panels.length);
  const [step, setStep] = useState<Step>(() => (hasComic && !state?.closingSeen ? 'beat' : 'sheet'));

  // The beat: long enough to read the stamp and the line, then on to the comic. A tap or a key moves it on sooner.
  useEffect(() => {
    if (step !== 'beat') return;
    const on = () => setStep('comic');
    const timer = setTimeout(on, BEAT_MS);
    const onKey = (e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'ArrowRight') && on();
    window.addEventListener('keydown', onKey);
    // Have the comic's first picture ready.
    const first = finale?.panels[0];
    if (first && first.image !== 'lineup') new Image().src = asset(first.image);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [step, finale]);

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
  const stamp = result.correct ? 'Case closed' : 'Wrong suspect';
  const line = result.correct
    ? `You named ${result.killer.name}, and you were right.`
    : `You named ${result.accused.name}. The killer was ${result.killer.name}.`;

  if (step === 'beat') {
    // The stamp and its sound were set off when the accusation was filed; this only holds the moment.
    return (
      <main className="desk verdict verdict-beat" onClick={() => setStep('comic')}>
        <div className="sheet verdict-slip">
          <p className="typed">Case no. {caseNumber(caseId)}, {c.title}</p>
          <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{stamp}</h1>
          <p className="verdict-line">{line}</p>
        </div>
      </main>
    );
  }

  if (step === 'comic' && finale) {
    return (
      <Comic
        caseId={caseId}
        panels={finale.panels}
        audio={finale.audio}
        script="closing"
        doneLabel="See the verdict"
        onDone={() => {
          patchCase(caseId, (s) => ({ ...s, closingSeen: true }));
          setStep('sheet');
        }}
      />
    );
  }

  const points = finale?.deductions ?? [];
  const made = points.filter((p) => p.made).length;
  const grade = gradeOf(made, points.length);
  const confession = result.correct && (
    <button className="btn btn-stamp" onClick={() => go({ name: 'room', caseId, characterId: killer.id, mode: 'confession' })}>Hear the confession</button>
  );

  return (
    <main className="desk verdict">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'files' })}><Icon name="back" />Case files</button>
        <button className="btn btn-quiet" onClick={() => { resetCase(caseId); go({ name: c.opening ? 'open' : 'brief', caseId }); }}>Start this case over</button>
        <Corner />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">Case no. {caseNumber(caseId)}</div>
        <div className="folder-body">
          <header className="verdict-head">
            <p className="typed">{c.title}</p>
            <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{stamp}</h1>
            <p className="verdict-line">{line}</p>
          </header>

          {/* How much of the proof the detective actually made. */}
          {points.length > 0 &&
            (result.correct ? (
              <section className="sheet verdict-case" aria-labelledby="h-case">
                <h2 id="h-case" className="section-title section-title-ink">Your case against {result.accused.name}</h2>
                <p className="verdict-grade">
                  <span className={`stamp ${grade.tone}`}>{grade.word}</span>
                  <span className="typed">{grade.line}</span>
                </p>
                <ul className="verdict-points">
                  {points.map((p) => (
                    <li key={p.label} className={p.made ? '' : 'is-missed'}>
                      <span className={`stamp stamp-small ${p.made ? 'stamp-ok' : 'stamp-ink'}`}>{p.made ? 'Made' : 'Missed'}</span>
                      <span className="typed">{p.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <section className="sheet verdict-case" aria-labelledby="h-case">
                <h2 id="h-case" className="section-title section-title-ink">What would have proved it</h2>
                <p className="typed">You made your case against {result.accused.name}. This is the case against {result.killer.name}.</p>
                <ol className="verdict-points verdict-points-plain">
                  {points.map((p, i) => (
                    <li key={p.label}>
                      <span className="typed">{i + 1}.</span>
                      <span className="typed">{p.label}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}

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
              {hasComic ? (
                <div className="verdict-actions">
                  {confession}
                  <button className="btn btn-ink" onClick={() => setStep('comic')}><Icon name="play" filled />Watch what happened again</button>
                </div>
              ) : (
                confession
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
