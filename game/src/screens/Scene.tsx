import { caseById } from '../cases';
import { useStore } from '../store';

/** Placeholder until the scene walk is built. */
export function Scene({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  return (
    <main className="desk">
      <p className="typed">{c.scene?.greeting}</p>
      <button className="btn btn-lamp" onClick={() => go({ name: 'board', caseId })}>Open the case file</button>
    </main>
  );
}
