import { useEffect, useState } from 'react';
import { asset, caseById, caseNumber } from '../cases';
import { Comic } from '../comic';
import { useStore } from '../store';
import { Corner, Icon } from '../ui';

/**
 * A case with a closing comic is closed in three steps once the gathering is
 * over: the stamp comes down, a short comic shows what really happened, and
 * then the verdict sheet is on the desk. The first two are seen once; after
 * that the sheet opens directly.
 */
type Step = 'beat' | 'comic' | 'sheet';

/** How long the stamp is held before the comic starts, unless the player taps first. */
const BEAT_MS = 2200;

export function Verdict({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const replace = useStore((s) => s.replace);
  const up = useStore((s) => s.up);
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
          <button className="btn btn-ink" onClick={() => replace({ name: 'board', caseId })}>Go to the case file</button>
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
  const stamp = !result.correct ? 'Wrong suspect' : proven ? 'Case closed' : 'Unproven';
  const line = result.correct
    ? `You named ${result.killer.name}, and you were right${proven ? '.' : ', but you could not make it stick.'}`
    : `You named ${result.accused.name}. The killer was ${result.killer.name}.`;

  if (step === 'beat') {
    // The stamp and its sound were set off when the accusation was filed; this only holds the moment.
    return (
      <main className="desk verdict verdict-beat" onClick={() => setStep('comic')}>
        <div className="sheet verdict-slip">
          <p className="typed">Case no. {caseNumber(caseId)}, {c.title}</p>
          <h1 className={`verdict-stamp ${result.correct && proven ? 'is-ok' : ''}`}>{stamp}</h1>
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

  const confession = result.correct && (
    <button className="btn btn-stamp" onClick={() => go({ name: 'room', caseId, characterId: killer.id, mode: 'confession' })}>Hear the confession</button>
  );

  return (
    <main className="desk verdict">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => up({ name: 'files' })}><Icon name="back" />Case files</button>
        {/* The verdict and the case file sit side by side under the case files: each opens in the other's place. */}
        <button className="btn btn-quiet" onClick={() => replace({ name: 'board', caseId })}><Icon name="folder" />Case file</button>
        <Corner />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">Case no. {caseNumber(caseId)}</div>
        <div className="folder-body">
          <header className="verdict-head">
            <p className="typed">{c.title}</p>
            <h1 className={`verdict-stamp ${result.correct && proven ? 'is-ok' : ''}`}>{stamp}</h1>
            <p className="verdict-line">{line}</p>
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

          <footer className="verdict-foot">
            <button className="btn btn-ink" onClick={() => replace({ name: 'board', caseId })}><Icon name="folder" />Open the case file</button>
            <button className="link" onClick={() => { resetCase(caseId); replace({ name: c.opening ? 'open' : 'brief', caseId }); }}>Start this case over</button>
          </footer>
        </div>
      </div>
    </main>
  );
}
