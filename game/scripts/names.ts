// Names that one case shares with another, counted from the authored text in
// worker/src/cases/<case>.ts. It needs no key and no build.
//   npx tsx scripts/names.ts            every case
//   npx tsx scripts/names.ts case_020   only the overlaps that touch this case
// 1. The same full name for a suspect or a victim in two cases: an error (exit code 1).
// 2. A first name or a surname shared by suspects or victims of different cases.
// 3. A name word found on a person in two or more cases, off-stage people included. This list is
//    read by eye: it is drawn from capitalised pairs ("Joe Marsh") and titled names ("Mr. Rudd"),
//    and a word that also occurs in lower case anywhere in the cases is left out as ordinary.
// Run it on the backbone's cast before the perspectives are written, and again on the case file.
import { CASES } from '../../worker/src/cases/index.ts';

const TITLE = '(?:Mr|Mrs|Miss|Ms|Dr|Doctor|Professor|Prof|Sir|Lady|Lord|Major|Commander|Captain|Colonel|Sergeant|Inspector|Father|Sister|Don|Doña|Nurse|Judge|Señor|Señora|Wren|Sheriff|Councilman|Mayor|Senator|Chef|Director|Lt|Contessa|Monsieur|Madame)\\.?';
const isTitle = (w: string) => new RegExp(`^${TITLE}$`, 'i').test(w) || /^(RN|retired|the|de|la|von|van|del|di)$/i.test(w);
const parts = (n: string) => n.replace(/\(.*?\)/g, ' ').split(/[\s,."“”]+/).map((x) => x.replace(/^['‘’]|['‘’]$/g, '')).filter((x) => x && !isTitle(x));
const only = process.argv[2];
const touches = (ids: string[]) => !only || ids.includes(only);

type Person = { c: string; who: string; name: string; parts: string[] };
const people: Person[] = [];
for (const c of CASES as any[]) {
  people.push({ c: c.id, who: 'victim', name: c.crimeScene.victimName, parts: parts(c.crimeScene.victimName) });
  for (const s of c.suspects) people.push({ c: c.id, who: s.isKiller ? 'killer' : 'suspect', name: s.name, parts: parts(s.name) });
}

let bad = 0;
console.log('1. The same full name for a suspect or a victim in two cases');
const full: Record<string, Person[]> = {};
for (const p of people) (full[p.parts.join(' ').toLowerCase()] ??= []).push(p);
for (const ps of Object.values(full)) {
  if (new Set(ps.map((p) => p.c)).size < 2 || !touches(ps.map((p) => p.c))) continue;
  bad++;
  console.log('   ERROR  ' + ps.map((p) => `${p.c} ${p.who} ${p.name}`).join('  |  '));
}
if (!bad) console.log('   none');

console.log('\n2. A first name or surname shared by suspects or victims of different cases');
const by: Record<string, Person[]> = {};
for (const p of people) for (const t of new Set(p.parts.map((x) => x.toLowerCase()))) (by[t] ??= []).push(p);
for (const [t, ps] of Object.entries(by).sort()) {
  if (new Set(ps.map((p) => p.c)).size < 2 || !touches(ps.map((p) => p.c))) continue;
  console.log(`   ${t}: ` + ps.map((p) => `${p.c} ${p.who} ${p.name}`).join('  |  '));
}

console.log('\n3. A name word found on a person in two or more cases, off-stage people included');
const W = "[A-ZÁÉÍÓÚÑ][a-záéíóúñ'’]+";
const ordinary = new Set<string>();
for (const c of CASES as any[]) for (const m of JSON.stringify(c).matchAll(/(?<![A-Za-z])[a-z][a-z'’]+/g)) ordinary.add(m[0]);
const NOT_A_NAME = /^(I'd|I'll|I'm|I've|God|San|York|Francisco|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)$/;
const seen: Record<string, Record<string, Set<string>>> = {};
for (const c of CASES as any[]) {
  const text = JSON.stringify(c).replace(/\\n/g, ' ');
  const names = new Set<string>();
  for (const m of text.matchAll(new RegExp(`\\b(${W})\\s+(${W})\\b`, 'g'))) names.add(`${m[1]} ${m[2]}`);
  for (const m of text.matchAll(new RegExp(`\\b${TITLE}\\s+(${W})\\b`, 'g'))) names.add(m[0]);
  for (const n of names) for (const t of n.split(/\s+/)) {
    const k = t.replace(/['’]s$/, '');
    if (isTitle(k) || ordinary.has(k.toLowerCase()) || k.length < 3 || NOT_A_NAME.test(k)) continue;
    ((seen[k] ??= {})[c.id] ??= new Set()).add(n);
  }
}
for (const [k, cases] of Object.entries(seen).sort()) {
  const ids = Object.keys(cases);
  if (ids.length < 2 || !touches(ids)) continue;
  console.log(`   ${k}: ` + ids.map((i) => `${i} [${[...cases[i]].slice(0, 3).join(', ')}]`).join('  '));
}
process.exit(bad ? 1 : 0);
