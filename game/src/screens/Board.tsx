import { useState } from 'react';
import { ApiError, api } from '../api';
import { PARTNER, asset, caseById } from '../cases';
import { useStore } from '../store';

const PRESSURE = ['', 'Uneasy', 'Rattled', 'Broken'];

export function Board({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const state = useStore((s) => s.cases[caseId]) ?? useStore.getState().caseState(caseId);
  const patchCase = useStore((s) => s.patchCase);
  const unpin = useStore((s) => s.unpin);
  const [accusing, setAccusing] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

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

  return (
    <main className="board">
      <header className="board-head">
        <button className="btn btn-ink-ghost" onClick={() => go({ name: 'home' })}>Case files</button>
        <div>
          <p className="case-era">{c.era}</p>
          <h1 className="title-card title-card-ink">{c.title}</h1>
        </div>
        <div className="board-head-actions">
          <button className="btn btn-ink-ghost" onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'partner' })}>Ask your partner</button>
          <button className="btn btn-stamp" onClick={() => setAccusing(true)}>Name the killer</button>
        </div>
      </header>

      <div className="board-grid">
        <section className="scene" aria-label="The scene">
          <figure className="photo">
            <img src={asset(c.crimeScene.image)} alt={`The scene: ${c.crimeScene.location}`} />
          </figure>
          <dl className="facts facts-ink">
            <div><dt>Victim</dt><dd>{c.crimeScene.victimName}</dd></div>
            <div><dt>Found</dt><dd>{c.crimeScene.location}</dd></div>
            <div><dt>Time of death</dt><dd>{c.crimeScene.timeOfDeath}</dd></div>
            <div><dt>Cause</dt><dd>{c.crimeScene.causeOfDeath}</dd></div>
          </dl>
          <button className="link" onClick={() => go({ name: 'room', caseId, characterId: PARTNER, mode: 'briefing' })}>Hear the briefing again</button>
        </section>

        <section aria-labelledby="h-suspects" className="lineup-wrap">
          <h2 id="h-suspects">Suspects</h2>
          <ul className="lineup">
            {c.suspects.map((s) => {
              const lines = state.log[s.id]?.length ?? 0;
              const secret = state.revealed[s.id];
              const pressure = state.pressure[s.id] ?? 0;
              return (
                <li key={s.id}>
                  <button className="mugshot" onClick={() => go({ name: 'room', caseId, characterId: s.id, mode: 'interrogation' })}>
                    <img src={asset(s.portrait)} alt="" loading="lazy" />
                    <span className="placard">
                      <span className="placard-name">{s.name}</span>
                      <span className="placard-role">{s.role}</span>
                    </span>
                    <span className="mugshot-state">
                      {secret ? <span className="tag tag-ok">Secret out</span> : lines ? <span className="tag">{PRESSURE[pressure] || 'Questioned'}</span> : <span className="tag tag-quiet">Not yet questioned</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <h2 id="h-evidence">Found at the scene</h2>
          <ol className="evidence">
            {c.crimeScene.clues.map((clue, i) => <li key={i}>{clue}</li>)}
          </ol>
        </section>

        <aside className="notebook" aria-labelledby="h-notes">
          <h2 id="h-notes">Your notebook</h2>
          {Object.keys(state.revealed).length === 0 && state.pins.length === 0 && (
            <p className="empty">Nothing noted yet. While you question someone, open the transcript and pin any line worth keeping. Pinned lines can be shown to other suspects.</p>
          )}
          {c.suspects.filter((s) => state.revealed[s.id]).map((s) => (
            <div className="note note-secret" key={s.id}>
              <p className="note-source">{s.name} admitted</p>
              <p>{state.revealed[s.id]}</p>
            </div>
          ))}
          {state.pins.map((p) => (
            <div className="note" key={p.id}>
              <p className="note-source">{p.source}</p>
              <p>{p.text}</p>
              <button className="link" onClick={() => unpin(caseId, p.id)}>Remove</button>
            </div>
          ))}
        </aside>
      </div>

      {accusing && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="h-accuse">
          <div className="modal-body">
            <h2 id="h-accuse">Who killed {c.crimeScene.victimName}?</h2>
            <p>You get one accusation. It closes the case, right or wrong.</p>
            <ul className="accuse-list">
              {c.suspects.map((s) => (
                <li key={s.id}>
                  <button className={`accuse-pick ${choice === s.id ? 'is-picked' : ''}`} aria-pressed={choice === s.id} onClick={() => setChoice(s.id)}>
                    <img src={asset(s.portrait)} alt="" />
                    <span>{s.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            {error && <p role="alert" className="gate-error">{error}</p>}
            <div className="modal-actions">
              <button className="btn btn-ink-ghost" onClick={() => { setAccusing(false); setChoice(null); }}>Keep investigating</button>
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
