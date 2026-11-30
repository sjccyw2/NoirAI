import { useState } from 'react';
import { PARTNER, asset, caseById } from '../cases';
import { useStore } from '../store';

export function Brief({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const patchCase = useStore((s) => s.patchCase);
  const [reading, setReading] = useState(false);

  const open = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    go({ name: 'board', caseId });
  };

  return (
    <main className="brief" style={{ backgroundImage: `url("${asset(c.crimeScene.image)}")` }}>
      <div className="brief-shade" />
      <button className="btn btn-ghost brief-back" onClick={() => go({ name: 'home' })}>Case files</button>
      <section className="brief-body">
        <p className="case-era">{c.era}</p>
        <h1 className="title-card">{c.title}</h1>
        <dl className="facts">
          <div><dt>Victim</dt><dd>{c.crimeScene.victimName}</dd></div>
          <div><dt>Found</dt><dd>{c.crimeScene.location}</dd></div>
          <div><dt>Time of death</dt><dd>{c.crimeScene.timeOfDeath}</dd></div>
          <div><dt>Cause</dt><dd>{c.crimeScene.causeOfDeath}</dd></div>
        </dl>
        <div className="brief-actions">
          <button className="btn btn-lamp" onClick={() => { patchCase(caseId, (s) => ({ ...s, briefed: true })); go({ name: 'room', caseId, characterId: PARTNER, mode: 'briefing' }); }}>
            Hear the briefing
          </button>
          <button className="btn btn-ghost" onClick={() => setReading((r) => !r)}>{reading ? 'Hide the report' : 'Read the report'}</button>
          <button className="btn btn-ghost" onClick={open}>Go to the case board</button>
        </div>
        {reading && <div className="report">{c.introText.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}</div>}
      </section>
    </main>
  );
}
