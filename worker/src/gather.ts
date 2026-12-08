// The gathering after the accusation: Conan draws the case out of the detective.
//
// Naming the killer is what closes a case. Once the right person stands
// accused, Conan asks for the rest one question at a time: how it was done,
// then why. Each question gets a couple of tries. A point shown at any time
// counts, whichever question was in hand, and a speech that shows a new point
// costs no try. When both are shown the killer confesses; when no question is
// left to ask, the scene ends with the killer admitting nothing, and what was
// and was not shown goes on the verdict sheet.
//
// These rules are shared by the Worker and by the game's mock server, so the
// two cannot drift apart. No imports: the game bundles this file.
import type { GatherState } from './types';

export type Point = 'how' | 'why';
export const POINTS: readonly Point[] = ['how', 'why'];

/** Tries at a question before Conan moves on from it. */
export const TRIES = 2;

/** The question Conan has in hand: the first point neither shown nor given up on. Null before anyone is accused, and when none is left. */
export function asking(state: GatherState): Point | null {
  if (!state.accused) return null;
  return POINTS.find((p) => !state[p] && !(state.passed ?? []).includes(p)) ?? null;
}

/** The state of the scene after a speech made to an accused killer, given the points the scene has shown counting that speech. */
export function answered(before: GatherState, now: { how: boolean; why: boolean }): GatherState {
  const state: GatherState = { ...before, how: before.how || now.how, why: before.why || now.why, passed: [...(before.passed ?? [])], tries: before.tries ?? 0 };
  const inHand = asking(before);
  const progress = (state.how && !before.how) || (state.why && !before.why);
  if (progress) state.tries = 0;
  else if (inHand) {
    state.tries = (state.tries ?? 0) + 1;
    if (state.tries >= TRIES) {
      state.passed = [...(state.passed ?? []), inHand];
      state.tries = 0;
    }
  }
  return state;
}

/** How the scene stands with the killer accused: confessed, over with something left unshown, or going on. */
export function standing(state: GatherState): 'broken' | 'unproven' | 'continue' {
  if (state.how && state.why) return 'broken';
  return asking(state) ? 'continue' : 'unproven';
}
