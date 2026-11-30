// Game state. Everything the player has done lives in the browser's local
// storage; the server keeps nothing.
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AccuseResponse, SessionMode } from './shared';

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
  log: Record<string, LogLine[]>;
  /** suspect id -> one-line statement of the secret they gave up */
  revealed: Record<string, string>;
  pressure: Record<string, number>;
  pins: Pin[];
  result?: AccuseResponse;
}

export type View =
  | { name: 'home' }
  | { name: 'brief'; caseId: string }
  | { name: 'board'; caseId: string }
  | { name: 'room'; caseId: string; characterId: string; mode: SessionMode }
  | { name: 'verdict'; caseId: string };

const emptyCase = (): CaseState => ({ briefed: false, log: {}, revealed: {}, pressure: {}, pins: [] });

let counter = 0;
const uid = () => `${Date.now().toString(36)}${(counter++).toString(36)}`;

interface Store {
  view: View;
  cases: Record<string, CaseState>;
  go: (view: View) => void;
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
      go: (view) => set({ view }),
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
    { name: 'noir-ai-v2', partialize: (s) => ({ cases: s.cases }) },
  ),
);
