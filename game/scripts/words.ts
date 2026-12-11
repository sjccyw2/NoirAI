// How much a player has to read and hear in a case, counted from the authored text in
// worker/src/cases/<case>.ts. It needs no key and no build.
//   npx tsx scripts/words.ts            every case, one row each
//   npx tsx scripts/words.ts case_018   one case, with each exhibit's length
// `file` is the briefing and the exhibits: what is on the page. A suspect's description is
// not counted, because the player is never shown it. `opening` and `spoken` are heard.
// The rest is everything else the player meets: `extras` (what Conan says of a thing in the room
// when asked), `admit` (the five admissions, each said aloud in one answer; `longAdmit` is the
// longest), `notes` (the five secrets as printed in the player's notes) and `ending` (the closing
// comic and the five reveals). `all` is the sum of every column but `longest` and `longAdmit`.
// Chinese cases are counted in characters, so compare them only with each other.
// With no argument the table is followed by the median of each group of cases, so a new case can
// be set beside the originals (1 to 13) and the last batch (14 to 18): see BUILD.md, "How much text".
import { CASES, LAST_CASES } from '../../worker/src/cases';
import { scenesOf } from '../../worker/src/prompts';

const count = (s: string | undefined) => {
  const text = (s ?? '').trim();
  if (!text) return 0;
  const cjk = text.match(/[㐀-鿿]/g)?.length ?? 0;
  return cjk > text.length / 4 ? cjk : text.split(/\s+/).length;
};
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

const only = process.argv[2];
// Every numbered case, or the one named, which may be a last case (a last case is never in the medians).
const rows = (only ? [...CASES, ...LAST_CASES] : CASES).filter((c) => !only || c.id === only).map((c) => {
  const exhibits = c.crimeScene.clues.map(count);
  const hotspots = scenesOf(c).flatMap((s) => s.hotspots ?? []);
  const row = {
    case: c.id,
    briefing: count(c.introText),
    exhibits: sum(exhibits),
    longest: Math.max(0, ...exhibits),
    file: 0,
    opening: sum((c.opening ?? []).map((p) => count(p.say) + count(p.caption))),
    spoken: sum(hotspots.map((h) => count(h.line))) + sum(scenesOf(c).map((s) => count(s.greeting))),
    extras: sum(scenesOf(c).flatMap((s) => s.extras ?? []).map((e) => count(e.detail))),
    admit: sum(c.suspects.map((s) => count(s.truthPayload))),
    longAdmit: Math.max(0, ...c.suspects.map((s) => count(s.truthPayload))),
    notes: sum(c.suspects.map((s) => count(s.secret))),
    ending: sum((c.finale?.panels ?? []).map((p) => count(p.say) + count(p.caption))) + sum(c.suspects.map((s) => count(s.postGameReveal))),
    all: 0,
    chinese: /[㐀-鿿]/.test(c.introText),
  };
  row.file = row.briefing + row.exhibits;
  row.all = row.file + row.opening + row.spoken + row.extras + row.admit + row.notes + row.ending;
  if (only) console.log('exhibits:', exhibits.map((n, i) => `${i + 1}: ${n}`).join('  '));
  return row;
});
console.table(rows.map(({ chinese, ...r }) => r));
if (only && !rows.length) process.exit(2);
if (!only) {
  // The median of each group, English cases and Chinese cases apart.
  const num = (id: string) => Number(id.slice(5));
  const keys = ['briefing', 'exhibits', 'longest', 'file', 'opening', 'spoken', 'extras', 'admit', 'longAdmit', 'notes', 'ending', 'all'] as const;
  const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] ?? 0;
  const groups: [string, (r: (typeof rows)[number]) => boolean][] = [
    ['1-13 English', (r) => num(r.case) <= 13 && !r.chinese],
    ['1-13 Chinese', (r) => num(r.case) <= 13 && r.chinese],
    ['14-18 English', (r) => num(r.case) >= 14 && num(r.case) <= 18 && !r.chinese],
    ['19 on, English', (r) => num(r.case) >= 19 && !r.chinese],
    ['19 on, Chinese', (r) => num(r.case) >= 19 && r.chinese],
  ];
  console.log('Medians by group:');
  console.table(
    groups
      .map(([name, pick]) => [name, rows.filter(pick)] as const)
      .filter(([, g]) => g.length)
      .map(([name, g]) => ({ group: name, cases: g.length, ...Object.fromEntries(keys.map((k) => [k, median(g.map((r) => r[k]))])) })),
  );
}
