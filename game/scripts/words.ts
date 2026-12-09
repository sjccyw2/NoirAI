// How much a player has to read and hear in a case, counted from the authored text in
// worker/src/cases/<case>.ts. It needs no key and no build.
//   npx tsx scripts/words.ts            every case, one row each
//   npx tsx scripts/words.ts case_018   one case, with each exhibit's length
// Chinese cases are counted in characters, so compare them only with each other.
import { CASES } from '../../worker/src/cases';
import { scenesOf } from '../../worker/src/prompts';

const count = (s: string | undefined) => {
  const text = (s ?? '').trim();
  if (!text) return 0;
  const cjk = text.match(/[㐀-鿿]/g)?.length ?? 0;
  return cjk > text.length / 4 ? cjk : text.split(/\s+/).length;
};
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

const only = process.argv[2];
const rows = CASES.filter((c) => !only || c.id === only).map((c) => {
  const exhibits = c.crimeScene.clues.map(count);
  const hotspots = scenesOf(c).flatMap((s) => s.hotspots ?? []);
  const row = {
    case: c.id,
    briefing: count(c.introText),
    suspects: sum(c.suspects.map((s) => count(s.description))),
    exhibits: sum(exhibits),
    longest: Math.max(0, ...exhibits),
    file: 0,
    opening: sum((c.opening ?? []).map((p) => count(p.say) + count(p.caption))),
    spoken: sum(hotspots.map((h) => count(h.line))) + sum(scenesOf(c).map((s) => count(s.greeting))),
  };
  row.file = row.briefing + row.suspects + row.exhibits;
  if (only) console.log('exhibits:', exhibits.map((n, i) => `${i + 1}: ${n}`).join('  '));
  return row;
});
console.table(rows);
if (only && !rows.length) process.exit(2);
