import type { Scenario } from '../types';
import { CASE_001 } from './case_001';
import { CASE_002 } from './case_002';
import { CASE_003 } from './case_003';
import { CASE_004 } from './case_004';
import { CASE_005 } from './case_005';
import { CASE_006 } from './case_006';
import { CASE_007 } from './case_007';
import { CASE_008 } from './case_008';
import { CASE_009 } from './case_009';
import { CASE_010 } from './case_010';
import { CASE_011 } from './case_011';
import { CASE_012 } from './case_012';
import { CASE_013 } from './case_013';
import { CASE_014 } from './case_014';
import { CASE_015 } from './case_015';
import { CASE_016 } from './case_016';
import { CASE_017 } from './case_017';
import { CASE_018 } from './case_018';
import { CASE_019 } from './case_019';
import { CASE_020 } from './case_020';
import { CASE_021 } from './case_021';
import { CASE_022 } from './case_022';
import { CASE_023 } from './case_023';
import { CASE_024 } from './case_024';
import { LAST_1 } from './last_1';
import { LAST_8 } from './last_8';

export const CASES: Scenario[] = [
  CASE_001, CASE_002, CASE_003, CASE_004, CASE_005, CASE_006, CASE_007,
  CASE_008, CASE_009, CASE_010, CASE_011, CASE_012, CASE_013, CASE_014, CASE_015,
  CASE_016,
  CASE_017,
  CASE_018,
  CASE_019,
  CASE_020,
  CASE_021,
  CASE_022,
  CASE_023,
  CASE_024,
];

/**
 * The last cases: one for each arc across cases (arc.ts), handed over in the grey file at the end of it. They are not
 * numbered, they are kept out of CASES (so everything that counts or lists the cases is unchanged), and every one of
 * them has `lastOf` set.
 */
export const LAST_CASES: Scenario[] = [LAST_1, LAST_8];

/** Every case, numbered or last. Looked up afresh each time, so a case added to either list is found. */
export const allCases = (): Scenario[] => [...CASES, ...LAST_CASES];

export function getCase(id: string): Scenario | undefined {
  return CASES.find((c) => c.id === id) ?? LAST_CASES.find((c) => c.id === id);
}
