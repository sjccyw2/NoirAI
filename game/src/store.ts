// Game state. Everything the player has done lives in the browser's local
// storage; the server keeps nothing.
import './fresh'; // developer mode's "Clear memory": forgets the saved game, before anything reads it
import './legacy'; // carries progress saved under the game's old name over, before anything reads it
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ClosedVerdict, Conflict, GatherState, Statement } from './shared';

/** The three kinds of conversation held in a room. */
export type RoomMode = 'interrogation' | 'partner' | 'confession';

export interface LogLine {
  id: string;
  role: 'user' | 'assistant' | 'evidence';
  text: string;
}

export interface Pin {
  id: string;
  sourceId: string; // suspect id, "partner" or "scene"
  source: string; // display name
  text: string;
}

export interface CaseState {
  briefed: boolean;
  /** Exhibits the detective found at the scene themselves (indices into the case's clues). */
  found?: number[];
  /** Questions put to the partner at the scene, and his answers. */
  sceneLog?: LogLine[];
  /** The same for the further places of a case that has more than one, by the place's number (1 is the second). */
  sceneLogs?: Record<number, LogLine[]>;
  /** The closing comic has been watched. */
  closingSeen?: boolean;
  /** The rest of a last case's ending (its epilogue) has been watched. */
  epilogueSeen?: boolean;
  log: Record<string, LogLine[]>;
  /** suspect id -> one-line statement of the secret they gave up */
  revealed: Record<string, string>;
  pressure: Record<string, number>;
  pins: Pin[];
  /** The statements board in the notes: what each suspect has claimed and what clashes. */
  board?: { /** which lines it was written up from */ basis: string; statements: Statement[]; conflicts: Conflict[] };
  /** The verdict, once the case is closed. A wrong name in a last case does not close it, and is never kept here. */
  result?: ClosedVerdict;
  /**
   * A last case named wrongly: who was named, and the guide's last words at the gathering. The case is open again
   * just as it was before the gathering; this is only what its Verdict screen shows until the detective looks again.
   */
  reopened?: { id: string; name: string; said?: string };
  /** How the gathering went: what the detective established in front of everyone before the case closed. */
  summation?: GatherState & { outcome: 'broken' | 'unproven' | 'wrong' };
}

export type View =
  | { name: 'home' }
  | { name: 'files' }
  /** Conan's desk, between cases: the arc across cases (arc.ts). There only when an arc is being tried. */
  | { name: 'desk' }
  /** The cold open: a short motion comic before the case (cases that have one). */
  | { name: 'open'; caseId: string }
  /** The crime scene, walked with the partner (cases that have one). `at` is the place, counted from 0, in a case with more than one. */
  | { name: 'scene'; caseId: string; at?: number }
  | { name: 'brief'; caseId: string }
  | { name: 'board'; caseId: string }
  | { name: 'room'; caseId: string; characterId: string; mode: RoomMode }
  | { name: 'gathering'; caseId: string }
  | { name: 'verdict'; caseId: string };

// Each screen has its own address (after the #), so the browser's Back and
// Forward buttons, reloads and shared links all work on a static host.
export function pathOf(view: View): string {
  switch (view.name) {
    case 'open':
      return `#/case/${view.caseId}/open`;
    case 'scene':
      return `#/case/${view.caseId}/scene${view.at ? `/${view.at + 1}` : ''}`;
    case 'brief':
      return `#/case/${view.caseId}/brief`;
    case 'board':
      return `#/case/${view.caseId}`;
    case 'room':
      if (view.mode === 'partner') return `#/case/${view.caseId}/partner`;
      if (view.mode === 'confession') return `#/case/${view.caseId}/confession/${view.characterId}`;
      return `#/case/${view.caseId}/room/${view.characterId}`;
    case 'gathering':
      return `#/case/${view.caseId}/gathering`;
    case 'verdict':
      return `#/case/${view.caseId}/verdict`;
    case 'files':
      return '#/files';
    case 'desk':
      return '#/desk';
    default:
      return '#/';
  }
}

export function viewOf(hash: string, isCase: (id: string) => boolean): View {
  const [, kind, caseId, page, characterId] = hash.replace(/^#/, '').split('/');
  if (kind === 'files') return { name: 'files' };
  if (kind === 'desk') return { name: 'desk' };
  if (kind !== 'case' || !caseId || !isCase(caseId)) return { name: 'home' };
  if (!page) return { name: 'board', caseId };
  if (page === 'brief') return { name: 'brief', caseId };
  if (page === 'open') return { name: 'open', caseId };
  if (page === 'scene') {
    // The second place of a case is /scene/2; the first, or anything else, is /scene.
    const at = /^[1-9]\d?$/.test(characterId ?? '') ? Number(characterId) - 1 : 0;
    return at ? { name: 'scene', caseId, at } : { name: 'scene', caseId };
  }
  if (page === 'verdict') return { name: 'verdict', caseId };
  if (page === 'gathering') return { name: 'gathering', caseId };
  if (page === 'partner') return { name: 'room', caseId, characterId: 'partner', mode: 'partner' };
  if (page === 'room' && characterId) return { name: 'room', caseId, characterId, mode: 'interrogation' };
  if (page === 'confession' && characterId) return { name: 'room', caseId, characterId, mode: 'confession' };
  return { name: 'board', caseId };
}

/**
 * The map of the game. Every screen belongs to exactly one other, and its back
 * button goes there:
 *
 *   title
 *   └ case files
 *      └ case file ─ opening, scene walk, briefing, a suspect's room, Conan, the gathering
 *      └ verdict ─ the killer's confession
 *
 * A closed case opens on its verdict, and the verdict and the case file each
 * have a door to the other, so everything in a case can be gone back over.
 */
export function parentOf(view: View): View {
  switch (view.name) {
    case 'home':
    case 'files':
      return { name: 'home' };
    case 'board':
    case 'verdict':
    case 'desk':
      return { name: 'files' };
    case 'room':
      return view.mode === 'confession' ? { name: 'verdict', caseId: view.caseId } : { name: 'board', caseId: view.caseId };
    default:
      return { name: 'board', caseId: view.caseId };
  }
}

/** What the browser's history entry for a screen carries. */
interface Mark {
  depth?: number;
  /** The address of the screen this one was entered from. */
  prev?: string;
}
const mark = (): Mark => (history.state as Mark | null) ?? {};
/** Set while `up` steps back through the browser's history, until the browser reports where it landed. */
let leavingFor: View | null = null;

const emptyCase = (): CaseState => ({ briefed: false, log: {}, revealed: {}, pressure: {}, pins: [] });

let counter = 0;
const uid = () => `${Date.now().toString(36)}${(counter++).toString(36)}`;

/** Something the detective said to their partner while leaving a suspect, carried into the partner's room. */
export interface Handoff {
  text: string;
}

interface Store {
  view: View;
  cases: Record<string, CaseState>;
  /** How the player talks to characters: aloud, or by typing (quiet mode). */
  input: 'voice' | 'text';
  setInput: (input: 'voice' | 'text') => void;
  /** Room tone and effects. */
  sound: boolean;
  setSound: (sound: boolean) => void;
  handoff: Handoff | null;
  setHandoff: (handoff: Handoff | null) => void;
  /** Go into a screen from the one that leads to it (case files to a case, a case file to a room). */
  go: (view: View) => void;
  /** Move on to the next screen in place of this one, so nothing leads back to a scene that is over. */
  replace: (view: View) => void;
  /**
   * Leave a screen for the one it belongs to. Every screen has one such place
   * (see `parentOf`), and its back button always goes there, however the
   * player arrived.
   */
  up: (parent: View) => void;
  /** Called when the browser moves through history. */
  sync: (view: View) => void;
  caseState: (caseId: string) => CaseState;
  patchCase: (caseId: string, patch: (c: CaseState) => CaseState) => void;
  addLine: (caseId: string, characterId: string, role: LogLine['role'], text: string) => void;
  pin: (caseId: string, sourceId: string, source: string, text: string) => void;
  unpin: (caseId: string, pinId: string) => void;
  resetCase: (caseId: string) => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      view: { name: 'home' },
      cases: {},
      input: 'voice',
      setInput: (input) => set({ input }),
      sound: true,
      setSound: (sound) => set({ sound }),
      handoff: null,
      setHandoff: (handoff) => set({ handoff }),
      go: (view) => {
        // Each entry remembers the screen it was entered from, so `up` can tell whether stepping back lands on the parent.
        history.pushState({ depth: (mark().depth ?? 0) + 1, prev: pathOf(get().view) }, '', pathOf(view));
        set({ view });
      },
      replace: (view) => {
        history.replaceState(history.state, '', pathOf(view));
        set({ view });
      },
      up: (parent) => {
        if ((mark().depth ?? 0) > 0 && mark().prev === pathOf(parent)) {
          // The parent is the screen we came in from: step back to it, so the browser's history stays in step.
          leavingFor = parent;
          history.back();
        } else {
          // We came by another road (a link, a reload, a scene that led on to this one): the parent takes this screen's place.
          history.replaceState(history.state, '', pathOf(parent));
          set({ view: parent });
        }
      },
      sync: (view) => {
        const meant = leavingFor;
        leavingFor = null;
        // Stepping back for `up` must land on the parent; if the history held something else there, put the parent in its place.
        if (meant && pathOf(view) !== pathOf(meant)) {
          history.replaceState(history.state, '', pathOf(meant));
          view = meant;
        }
        set({ view });
      },
      caseState: (caseId) => get().cases[caseId] ?? emptyCase(),
      patchCase: (caseId, patch) =>
        set((s) => ({ cases: { ...s.cases, [caseId]: patch(s.cases[caseId] ?? emptyCase()) } })),
      addLine: (caseId, characterId, role, text) =>
        get().patchCase(caseId, (c) => ({
          ...c,
          log: { ...c.log, [characterId]: [...(c.log[characterId] ?? []), { id: uid(), role, text }].slice(-400) },
        })),
      pin: (caseId, sourceId, source, text) =>
        get().patchCase(caseId, (c) =>
          c.pins.some((p) => p.text === text && p.sourceId === sourceId)
            ? c
            : { ...c, pins: [...c.pins, { id: uid(), sourceId, source, text }] },
        ),
      unpin: (caseId, pinId) => get().patchCase(caseId, (c) => ({ ...c, pins: c.pins.filter((p) => p.id !== pinId) })),
      resetCase: (caseId) => set((s) => ({ cases: { ...s.cases, [caseId]: emptyCase() } })),
    }),
    { name: 'five-liars', partialize: (s) => ({ cases: s.cases, input: s.input, sound: s.sound }) },
  ),
);
