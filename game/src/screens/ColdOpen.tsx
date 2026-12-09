import { useState } from 'react';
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
  const replace = useStore((s) => s.replace);
  const up = useStore((s) => s.up);
  const patchCase = useStore((s) => s.patchCase);
  // Watched for the first time it leads on to the scene; watched again from the case file, it goes back there.
  const [first] = useState(() => !useStore.getState().caseState(caseId).briefed);
  // A case with no cold open is opened by its written briefing.
  if (!c.opening) return <Brief caseId={caseId} />;
  const done = () => {
    patchCase(caseId, (s) => ({ ...s, briefed: true }));
    if (first && c.scene) replace({ name: 'scene', caseId });
    else up({ name: 'board', caseId });
  };
  return (
    <Comic
      caseId={caseId}
      panels={c.opening.panels}
      audio={c.opening.audio}
      script="opening"
      teller={c.host ? `${c.host.name}, ${c.host.role}` : undefined}
      doneLabel={first && c.scene ? 'Walk the scene' : first ? 'Open the case file' : 'Back to the case file'}
      onDone={done}
      exit={first ? { label: 'Case files', go: () => up({ name: 'files' }) } : { label: 'Case file', go: () => up({ name: 'board', caseId }) }}
    />
  );
}
