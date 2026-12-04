import { useEffect, useState } from 'react';
import { ApiError, api } from '../api';
import { PARTNER, PARTNER_FIRST, asset, caseById, caseNumber, partnerPortrait } from '../cases';
import { useStore } from '../store';
import { FullScreen, Icon, Key, Report, Zoomable } from '../ui';

const PRESSURE = ['Questioned', 'Uneasy', 'Rattled', 'Broken'];

/** The case file, open on the desk. */
export function Board({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const patchCase = useStore((s) => s.patchCase);
  const unpin = useStore((s) => s.unpin);
  const [reading, setReading] = useState(false);
  const [accusing, setAccusing] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Arriving here by a link or reload counts as having opened the file.
  useEffect(() => {
    if (!state.briefed) patchCase(caseId, (s) => ({ ...s, briefed: true }));
  }, [caseId, patchCase, state.briefed]);

  useEffect(() => {
    if (!reading && !accusing) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setReading(false), setAccusing(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reading, accusing]);

  async function accuse() {
    if (!choice) return;
    setBusy(true);
    setError('');
    try {
      const result = await api.accuse(caseId, choice);
      patchCase(caseId, (s) => ({ ...s, result }));
      go({ name: 'verdict', caseId });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'The accusation could not be filed. Try again.');
      setBusy(false);
    }
  }

  const notes = c.suspects.filter((s) => state.revealed[s.id]).length + state.pins.length;

  return (
    <main className="desk board">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'files' })}><Icon name="back" />Case files</button>
        <div className="topbar-actions">
          <button className="btn btn-quiet" onClick={() => setReading(true)}><Icon name="file" />Case briefing</button>
          <button className="btn btn-partner" onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' })}>
            <img src={asset(partnerPortrait(caseId))} alt="" />
            Ask {PARTNER_FIRST}
          </button>
          <button className="btn btn-stamp" onClick={() => setAccusing(true)}>Name the killer</button>
        </div>
        <FullScreen />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">Case no. {caseNumber(caseId)}</div>
        <div className="folder-body">
          <header className="folder-head">
            <div>
              <h1 className="folder-title">{c.title}</h1>
              <p className="typed">{c.era}</p>
            </div>
            <p className="stamp stamp-ink">Homicide</p>
          </header>

          <div className="folder-grid">
            <section className="scene" aria-label="The scene">
              <figure className="print scene-photo">
                <img className="prop prop-clip" src={asset('art/paperclip.webp')} alt="" />
                <Zoomable src={asset(c.crimeScene.image)} alt={`The scene: ${c.crimeScene.location}`}>
                  <img src={asset(c.crimeScene.image)} alt="" />
                </Zoomable>
                <figcaption className="typed">Scene as found</figcaption>
              </figure>
              <div className="sheet scene-form">
                <dl className="form form-stacked">
                  <div><dt>Victim</dt><dd>{c.crimeScene.victimName}</dd></div>
                  <div><dt>Time of death</dt><dd>{c.crimeScene.timeOfDeath}</dd></div>
                  <div><dt>Found at</dt><dd>{c.crimeScene.location}</dd></div>
                  <div><dt>Cause</dt><dd>{c.crimeScene.causeOfDeath}</dd></div>
                </dl>
              </div>
            </section>

            <div className="folder-main">
              <section aria-labelledby="h-suspects">
                <h2 id="h-suspects" className="section-title section-title-ink">Persons of interest</h2>
                <ul className="lineup">
                  {c.suspects.map((s, i) => {
                    const lines = state.log[s.id]?.length ?? 0;
                    const secret = state.revealed[s.id];
                    const pressure = state.pressure[s.id] ?? 0;
                    return (
                      <li key={s.id} style={{ '--tilt': `${[-1.4, 0.8, -0.5, 1.2, -0.9][i % 5]}deg` } as React.CSSProperties}>
                        <button className="mugshot print" onClick={() => go({ name: 'room', caseId, characterId: s.id, mode: 'interrogation' })}>
                          <img src={asset(s.portrait)} alt="" loading="lazy" />
                          <span className="placard">
                            <span className="placard-name">{s.name}</span>
                            <span className="typed placard-role">{s.role}</span>
                          </span>
                          {secret ? <span className="stamp stamp-ok mugshot-stamp">Secret out</span> : lines ? <span className="stamp stamp-ink mugshot-stamp">{PRESSURE[pressure]}</span> : null}
                          <span className="mugshot-cta typed">{lines ? 'Question again' : 'Question'}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section aria-labelledby="h-evidence">
                <h2 id="h-evidence" className="section-title section-title-ink">Exhibits</h2>
                <ol className="exhibits">
                  {c.crimeScene.clues.map((clue, i) => (
                    <li key={i} className="tag-card">
                      <span className="typed-label">Exhibit {i + 1}</span>
                      <span className="typed">{clue}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="pad" aria-labelledby="h-notes">
              <h2 id="h-notes" className="pad-title">Notes{notes ? ` (${notes})` : ''}</h2>
              {notes === 0 && (
                <p className="pad-line pad-empty">Nothing yet. While questioning someone, open the transcript and pin any line worth keeping. Pinned lines can be shown to other suspects.</p>
              )}
              {c.suspects.filter((s) => state.revealed[s.id]).map((s) => (
                <div className="pad-note pad-secret" key={s.id}>
                  <p className="pad-source">{s.name} admitted:</p>
                  <p className="pad-line">{state.revealed[s.id]}</p>
                </div>
              ))}
              {state.pins.map((p) => (
                <div className="pad-note" key={p.id}>
                  <p className="pad-source">{p.source}:</p>
                  <p className="pad-line">"{p.text}"</p>
                  <button className="link" onClick={() => unpin(caseId, p.id)}>Cross out</button>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </div>

      {/* On a phone the three actions live in a dock at the bottom, within reach of a thumb. */}
      <div className="dock dock-fixed" role="group" aria-label="Case actions">
        <Key icon="file" label="Briefing" title="Case briefing" onClick={() => setReading(true)} />
        <Key label={PARTNER_FIRST} title={`Ask ${PARTNER_FIRST}`} onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' })}>
          <img src={asset(partnerPortrait(caseId))} alt="" />
        </Key>
        <Key icon="accuse" label="Accuse" title="Name the killer" tone="oxblood" onClick={() => setAccusing(true)} />
      </div>

      {reading && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Case briefing" onClick={(e) => e.target === e.currentTarget && setReading(false)}>
          <div className="overlay-scroll">
            <button className="btn btn-quiet overlay-close" onClick={() => setReading(false)}><Icon name="close" />Close</button>
            <Report c={c} />
          </div>
        </div>
      )}

      {accusing && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="h-accuse" onClick={(e) => e.target === e.currentTarget && setAccusing(false)}>
          <div className="sheet warrant">
            <p className="typed-label">Warrant of arrest</p>
            <h2 id="h-accuse" className="report-title">Who killed {c.crimeScene.victimName}?</h2>
            <p className="typed">You get one accusation. It closes the case, right or wrong.</p>
            <ul className="accuse-list">
              {c.suspects.map((s) => (
                <li key={s.id}>
                  <button className={`accuse-pick print ${choice === s.id ? 'is-picked' : ''}`} aria-pressed={choice === s.id} onClick={() => setChoice(s.id)}>
                    <img src={asset(s.portrait)} alt="" />
                    <span>{s.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            {error && <p role="alert" className="form-error">{error}</p>}
            <div className="warrant-actions">
              <button className="btn btn-ink" onClick={() => { setAccusing(false); setChoice(null); }}>Keep investigating</button>
              <button className="btn btn-stamp" disabled={!choice || busy} onClick={accuse}>
                {choice ? `Accuse ${c.suspects.find((s) => s.id === choice)!.name}` : 'Choose a suspect'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
