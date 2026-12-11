import { inFigures } from '../clock';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { PARTNER, PARTNER_FIRST, asset, caseById, caseNo, isLast, partnerPortrait, scenesOf } from '../cases';
import type { Turn } from '../shared';
import { useStore } from '../store';
import { Coach, useTouring } from '../tour';
import { Corner, Icon, Key, Report, Spotlight, Zoomable } from '../ui';

const PRESSURE = ['Questioned', 'Uneasy', 'Rattled', 'Broken'];

/** The case file, open on the desk. */
/** How many words of an exhibit the file shows before it folds the rest away. */
const FOLD_OVER = 60;

/** Where a long exhibit folds: after its first line if that is short, else after its first sentence. */
function foldAt(text: string): number {
  const words = (t: string) => t.trim().split(/\s+/).length;
  if (words(text) <= FOLD_OVER) return -1;
  const line = text.indexOf('\n');
  const sentence = /[.!?:。！？：]["”’')]?(?=\s|$)/.exec(text);
  const cut = line > 0 && words(text.slice(0, line)) <= 40 ? line : sentence ? sentence.index + sentence[0].length : -1;
  return cut > 0 && text.slice(cut).trim() ? cut : -1;
}

/** An exhibit's text. A long one (a log, a set of statements) shows its first line and opens on a tap. */
function ExhibitText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const cut = foldAt(text);
  if (cut < 0) return <span className="typed">{text}</span>;
  return (
    <>
      <span className="typed">{open ? text : text.slice(0, cut).trimEnd()}</span>
      <button className="link exhibit-fold" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Fold it away' : 'Read it all'}
      </button>
    </>
  );
}

export function Board({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const replace = useStore((s) => s.replace);
  const up = useStore((s) => s.up);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const patchCase = useStore((s) => s.patchCase);
  const unpin = useStore((s) => s.unpin);
  const [reading, setReading] = useState(false);
  const [gathering, setGathering] = useState(false);
  // The first time at the first case file, Conan says what is on the desk.
  const touring = useTouring('file', caseId);

  // Arriving here by a link or reload counts as having opened the file.
  useEffect(() => {
    if (!state.briefed) patchCase(caseId, (s) => ({ ...s, briefed: true }));
  }, [caseId, patchCase, state.briefed]);

  useEffect(() => {
    if (!reading && !gathering) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setReading(false), setGathering(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reading, gathering]);

  // The statements board is written up from the interviews whenever they have moved on since it was last done.
  const basis = c.suspects.map((s) => (state.log[s.id] ?? []).filter((l) => l.role === 'assistant').length).join('.');
  const questioned = /[1-9]/.test(basis);
  const [writing, setWriting] = useState(false);
  const [writeError, setWriteError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!questioned || state.board?.basis === basis) return;
    let current = true;
    setWriting(true);
    setWriteError(false);
    const conversations = Object.fromEntries(
      c.suspects
        .filter((s) => (state.log[s.id]?.length ?? 0) > 0)
        .map((s) => [s.id, state.log[s.id].slice(-40).map((l): Turn => ({ role: l.role === 'assistant' ? 'assistant' : 'user', text: l.role === 'evidence' ? `(shows evidence) ${l.text}` : l.text }))]),
    );
    api
      .statements(caseId, conversations)
      .then((res) => current && patchCase(caseId, (s) => ({ ...s, board: { basis, ...res } })))
      .catch(() => current && setWriteError(true))
      .finally(() => current && setWriting(false));
    return () => {
      current = false;
    };
  }, [basis, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  const statements = [...(state.board?.statements ?? [])].sort((a, b) => (a.minute ?? 1e9) - (b.minute ?? 1e9));
  const conflicts = state.board?.conflicts ?? [];
  const marks = (id: string) => conflicts.flatMap((cf, i) => (cf.a === id || cf.b === id ? [i + 1] : []));
  const nameOf = (id: string) => c.suspects.find((s) => s.id === id)?.name ?? '';
  const kept = c.suspects.filter((s) => state.revealed[s.id]).length + state.pins.length;
  const found = new Set(state.found ?? []);
  // The places there are to walk: one for most cases.
  const places = scenesOf(c);
  const toPlace = (i: number) => go(i ? { name: 'scene', caseId, at: i } : { name: 'scene', caseId });
  /** "The ballroom" in a sentence: "the ballroom". */
  const lower = (name?: string) => (name ? name[0].toLowerCase() + name.slice(1) : 'the scene');
  // A closed case keeps its file: the gathering is over, and its place is taken by the way to the verdict.
  const closed = Boolean(state.result);
  // The verdict sits beside the case file, not under it: it opens in the file's place, so its way back is still the case files.
  const toVerdict = () => replace({ name: 'verdict', caseId });
  // In a last case Conan is one of the five: there is nobody to ask for help.
  const partner = !isLast(c);
  /** Who asks for how and why once the killer is named: Conan, the guide of a last case, or nobody in particular. */
  const asker = partner ? `${PARTNER_FIRST} will ask you for each` : c.guide ? `${c.guide.first} will ask you for each` : 'you will be asked for each';

  return (
    <main className="desk board">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => up({ name: 'files' })}><Icon name="back" />Case files</button>
        <div className="topbar-actions">
          <button className="btn btn-quiet" onClick={() => setReading(true)}><Icon name="file" />Case briefing</button>
          {partner && (
            <button className="btn btn-partner" data-tour="conan" onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' })}>
              <img src={asset(partnerPortrait(caseId))} alt="" />
              Ask {PARTNER_FIRST}
            </button>
          )}
          {closed ? (
            <button className="btn btn-stamp" onClick={toVerdict}>See the verdict</button>
          ) : (
            <button className="btn btn-stamp" data-tour="gather" onClick={() => setGathering(true)}>Gather the suspects</button>
          )}
        </div>
        <Corner />
      </nav>

      <div className="folder">
        <div className="folder-tab typed">{caseNo(caseId)}</div>
        <div className="folder-body">
          <header className="folder-head">
            <div>
              <h1 className="folder-title">{c.title}</h1>
              <p className="typed">{c.era}</p>
            </div>
            <p className="stamp stamp-ink">{closed ? 'Closed' : 'Homicide'}</p>
          </header>

          {/* Everything already seen can be gone back over, as often as the player likes. */}
          <nav className="revisit" aria-label="Go back over">
            <span className="typed-label">Go back over</span>
            {c.opening && (
              <button className="revisit-item" onClick={() => go({ name: 'open', caseId })}><Icon name="play" filled />The opening</button>
            )}
            {places.map((place, i) => (
              <button key={i} className="revisit-item" onClick={() => toPlace(i)}><Icon name="zoom" />{places.length > 1 ? (place.name ?? `Place ${i + 1}`) : 'The scene'}</button>
            ))}
            <button className="revisit-item" onClick={() => setReading(true)}><Icon name="file" />The briefing</button>
            {closed && (
              <button className="revisit-item" onClick={toVerdict}><Icon name="accuse" />The verdict</button>
            )}
          </nav>

          <div className="folder-grid">
            <section className="scene" aria-label="The scene">
              <figure className="print scene-photo">
                <img className="prop prop-clip" src={asset('art/paperclip.webp')} alt="" />
                {c.scene ? (
                  <button className="scene-walk" onClick={() => toPlace(0)} aria-label={places.length > 1 ? `Walk ${lower(places[0].name)}` : 'Walk the scene'}>
                    <img src={asset(places[0].still ?? c.crimeScene.image)} alt="" />
                    <span className="scene-walk-cta typed">{places.length > 1 ? `Walk ${lower(places[0].name)}` : 'Walk the scene'}</span>
                  </button>
                ) : (
                  <Zoomable src={asset(c.crimeScene.image)} alt={`The scene: ${c.crimeScene.location}`}>
                    <img src={asset(c.crimeScene.image)} alt="" />
                  </Zoomable>
                )}
                <figcaption className="typed">{places.length > 1 ? `${places[0].name}, as found` : 'Scene as found'}</figcaption>
              </figure>
              {/* A case with more than one place to walk has a photograph of each. */}
              {places.slice(1).map((place, i) => (
                <figure key={i} className="print scene-photo scene-photo-more">
                  <button className="scene-walk" onClick={() => toPlace(i + 1)} aria-label={`Walk ${lower(place.name)}`}>
                    <img src={asset(place.still ?? c.crimeScene.image)} alt="" />
                    <span className="scene-walk-cta typed">Walk {lower(place.name)}</span>
                  </button>
                  <figcaption className="typed">{place.name}, as found</figcaption>
                </figure>
              ))}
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
                <ul className="lineup" data-tour="suspects">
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
                {c.scene && (
                  <p className="typed exhibits-note">
                    {found.size === c.crimeScene.clues.length
                      ? 'You found every one of these at the scene yourself.'
                      : `You found ${found.size} of these ${c.crimeScene.clues.length} at the scene yourself. The rest were logged for you.`}{' '}
                    {places.length > 1 ? (
                      places.map((place, i) => (
                        <button key={i} className="link exhibits-place" onClick={() => toPlace(i)}>Walk {lower(place.name)}</button>
                      ))
                    ) : (
                      <button className="link" onClick={() => toPlace(0)}>Walk the scene{found.size ? ' again' : ''}</button>
                    )}
                  </p>
                )}
                <ol className="exhibits" data-tour="exhibits">
                  {c.crimeScene.clues.map((clue, i) => (
                    <li key={i} className={`tag-card ${c.scene && found.has(i) ? 'is-found' : ''}`}>
                      <span className="typed-label">Exhibit {i + 1}{c.scene && found.has(i) ? ' · found by you' : ''}</span>
                      <ExhibitText text={clue} />
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="pad" aria-labelledby="h-notes" data-tour="notes">
              <h2 id="h-notes" className="pad-title">Notes</h2>

              <section aria-labelledby="h-statements">
                <h3 id="h-statements" className="pad-heading">Who says they were where</h3>
                {statements.length === 0 && !writing && (
                  <p className="pad-line pad-empty">
                    {questioned ? 'Nobody has said where they were yet.' : 'Nothing yet. Once you have questioned someone, what they claim is written up here, and anything that does not add up is marked.'}
                  </p>
                )}
                <ol className="pad-statements">
                  {statements.map((st) => (
                    <li key={st.id} className={marks(st.id).length ? 'is-marked' : ''}>
                      <details>
                        <summary>
                          <span className="pad-when">{inFigures(st.when, st.minute)}</span>
                          <span className="pad-who">{nameOf(st.suspectId)}</span>
                          <span className="pad-claim">
                            {st.claim}
                            {marks(st.id).map((n) => <span className="pad-mark" key={n} aria-label={`See conflict ${n}`}>{n}</span>)}
                          </span>
                        </summary>
                        {st.quote && <p className="pad-quote">"{st.quote}"</p>}
                      </details>
                    </li>
                  ))}
                </ol>
                {writing && <p className="pad-line pad-empty" role="status">Writing up the statements…</p>}
                {writeError && !writing && (
                  <p className="pad-line pad-empty">The statements could not be written up. <button className="link" onClick={() => setAttempt(attempt + 1)}>Try again</button></p>
                )}
                {conflicts.length > 0 && (
                  <>
                    <h3 className="pad-heading pad-heading-red">Does not add up</h3>
                    <ol className="pad-conflicts">
                      {conflicts.map((cf, i) => (
                        <li key={i}>
                          <span className="pad-mark" aria-hidden="true">{i + 1}</span>
                          {cf.note}
                          {cf.exhibit ? ` (Exhibit ${cf.exhibit})` : ''}
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </section>

              <section aria-labelledby="h-kept">
                <h3 id="h-kept" className="pad-heading">Kept{kept ? ` (${kept})` : ''}</h3>
                {kept === 0 && (
                  <p className="pad-line pad-empty">While questioning someone, open the transcript and pin any line worth keeping. Pinned lines can be shown to other suspects.</p>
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
              </section>
            </aside>
          </div>
        </div>
      </div>

      {/* On a phone the three actions live in a dock at the bottom, within reach of a thumb. */}
      <div className="dock dock-fixed" role="group" aria-label="Case actions">
        <Key icon="file" label="Briefing" title="Case briefing" onClick={() => setReading(true)} />
        {partner && (
          <Key tour="conan" label={PARTNER_FIRST} title={`Ask ${PARTNER_FIRST}`} onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' })}>
            <img src={asset(partnerPortrait(caseId))} alt="" />
          </Key>
        )}
        {closed ? (
          <Key icon="accuse" label="Verdict" title="See the verdict" tone="oxblood" onClick={toVerdict} />
        ) : (
          <Key tour="gather" label="Gather" title="Gather the suspects" tone="spot" onClick={() => setGathering(true)}><Spotlight /></Key>
        )}
      </div>

      {reading && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Case briefing" onClick={(e) => e.target === e.currentTarget && setReading(false)}>
          <div className="overlay-scroll">
            <button className="btn btn-quiet overlay-close" onClick={() => setReading(false)}><Icon name="close" />Close</button>
            {c.opening && <button className="btn btn-quiet overlay-close" onClick={() => go({ name: 'open', caseId })}><Icon name="play" filled />Watch the opening again</button>}
            <Report c={c} />
          </div>
        </div>
      )}

      {gathering && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="h-gather" onClick={(e) => e.target === e.currentTarget && setGathering(false)}>
          <div className="sheet warrant">
            <p className="typed-label">Summons</p>
            <h2 id="h-gather" className="report-title">Gather the suspects</h2>
            <p className="typed">
              All {c.suspects.length} are brought into one room and the door is shut. Name the one who killed {c.crimeScene.victimName}, to their face: the right name closes the case. The case is then marked out of five stars:
            </p>
            <ol className="summons typed">
              <li>the killer named,</li>
              <li>how it was done, and why: {asker},</li>
              <li>and what the others were hiding, said to their faces before you accuse.</li>
            </ol>
            <p className="typed">You can send them away and keep investigating at any time, until you accuse someone. An accusation closes the case, right or wrong.</p>
            <div className="warrant-actions">
              <button className="btn btn-ink" onClick={() => setGathering(false)}>Keep investigating</button>
              <button className="btn btn-stamp" onClick={() => go({ name: 'gathering', caseId })}>Bring them in</button>
            </div>
          </div>
        </div>
      )}

      {touring && <Coach stop="file" />}
    </main>
  );
}
