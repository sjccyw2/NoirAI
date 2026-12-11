// What a screen holds outside the store, for developer mode's playtester to read (autoplay.ts). The game itself
// never reads this: a screen writes its readers here while it is up and takes them away when it goes.
import type { GatherLine, GatherState } from './shared';

export interface GatheringWatch {
  /** Everything said in the room so far, the detective included. */
  transcript: () => GatherLine[];
  scene: () => GatherState;
  /** undefined: no accusation in hand. null: asked who. Otherwise who, awaiting a yes. */
  naming: () => string | null | undefined;
  over: () => boolean;
  /** Something said is still being heard, answered or played out. */
  working: () => boolean;
}

export const watch: { gathering?: GatheringWatch } = {};
