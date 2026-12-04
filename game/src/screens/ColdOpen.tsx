import { caseById } from '../cases';
import { Comic } from '../comic';
import { useStore } from '../store';

/** The cold open: the comic, then straight to the scene. */
export function ColdOpen({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const patchCase = useStore((s) => s.patchCase);
  if (!c.opening) return null;
  const done = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    go({ name: 'scene', caseId });
  };
  return <Comic caseId={caseId} panels={c.opening.panels} audio={c.opening.audio} script="opening" doneLabel="Walk the scene" onDone={done} />;
}
