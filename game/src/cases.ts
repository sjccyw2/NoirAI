import data from './generated/cases.json';
import last from './generated/last.json';
import type { PublicCase, SceneWalk } from './shared';

/** The numbered cases: the list the player sees, counts and works through. */
export const CASES = data as PublicCase[];
/**
 * The last cases (one for each arc across cases, arc.ts), handed over in the grey file at the end of it. They are in
 * no list and no count, and a case's address opens one only when its arc allows (App.tsx).
 */
export const LAST_CASES = last as PublicCase[];
/** Every case, numbered or last. */
const ALL = [...CASES, ...LAST_CASES];
export const caseById = (id: string) => ALL.find((c) => c.id === id);
/** Every place a case has to walk, in order. Most have one. */
export const scenesOf = (c: PublicCase | undefined): SceneWalk[] => c?.scenes ?? (c?.scene ? [c.scene] : []);
/** "01" … for a numbered case. A last case has no number. */
export const caseNumber = (id: string) => {
  const n = CASES.findIndex((c) => c.id === id);
  return n < 0 ? '' : String(n + 1).padStart(2, '0');
};
/** "Case no. 01", or for a last case "No number". */
export const caseNo = (id: string) => (caseNumber(id) ? `Case no. ${caseNumber(id)}` : 'No number');
/** A last case: Conan is one of the five, and is not there to help. */
export const isLast = (c: PublicCase | undefined) => Boolean(c?.lastOf);

/** Resolve a site-relative asset path against wherever the game is hosted. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** The player's partner: the same man in every case, dressed for the occasion. */
export const PARTNER = 'partner';
export const PARTNER_NAME = 'Conan Christie';
export const PARTNER_FIRST = 'Conan';
export const PARTNER_ROLE = 'Detective, your partner';
export const partnerPortrait = (caseId?: string) => (caseId ? `art/partner/${caseId}.webp` : 'art/conan.webp');

/**
 * Who walks the scene with the detective, and keeps the floor at the gathering: Conan, or in a last case its guide.
 * `id` is who speaks (the voice key), `address` what they call the detective.
 */
export interface Walker {
  id: string;
  first: string;
  portrait: string;
  address: string;
}
export function walkerOf(caseId: string): Walker {
  const guide = caseById(caseId)?.guide;
  return guide
    ? { id: 'host', first: guide.first, portrait: guide.portrait, address: guide.address }
    : { id: PARTNER, first: PARTNER_FIRST, portrait: partnerPortrait(caseId), address: 'boss' };
}

/** The words that belong to the surname after them: "Lo Russo", "de Chagny". */
const PARTICLES = new Set(['lo', 'la', 'le', 'li', 'de', 'di', 'da', 'del', 'della', 'dello', 'dei', 'degli', 'van', 'von', 'der', 'den', 'du', 'des', 'el', 'al']);
/** The short name a suspect goes by on a crowded screen: the last word of the name, with the particle before it when there is one. */
export function surname(name: string): string {
  const words = name.split(' ');
  const from = words.length > 2 && PARTICLES.has(words[words.length - 2].toLowerCase()) ? -2 : -1;
  return words.slice(from).join(' ');
}
