import { caseById } from '../cases';
import { useStore } from '../store';
import { Icon, Report } from '../ui';

/** The briefing: the whole report at once, read aloud by the narrator, then straight into the case. */
export function Brief({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const back = useStore((s) => s.back);
  const patchCase = useStore((s) => s.patchCase);

  const open = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    go({ name: 'board', caseId });
  };

  return (
    <main className="desk brief">
      <nav className="topbar">
        <button className="btn btn-quiet" onClick={() => back({ name: 'files' })}><Icon name="back" />Case files</button>
        <button className="btn btn-lamp" onClick={open}>Open the case file</button>
      </nav>
      <Report c={c} autoPlay />
      <div className="brief-foot">
        <button className="btn btn-lamp btn-large" onClick={open}>Open the case file</button>
      </div>
    </main>
  );
}
