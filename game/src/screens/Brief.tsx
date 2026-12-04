import { caseById } from '../cases';
import { useStore } from '../store';
import { FullScreen, Icon, Report } from '../ui';

/** The briefing: the whole report at once, with a narrator on request, then straight into the case. */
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
        <FullScreen />
      </nav>
      <Report c={c} />
      <div className="brief-foot">
        <button className="btn btn-lamp btn-large" onClick={open}>Open the case file</button>
      </div>
    </main>
  );
}
