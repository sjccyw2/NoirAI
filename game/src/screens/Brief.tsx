import { useState } from 'react';
import { caseById } from '../cases';
import { useStore } from '../store';
import { Corner, Icon, Report } from '../ui';

/** The briefing: the whole report at once, with a narrator on request, then straight into the case. */
export function Brief({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const up = useStore((s) => s.up);
  const patchCase = useStore((s) => s.patchCase);
  // Read for the first time, the briefing sits between the case files and the case; read again, it belongs to the case file.
  const [first] = useState(() => !useStore.getState().caseState(caseId).briefed);

  const open = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    // The first time this leads on into the case; read again later, it goes back to the case file it was opened from.
    up({ name: 'board', caseId });
  };

  return (
    <main className="desk brief">
      <nav className="topbar">
        {first ? (
          <button className="btn btn-quiet" onClick={() => up({ name: 'files' })}><Icon name="back" />Case files</button>
        ) : (
          <button className="btn btn-quiet" onClick={open}><Icon name="back" />Case file</button>
        )}
        <button className="btn btn-lamp" onClick={open}>{first ? 'Open the case file' : 'Back to the case file'}</button>
        <Corner />
      </nav>
      <Report c={c} />
      <div className="brief-foot">
        <button className="btn btn-lamp btn-large" onClick={open}>{first ? 'Open the case file' : 'Back to the case file'}</button>
      </div>
    </main>
  );
}
