import data from './generated/cases.json';
import type { PublicCase, SceneWalk } from './shared';

export const CASES = data as PublicCase[];
export const caseById = (id: string) => CASES.find((c) => c.id === id);
/** Every place a case has to walk, in order. Most have one. */
export const scenesOf = (c: PublicCase | undefined): SceneWalk[] => c?.scenes ?? (c?.scene ? [c.scene] : []);
export const caseNumber = (id: string) => String(CASES.findIndex((c) => c.id === id) + 1).padStart(2, '0');

/** Resolve a site-relative asset path against wherever the game is hosted. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** The player's partner: the same man in every case, dressed for the occasion. */
export const PARTNER = 'partner';
export const PARTNER_NAME = 'Conan Christie';
export const PARTNER_FIRST = 'Conan';
export const PARTNER_ROLE = 'Detective, your partner';
export const partnerPortrait = (caseId?: string) => (caseId ? `art/partner/${caseId}.webp` : 'art/conan.webp');
