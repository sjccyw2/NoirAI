// The times in the notes, in figures.
//
// A note says when a suspect claims to have been somewhere, in the words the note-taker chose: "at eleven o'clock",
// "from half past ten". On a pad of handwriting a clock time in figures is found at a glance and one in words is
// not, so here the words become figures: "at 11:00 PM", "from 10:30 PM". Whatever is not a clock time ("all
// evening", "after dinner") is left as it was written.

const HOURS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const PARTS: Record<string, number> = { five: 5, ten: 10, quarter: 15, fifteen: 15, twenty: 20, 'twenty-five': 25, 'twenty five': 25, half: 30, thirty: 30 };
const AFTER: Record<string, number> = { five: 5, 'oh five': 5, ten: 10, fifteen: 15, twenty: 20, 'twenty-five': 25, 'twenty five': 25, thirty: 30, 'thirty-five': 35, 'thirty five': 35, forty: 40, 'forty-five': 45, 'forty five': 45, fifty: 50, 'fifty-five': 55, 'fifty five': 55 };

const hour = Object.keys(HOURS).join('|');
const part = Object.keys(PARTS).join('|');
const after = Object.keys(AFTER).sort((a, b) => b.length - a.length).join('|');

/** A time found in the words: what it stood in for, its hour (1 to 12) and minute, and morning or evening where the words said. */
interface Found {
  hour: number;
  minute: number;
  half?: 'AM' | 'PM';
}

const MARK = '\u0001';

/**
 * `when` with its clock times in figures. `minute` is how many minutes after midnight the claim starts, where the
 * note-taker worked it out: it settles morning or evening for a time whose words did not say.
 */
export function inFigures(when: string, minute: number | null): string {
  const found: Found[] = [];
  const keep = (h: number, m: number, half?: string): string => {
    const total = (((h % 12) * 60 + m) % 720 + 720) % 720; // minutes into the half day
    found.push({ hour: Math.floor(total / 60) || 12, minute: total % 60, half: half ? (half.toLowerCase().startsWith('a') ? 'AM' : 'PM') : undefined });
    return `${MARK}${found.length - 1}${MARK}`;
  };
  const twelve = (word: string): Found => ({ hour: 12, minute: 0, half: /noon|midday/i.test(word) ? 'PM' : 'AM' });
  const half = '(?:\\s*([ap])\\.?\\s?m\\b\\.?)?';

  let text = when
    // "from ten to eleven", "between ten and eleven": two hours, not ten minutes to eleven
    .replace(new RegExp(`\\b(from|between)\\s+(${hour})\\s+(to|and|until|till)\\s+(${hour})\\b(?!\\s+o['’]clock)${half}`, 'gi'), (_all, lead: string, a: string, join: string, b: string, ap?: string) => `${lead} ${keep(HOURS[a.toLowerCase()], 0, ap)} ${join} ${keep(HOURS[b.toLowerCase()], 0, ap)}`)
    // "between five past and a quarter past eleven": the hour is said once for both
    .replace(new RegExp(`\\b(?:a\\s+)?(${part})\\s+(past|after)\\s+(and|to|or)\\s+(?:a\\s+)?(${part})\\s+(?:past|after)\\s+(${hour})\\b${half}`, 'gi'), (_all, p1: string, _side: string, join: string, p2: string, h: string, ap?: string) => {
      const at = HOURS[h.toLowerCase()];
      return `${keep(at, PARTS[p1.toLowerCase().replace(/\s+/g, ' ')], ap)} ${join} ${keep(at, PARTS[p2.toLowerCase().replace(/\s+/g, ' ')], ap)}`;
    })
    // "half past ten", "a quarter to midnight", "five past eleven"
    .replace(new RegExp(`\\b(?:a\\s+)?(${part})\\s+(past|after|to|before|of)\\s+(${hour}|midnight|noon|midday)\\b(?:\\s+o['’]clock)?${half}`, 'gi'), (_all, p: string, side: string, h: string, ap?: string) => {
      const by = PARTS[p.toLowerCase().replace(/\s+/g, ' ')];
      const base = HOURS[h.toLowerCase()] ?? 12;
      const sign = /past|after/i.test(side) ? 1 : -1;
      const fixed = HOURS[h.toLowerCase()] ? ap : twelve(h).half;
      if (fixed && sign < 0 && base === 12) return keep(11, 60 - by, fixed === 'AM' || fixed.toLowerCase() === 'a' ? 'PM' : 'AM'); // a quarter to midnight is 11:45 PM
      return keep(base, sign * by, fixed);
    })
    // "eleven thirty", "ten fifteen"
    .replace(new RegExp(`\\b(${hour})[\\s-]+(${after})\\b${half}`, 'gi'), (_all, h: string, m: string, ap?: string) => keep(HOURS[h.toLowerCase()], AFTER[m.toLowerCase().replace(/\s+/g, ' ')], ap))
    // "eleven o'clock"
    .replace(new RegExp(`\\b(${hour})\\s+o['’]clock\\b${half}`, 'gi'), (_all, h: string, ap?: string) => keep(HOURS[h.toLowerCase()], 0, ap))
    // "midnight", "noon"
    .replace(/\b(midnight|noon|midday)\b/gi, (word) => {
      const t = twelve(word);
      return keep(t.hour, t.minute, t.half);
    })
    // "11:20 PM", "11.20", "11 PM", "11pm"
    .replace(/\b(1[0-2]|0?[1-9])[:.]([0-5]\d)\b(?:\s*([ap])\.?\s?m\b\.?)?/gi, (_all, h: string, m: string, ap?: string) => keep(Number(h), Number(m), ap))
    .replace(/\b(1[0-2]|0?[1-9])\s*([ap])\.?\s?m\b\.?/gi, (_all, h: string, ap: string) => keep(Number(h), 0, ap))
    // "at ten", "from ten to eleven": an hour by itself, where it can only be a time
    .replace(new RegExp(`\\b(at|from|until|till|to|by|before|after|around|about|since|past|and|or)\\s+(${hour})\\b(?!\\s+(?:minutes?|hours?|seconds?|times?|people|men|women|of|more|days?|years?|guests?|miles?|yards?|or\\s+so))${half}`, 'gi'), (_all, lead: string, h: string, ap?: string) => `${lead} ${keep(HOURS[h.toLowerCase()], 0, ap)}`);
  // "at 11": a number by itself, where it can only be an hour
  text = text.replace(/\b(at|from|until|till|to|by|before|after|around|about|since|and|or)\s+(1[0-2]|[1-9])\b(?![:.]\d|\s*(?:minutes?|hours?|seconds?|times?|people|men|women|of|more|days?|years?|guests?|miles?|yards?|or\s+so))/gi, (_all, lead: string, h: string) => `${lead} ${keep(Number(h), 0)}`);
  if (!found.length) return when;
  // The times in the order they are written, which is not the order they were found in.
  const order = [...text.matchAll(new RegExp(`${MARK}(\\d+)${MARK}`, 'g'))].map((m) => Number(m[1]));
  const written = order.map((i) => found[i]);

  // Morning or evening. What the words said stands. Otherwise the first time is put in whichever half of the day
  // brings it nearest the minute the claim starts at, and each one after it follows on from the one before.
  const said = written.find((t) => t.half)?.half;
  let before: number | null = null;
  const stamps = written.map((t) => {
    const morning = (t.hour % 12) * 60 + t.minute;
    let at: number;
    if (t.half) at = morning + (t.half === 'PM' ? 720 : 0);
    else if (before !== null) at = morning >= before % 1440 || morning + 720 < before % 1440 ? morning : morning + 720;
    else if (minute !== null) {
      const apart = (m: number) => Math.min(Math.abs(m - (minute % 1440)), 1440 - Math.abs(m - (minute % 1440)));
      at = apart(morning) <= apart(morning + 720) ? morning : morning + 720;
    } else if (said) at = morning + (said === 'PM' ? 720 : 0);
    else return { ...t, half: undefined as Found['half'] };
    before = at;
    return { ...t, half: (at % 1440 >= 720 ? 'PM' : 'AM') as Found['half'] };
  });

  // A half of the day shared by times in a row is written once, after the last of them: "10:30 to 11:00 PM".
  let i = -1;
  text = text.replace(new RegExp(`${MARK}\\d+${MARK}`, 'g'), () => {
    i += 1;
    const t = stamps[i];
    const next = stamps[i + 1];
    const shown = t.half && !(next && next.half === t.half) ? ` ${t.half}` : '';
    return `${t.hour}:${String(t.minute).padStart(2, '0')}${shown}`;
  });
  return text.replace(/\s+/g, ' ').trim();
}
