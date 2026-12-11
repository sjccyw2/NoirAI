import { gradeOf, starRow } from '../grade';
import { useEffect, useState } from 'react';
import { useArc, useDesk } from '../arc';
import '../arc.css';
import { PARTNER_FIRST, asset, caseById, caseNo, isLast, partnerPortrait, walkerOf } from '../cases';
import { Comic } from '../comic';
import { useStore } from '../store';
import { Corner, Icon } from '../ui';

/**
 * A case with a closing comic is closed in three steps once the gathering is
 * over: the stamp comes down, a short comic shows what really happened, and
 * then the verdict sheet is on the desk. The first two are seen once; after
 * that the sheet opens directly. A last case closed with the right name has a
 * fourth, between the comic and the sheet: the rest of it (its epilogue), also
 * seen once and to be watched again from the sheet.
 */
type Step = 'beat' | 'comic' | 'epilogue' | 'sheet';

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
  // Only ever sent with a correct verdict in a last case.
  const epilogue = result?.epilogue?.panels.length ? result.epilogue : undefined;
  const [step, setStep] = useState<Step>(() =>
    hasComic && !state?.closingSeen ? 'beat' : epilogue && !state?.epilogueSeen ? 'epilogue' : 'sheet',
  );
  /** After the closing comic: the rest of it, the first time, or the sheet. */
  const afterComic = (): Step => (epilogue && !useStore.getState().cases[caseId]?.epilogueSeen ? 'epilogue' : 'sheet');
  // The arc across cases, when one is being tried: the first wrong name in any case gets a line of his own, kept on that
  // case's sheet. Not in a last case: there he is one of the five, not the man seeing the boss out.
  const trial = useDesk();
  const firstWrong = useArc((s) => s.wrongAt) === caseId && result && !result.correct && !isLast(c) ? trial?.arc.firstWrong : undefined;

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

  // A last case named wrongly is not closed: who was named, that they did not do it, and the way back in.
  // Nothing of the solution was sent, so there is nothing more to show.
  if (!result && state?.reopened) {
    const named = state.reopened;
    const guide = c.guide ? walkerOf(caseId) : undefined;
    const lookAgain = () => {
      patchCase(caseId, (s) => ({ ...s, reopened: undefined }));
      replace({ name: 'board', caseId });
    };
    return (
      <main className="desk verdict verdict-open">
        <nav className="topbar">
          <button className="btn btn-quiet" onClick={() => up({ name: 'files' })}><Icon name="back" />Case files</button>
          <Corner />
        </nav>
        <div className="folder">
          <div className="folder-tab typed">{caseNo(caseId)}</div>
          <div className="folder-body">
            <header className="verdict-head">
              <p className="typed">{c.title}</p>
              <h1 className="verdict-stamp">Not yet</h1>
              <p className="verdict-line">{named.name} did not do it. The case stays open.</p>
            </header>
            {guide && named.said && (
              <aside className="verdict-conan" aria-label={`${guide.first} says`}>
                <img src={asset(guide.portrait)} alt="" />
                <p>{named.said}<span>{guide.first}</span></p>
              </aside>
            )}
            <footer className="verdict-foot">
              <button className="btn btn-stamp" onClick={lookAgain}><Icon name="folder" />Look again</button>
            </footer>
          </div>
        </div>
      </main>
    );
  }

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
  // How the case stood when the room emptied: marked out of five on what was shown in front of everyone (grade.ts).
  const grade = gradeOf(c, result, state.summation);
  const confessed = !state.summation || state.summation.outcome === 'broken';
  // Naming the killer closes the case, whatever else was or was not shown.
  const stamp = !result.correct ? 'Wrong suspect' : 'Case closed';
  const line = result.correct
    ? `You named ${result.killer.name}, and you were right.${confessed ? '' : ' They admitted nothing, but the case is closed.'}`
    : `You named ${result.accused.name}. The killer was ${result.killer.name}.`;

  if (step === 'beat') {
    // The stamp and its sound were set off when the accusation was filed; this only holds the moment.
    return (
      <main className="desk verdict verdict-beat" onClick={() => setStep('comic')}>
        <div className="sheet verdict-slip">
          <p className="typed">{caseNo(caseId)}, {c.title}</p>
          <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{stamp}</h1>
          <p className="verdict-line">{line}</p>
        </div>
      </main>
    );
  }

  if (step === 'comic' && finale) {
    return (
      <Comic
        // Its own key, as is the epilogue's: one comic straight after the other must start at its own first page.
        key="closing"
        caseId={caseId}
        panels={finale.panels}
        audio={finale.audio}
        script="closing"
        // A last case has more to tell before the sheet.
        doneLabel={epilogue && !state?.epilogueSeen ? 'The rest of it' : 'See the verdict'}
        onDone={() => {
          patchCase(caseId, (s) => ({ ...s, closingSeen: true }));
          setStep(afterComic());
        }}
      />
    );
  }

  if (step === 'epilogue' && epilogue) {
    return (
      <Comic
        key="epilogue"
        caseId={caseId}
        panels={epilogue.panels}
        script="epilogue"
        doneLabel="See the verdict"
        teller={epilogue.voice === 'partner' ? PARTNER_FIRST : undefined}
        onDone={() => {
          patchCase(caseId, (s) => ({ ...s, epilogueSeen: true }));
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
        <div className="folder-tab typed">{caseNo(caseId)}</div>
        <div className="folder-body">
          <header className="verdict-head">
            <p className="typed">{c.title}</p>
            <h1 className={`verdict-stamp ${result.correct ? 'is-ok' : ''}`}>{stamp}</h1>
            <p className="verdict-line">{line}</p>
          </header>

          {firstWrong && (
            <aside className="verdict-conan" aria-label={`${PARTNER_FIRST} says`}>
              <img src={asset(partnerPortrait())} alt="" />
              <p>{firstWrong}<span>{PARTNER_FIRST}, on the way out</span></p>
            </aside>
          )}

          {grade && (
            <section className="sheet summation" aria-labelledby="h-summation">
              <h2 id="h-summation" className="section-title section-title-ink">Your case in front of the room</h2>
              <p className="summation-grade">
                <span className="summation-stars" role="img" aria-label={`${grade.stars} of ${grade.of} stars`}>{starRow(grade.stars, grade.of)}</span>
                <span className={`stamp ${grade.stars >= 3 ? 'stamp-ok' : ''}`}>{grade.name}</span>
              </p>
              <p className="typed">{grade.line}</p>
              <ul className="summation-points typed">
                {grade.points.map((point) => (
                  <li key={point.label} className={point.made ? 'is-made' : ''}>
                    <span aria-hidden="true">{point.made ? '★' : '☆'}</span> {point.label}
                    <span className="sr-only">{point.made ? ' (earned)' : ' (missed)'}</span>
                    {!point.made && point.missed && <span className="summation-missed">{point.missed}</span>}
                  </li>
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
              {hasComic || epilogue ? (
                <div className="verdict-actions">
                  {confession}
                  {hasComic && <button className="btn btn-ink" onClick={() => setStep('comic')}><Icon name="play" filled />Watch what happened again</button>}
                  {epilogue && <button className="btn btn-ink" onClick={() => setStep('epilogue')}><Icon name="play" filled />The rest of it</button>}
                  {/* A last case closed: his desk is not as it was. */}
                  {epilogue && trial && <button className="btn btn-stamp" onClick={() => go({ name: 'desk' })}>{PARTNER_FIRST}'s desk</button>}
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
