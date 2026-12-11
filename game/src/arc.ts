// The arc across cases: who Conan is, told at his desk between cases.
//
// TRIAL BUILD. Two candidate arcs can be looked at, 1 and 8, and neither is on for players: the desk, the grey
// file among the case files and his line on the verdict sheet appear only in developer mode (?dev), once an arc has
// been chosen from its panel. In developer mode ?arc=1 or ?arc=8 in the address chooses one too, and ?arc=off
// puts it away again. Without developer mode no arc is on, whatever was chosen before; the choice is kept for the
// next time developer mode is.
//
// What is kept here is what the player has done at the desk, apart from the case files and under a key of its own.
// How far along the arc is comes from the cases closed, never from which (drafts/conan/README.md).
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ARCS, type ArcId, CLOSED_FOR, type Stage, isArc, stageOf, AFTER } from '../../worker/src/arc';
import { CASES, caseById } from './cases';
import { DEV_MODE } from './devmode';
import { type CaseState, type LogLine, useStore } from './store';

export { AFTER, ARCS, FILE, GLASS_FROM, onDesk } from '../../worker/src/arc';
export type { Arc, ArcId, Exhibit, Paper, Stage } from '../../worker/src/arc';

/** What the boss has done at one arc's desk. */
export interface DeskState {
  /** Things picked up, and "sixth" once the card's last line has been read. */
  seen: string[];
  /** How many of his two secrets he has admitted. */
  out: number;
  /** The last stage he gave its own greeting at; -1 before the first visit. */
  greeted: number;
  log: LogLine[];
  /** The card's last line, once read. */
  small?: string;
  /** The line under it, once read: there only after the last case. */
  seventh?: string;
  /** The last case, once he has handed it over. */
  last?: { title: string; era: string; lines: string[] };
}

const emptyDesk = (): DeskState => ({ seen: [], out: 0, greeted: -1, log: [] });

interface ArcStore {
  /** The arc being tried, or none. Outside developer mode it is always none: the trial is not for players. */
  arc: ArcId | null;
  /** The arc chosen in developer mode, kept for the next time developer mode is on. */
  chosen: ArcId | null;
  /** Developer mode: show the arc as it stands at this stage, whatever has been closed. */
  force: Stage | null;
  /** A verdict has been reached in some case, right or wrong. */
  judged: boolean;
  /** Cases closed with the right name. Starting a case over does not take it off this list. */
  closed: string[];
  /** The case in which the boss first named the wrong person. */
  wrongAt: string | null;
  desks: Record<ArcId, DeskState>;
  /**
   * Developer mode: the name that closes each arc's last case, fetched from the Worker when the last stage is shown
   * without the case having been played, so that the desk is served as it is afterwards (see namedInLast).
   */
  proof: Partial<Record<ArcId, string>>;
  /** A thing to pick up on arriving at the desk (the grey file, from the case files). Not kept. */
  reach: string | null;
  choose: (arc: ArcId | null) => void;
  setForce: (stage: Stage | null) => void;
  setReach: (id: string | null) => void;
  setProof: (arc: ArcId, suspectId: string) => void;
  patch: (arc: ArcId, change: (d: DeskState) => DeskState) => void;
  note: (cases: Record<string, CaseState>) => void;
}

let counter = 0;
export const lineId = () => `d${Date.now().toString(36)}${(counter++).toString(36)}`;

export const useArc = create<ArcStore>()(
  persist(
    (set, get) => ({
      arc: null,
      chosen: null,
      force: null,
      judged: false,
      closed: [],
      wrongAt: null,
      desks: { '1': emptyDesk(), '8': emptyDesk() },
      proof: {},
      reach: null,
      choose: (arc) => set({ chosen: arc, arc: DEV_MODE ? arc : null }),
      setForce: (force) => set({ force }),
      setReach: (reach) => set({ reach }),
      setProof: (arc, suspectId) => set((s) => ({ proof: { ...s.proof, [arc]: suspectId } })),
      patch: (arc, change) => set((s) => ({ desks: { ...s.desks, [arc]: change(s.desks[arc] ?? emptyDesk()) } })),
      note: (cases) => {
        const s = get();
        const verdicts = Object.entries(cases).filter(([, c]) => c.result);
        if (!verdicts.length) return;
        const closed = [...s.closed, ...verdicts.filter(([id, c]) => c.result!.correct && !s.closed.includes(id)).map(([id]) => id)];
        const wrongAt = s.wrongAt ?? verdicts.find(([, c]) => !c.result!.correct)?.[0] ?? null;
        if (s.judged && closed.length === s.closed.length && wrongAt === s.wrongAt) return;
        set({ judged: true, closed, wrongAt });
      },
    }),
    {
      name: 'five-liars.arc',
      // What is kept under "arc" is the arc chosen; whether it is on is decided afresh each time the game is opened.
      merge: (kept, now) => {
        const saved = (kept ?? {}) as Partial<ArcStore>;
        const chosen = isArc(saved.arc) ? saved.arc : null;
        return { ...now, ...saved, chosen, arc: DEV_MODE ? chosen : null };
      },
      partialize: (s) => ({ arc: s.chosen, force: s.force, judged: s.judged, closed: s.closed, wrongAt: s.wrongAt, desks: s.desks, proof: s.proof }),
    },
  ),
);

// In developer mode the address chooses the arc too: ?arc=1, ?arc=8, or ?arc=off to put it away.
const asked = DEV_MODE ? new URLSearchParams(location.search).get('arc') : null;
if (isArc(asked)) useArc.getState().choose(asked);
else if (asked !== null) useArc.getState().choose(null);

// The arc moves with the verdicts in the case files.
useArc.getState().note(useStore.getState().cases);
useStore.subscribe((now, before) => now.cases !== before.cases && useArc.getState().note(now.cases));

/** How far along the arc is. */
export const stageNow = (s: Pick<ArcStore, 'arc' | 'force' | 'judged' | 'closed'>): Stage => {
  // The last case closed with the right name is the end of it, whatever stage developer mode was holding.
  const after = s.arc !== null && s.closed.includes(ARCS[s.arc].lastCase);
  return after ? AFTER : (s.force ?? stageOf(s.judged, s.closed.length, false));
};
export const useStage = (): Stage => useArc(stageNow);

/** The arc being tried, with its desk, or null when none is. */
export function useDesk() {
  const arc = useArc((s) => s.arc);
  const desk = useArc((s) => (s.arc ? s.desks[s.arc] : undefined));
  return arc ? { arc: ARCS[arc], desk: desk ?? emptyDesk() } : null;
}

/** A coin's place and year, from a case's own. */
function minted(era: string): string {
  const place = era.split(/[,，]/)[0].trim();
  const year = /AD \d+|\d{4}/.exec(era)?.[0];
  return year && !place.includes(year) ? `${place}, ${year}` : place;
}

/**
 * The coins on the desk: one for each case closed. When developer mode shows a later stage than the cases closed
 * have earned, the heap is made up to what that stage would have, from the first cases not yet closed.
 */
export function coins(s: Pick<ArcStore, 'force' | 'closed'>): string[] {
  const due = s.force === null ? 0 : s.force >= 4 ? CLOSED_FOR[4] : s.force >= 2 ? CLOSED_FOR[s.force as 2 | 3] : s.force;
  const ids = [...s.closed];
  for (const c of CASES) if (ids.length < due && !ids.includes(c.id)) ids.push(c.id);
  return ids.map((id) => CASES.find((c) => c.id === id)).filter((c) => c !== undefined).map((c) => minted(c.era));
}

/**
 * Whether a case may be opened. Every numbered case may. A last case only when its arc is the one being tried and he
 * has handed its file over; until then its address leads to the case files.
 */
export function mayOpen(caseId: string): boolean {
  const c = caseById(caseId);
  if (!c) return false;
  if (!c.lastOf) return true;
  const s = useArc.getState();
  return s.arc === c.lastOf && Boolean(s.desks[c.lastOf]?.last);
}

/** An arc's last case, when it has been written (it is in the game's data). */
export const lastCaseOf = (arcId: ArcId) => caseById(ARCS[arcId].lastCase);

/**
 * Whom the boss named in an arc's last case, if they have named anyone: the Worker asks for it (DeskRequest.proof).
 * When developer mode is showing the last stage and the case has not been played, the name developer mode fetched.
 */
export const namedInLast = (arcId: ArcId): string | undefined => {
  const arc = useArc.getState();
  return useStore.getState().cases[ARCS[arcId].lastCase]?.result?.accused.id ?? (arc.force === AFTER ? arc.proof[arcId] : undefined);
};

/** Whether an arc's last case has been closed with the right name. */
export function lastClosed(arcId: ArcId): boolean {
  return Boolean(useStore.getState().cases[ARCS[arcId].lastCase]?.result?.correct);
}
