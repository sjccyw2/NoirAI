// A motion comic: full-bleed panels with a slow camera move, a few lettered
// words on each, and a narrator. Used for a case's cold open and for the
// closing account of what really happened.
import type { ComicPanel, NarrationScript } from './shared';

export interface ComicProps {
  caseId: string;
  /** `image` is a site-relative path (pass it through asset()), or "lineup" for a panel made of the suspects' portraits. */
  panels: ComicPanel[];
  /** A recorded narration and the second each panel starts at. Without one, the live narrator reads `script`. */
  audio?: { src: string; cues: number[] };
  /** Which script the live narrator reads when there is no recording. */
  script: Exclude<NarrationScript, 'briefing'>;
  /** Label of the button that ends the comic, shown on the last panel: "Walk the scene". */
  doneLabel: string;
  /** The player finished or skipped the comic. */
  onDone: () => void;
}

/** Placeholder until the comic player is built. */
export function Comic({ panels, doneLabel, onDone }: ComicProps) {
  return (
    <main className="desk">
      <ol>{panels.map((p, i) => <li key={i}>{p.caption}</li>)}</ol>
      <button className="btn btn-lamp" onClick={onDone}>{doneLabel}</button>
    </main>
  );
}
