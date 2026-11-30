import data from './generated/cases.json';
import type { PublicCase } from './shared';

export const CASES = data as PublicCase[];
export const caseById = (id: string) => CASES.find((c) => c.id === id);

/** Resolve a site-relative asset path against wherever the game is hosted. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const PARTNER = 'partner';
