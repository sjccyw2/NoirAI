import data from './generated/cases.json';
import type { PublicCase } from './shared';

export const CASES = data as PublicCase[];
export const caseById = (id: string) => CASES.find((c) => c.id === id);
export const caseNumber = (id: string) => String(CASES.findIndex((c) => c.id === id) + 1).padStart(2, '0');

/** Resolve a site-relative asset path against wherever the game is hosted. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** The player's partner: the same man in every case. */
export const PARTNER = 'partner';
export const PARTNER_NAME = 'Lou Kessler';
export const PARTNER_ROLE = 'Detective Sergeant, your partner';
export const PARTNER_PORTRAIT = 'art/kessler.webp';
