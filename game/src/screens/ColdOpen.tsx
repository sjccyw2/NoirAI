import { caseById } from '../cases';
import { Comic } from '../comic';
import { useStore } from '../store';
import { Brief } from './Brief';

/**
 * The cold open: the comic, then straight to the scene. Nothing here waits on
 * anything: the comic is on screen at once and looks after its own narrator,
 * which it hangs up on when this screen is left by any road, the browser's
 * Back included.
 */
export function ColdOpen({ caseId }: { caseId: string }) {
  const c = caseById(caseId)!;
  const go = useStore((s) => s.go);
  const patchCase = useStore((s) => s.patchCase);
  // A case with no cold open is opened by its written briefing.
  if (!c.opening) return <Brief caseId={caseId} />;
  const done = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    go(c.scene ? { name: 'scene', caseId } : { name: 'board', caseId });
  };
  return <Comic caseId={caseId} panels={c.opening.panels} audio={c.opening.audio} script="opening" doneLabel="Walk the scene" onDone={done} />;
}
