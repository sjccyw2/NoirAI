// How a closed case is marked: five stars.
//
// Naming the killer closes the case and is the first star. The rest are for what the detective showed in front of
// the room at the gathering: how it was done, why, and the secrets the others were keeping (a star for half of
// them, another for all). A wrong accusation earns none. The verdict sheet lists each star with what was missed.
import type { AccuseResponse, PublicCase } from './shared';
import type { CaseState } from './store';

export interface Point {
  made: boolean;
  label: string;
  /** For a star not earned: what was missed, in a line. */
  missed?: string;
}

export interface Grade {
  stars: number;
  of: number;
  /** One word for it, stamped on the sheet. */
  name: string;
  line: string;
  points: Point[];
}

const NAMES = ['Collapsed', 'On instinct', 'Thin', 'Solid', 'Sound', 'Airtight'];

/** The marks for a case that has been through the gathering. Null for one closed before there was a gathering to mark. */
export function gradeOf(c: PublicCase, result: AccuseResponse, sum: CaseState['summation']): Grade | null {
  if (!sum) return null;
  const others = c.suspects.filter((s) => s.id !== result.killer.id);
  const kept = others.filter((s) => !sum.cleared.includes(s.id));
  const out = others.length - kept.length;
  const half = Math.ceil(others.length / 2);
  const last = (name: string) => name.split(' ').slice(-1)[0];
  const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? ''));
  const points: Point[] = [
    { made: result.correct, label: 'Named the killer', missed: `It was ${result.killer.name}, not ${result.accused.name}.` },
    { made: sum.how, label: 'Showed how it was done', missed: 'You did not show the room how it was done. It is set out under “What happened”.' },
    { made: sum.why, label: 'Showed why', missed: 'You did not show the room why. It is set out under “What happened”.' },
    { made: out >= half, label: `Brought out ${half} of the others' secrets`, missed: `Only ${out} of the others' secrets came out in front of the room.` },
    { made: kept.length === 0, label: "Brought out every one of the others' secrets", missed: `${list(kept.map((s) => last(s.name)))} left the room with ${kept.length === 1 ? 'a secret' : 'their secrets'} intact.` },
  ];
  // An innocent accused: whatever else was shown, the killer walked out with the rest.
  const stars = result.correct ? points.filter((p) => p.made).length : 0;
  const line = !result.correct
    ? 'You accused an innocent person in front of everyone, and the killer left the room with the rest.'
    : stars === points.length
      ? 'The killer named, the method and the motive shown, every secret in the open, and a confession in front of witnesses.'
      : sum.outcome === 'broken'
        ? `You named ${result.killer.name}, showed how and why, and got a confession in front of witnesses.`
        : 'The right name closes the case. The other stars are for what you showed the room on top of it.';
  return { stars, of: points.length, name: NAMES[stars], line, points };
}

/** Stars as they are printed: filled for those earned. */
export const starRow = (stars: number, of: number) => '★'.repeat(stars) + '☆'.repeat(of - stars);
