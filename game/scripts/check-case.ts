// Checks one case's cold open, scene walk and closing comic: the authored text in
// worker/src/cases/<case>.ts and the art it points at. It needs no key and no build,
// and it reads only that case, so it can be run while other cases are being worked on.
//   npx tsx scripts/check-case.ts case_002
// Exits 1 if anything is wrong. Lines marked "note" are things to look at, not failures.
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CASES, LAST_CASES, getCase } from '../../worker/src/cases';
import { languageFor } from '../../worker/src/casting';
import { buildLiveSession } from '../../worker/src/live';
import { sceneActorInstructions, sceneTextInstructions, scenesOf } from '../../worker/src/prompts';
import type { Env } from '../../worker/src/types';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../..');
const caseId = process.argv[2];
// A last case (Scenario.lastOf) is checked like the others, by its own id.
const c = getCase(caseId ?? '');
if (!c) {
  console.error(`usage: check-case.ts <case id>. Cases: ${[...CASES, ...LAST_CASES].map((x) => x.id).join(', ')}`);
  process.exit(2);
}

const problems: string[] = [];
const notes: string[] = [];
const bad = (text: string) => problems.push(text);
const note = (text: string) => notes.push(text);

const folder = join(repo, dirname(decodeURIComponent((c.crimeSceneUrl ?? '').split('/Mystery-Game/')[1] ?? '')));
const cjk = languageFor(c.id) !== 'en';
/** Length as a reader meets it: words in English, characters in Chinese. */
const size = (text: string) => (cjk ? text.replace(/\s/g, '').length : text.trim().split(/\s+/).length);
const escaped = (text: string) => JSON.stringify(text).slice(1, -1);

async function picture(image: string, what: string, ratio: number, minWidth: number): Promise<void> {
  const file = join(folder, image);
  if (!existsSync(file)) return bad(`${what}: no file at ${file}`);
  const meta = await sharp(file).metadata();
  const [w, h] = [meta.width ?? 0, meta.height ?? 0];
  if (Math.abs(w / h - ratio) > 0.01) bad(`${what}: ${image} is ${w}x${h}, expected a ${ratio === 2 ? '2:1' : ratio === 1 ? 'square' : '2:3 upright'} picture`);
  if (w < minWidth) bad(`${what}: ${image} is only ${w} px wide, expected at least ${minWidth}`);
}

/** Everything that is part of the solution. None of it may be in the opening or at the scene. */
const solution = [
  ...c.suspects.flatMap((s) => [s.secret, s.truthPayload, s.motive, s.postGameReveal, s.timeline, s.playbook ?? '', s.belief ?? '']),
  ...c.globalTimeline.map((e) => e.description),
  ...(c.finale?.panels ?? []).map((p) => p.say),
].filter((text) => text && text.length > 12);
const env = { OPENAI_API_KEY: 'check' } as Env;
// Who walks the scene: the partner, or in a last case its guide (voice key "host").
const walker = c.guide ? 'host' : 'partner';

// ---- The suspects ----
// A confession is delivered whole, in one answer, and the models' replies are capped: one that
// runs past 600 words is cut off before its end (and is a long time to listen to).
if (!cjk) {
  for (const s of c.suspects) {
    const n = s.truthPayload.trim().split(/\s+/).length;
    if (n > 600) bad(`${s.name}: truthPayload is ${n} words; keep it to 600 and move what is only wanted when asked into the playbook`);
  }
}

// ---- The cold open ----
if (!c.opening?.length) bad('no opening');
else {
  const panels = c.opening;
  if (panels.length < 5 || panels.length > 7) bad(`opening: ${panels.length} panels, expected 5 to 7`);
  if (!panels.some((p) => p.image === 'lineup')) bad('opening: no "lineup" panel showing the suspects');
  if (panels.at(-1)?.image !== 'lineup') note('opening: the last panel is usually the lineup ("one of them did it")');
  for (const [i, p] of panels.entries()) {
    if (!p.caption.trim() || !p.say.trim()) bad(`opening panel ${i + 1}: caption and say are both needed`);
    if (p.caption.length > (cjk ? 20 : 44)) bad(`opening panel ${i + 1}: caption is ${p.caption.length} characters, too long to letter on a phone: "${p.caption}"`);
    if (p.image !== 'lineup') await picture(p.image, `opening panel ${i + 1}`, 2 / 3, 1024);
  }
  const total = panels.reduce((n, p) => n + size(p.say), 0);
  const [lo, hi] = cjk ? [150, 320] : [90, 150];
  if (total < lo || total > hi) bad(`opening: the narration is ${total} ${cjk ? 'characters' : 'words'}, expected ${lo} to ${hi} (about 45 seconds read aloud)`);
  const session = JSON.stringify(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration', script: 'opening' }, env));
  for (const hidden of solution) if (session.includes(escaped(hidden))) bad(`opening: contains solution text: "${hidden.slice(0, 60)}…"`);
  for (const s of c.suspects.filter((x) => x.isKiller)) {
    const first = s.name.split(/\s+/).find((part) => part.length > 3 && !/^(Dr|Mr|Mrs|Ms|Lady|Lord|Sir|Captain|Director)\.?$/.test(part));
    const said = panels.map((p) => `${p.caption} ${p.say}`).join(' ');
    const others = c.suspects.filter((x) => !x.isKiller).some((x) => x.name.split(/\s+/).some((part) => part.length > 3 && said.includes(part)));
    if (first && said.includes(first) && !others) bad('opening: names the killer and none of the other suspects');
  }
}

// ---- The scene walk: one place for most cases, more for a few ----
const places = scenesOf(c);
if (c.scene && c.scenes?.length) bad('scene: give either `scene` (one place) or `scenes` (more than one), not both');
if (c.scenes?.length === 1) bad('scene: `scenes` is for a case with more than one place; a single place goes in `scene`');
if (!places.length) bad('no scene');
const clues = c.crimeScene.clues;
const seen = new Set<number>();
for (const [n, scene] of places.entries()) {
  const many = places.length > 1;
  const scn = many ? `scene ${n + 1}` : 'scene';
  await picture(scene.panorama, many ? `panorama ${n + 1}` : 'panorama', 2, 4096);
  if (many) {
    if (!scene.name?.trim()) bad(`${scn}: a case with more than one place needs a \`name\` for each ("The ballroom")`);
    else if (scene.name.length > (cjk ? 10 : 22)) bad(`${scn}: the name "${scene.name}" is too long for its key`);
    if (!scene.place?.trim()) bad(`${scn}: a case with more than one place needs a \`place\` for each, as Conan would say it ("the ballroom of Ca' Zanardi")`);
    if (scene.still && !existsSync(join(folder, scene.still))) bad(`${scn}: no still at ${join(folder, scene.still)}`);
    if (places.some((o, m) => m < n && o.panorama === scene.panorama)) bad(`${scn}: uses the same panorama as an earlier place`);
  }
  if (scene.hspan !== 360 || scene.vspan !== 180) bad(`${scn}: hspan and vspan must be 360 and 180 (a full equirectangular panorama)`);
  if (!scene.greeting.trim()) bad(`${scn}: no greeting`);
  if (size(scene.greeting) > (cjk ? 70 : 32)) bad(`${scn}: the greeting is too long; one or two short sentences`);
  if (scene.extras.length < 3) bad(`${scn}: list at least three extras (the body, the way in, the furniture …) so Conan has an answer for the obvious questions`);
  // A further place may hold only an exhibit or two; the first carries the walk.
  if (scene.hotspots.length < (n ? 1 : Math.min(4, clues.length))) bad(`${scn}: only ${scene.hotspots.length} hotspots`);
  if (scene.hotspots.length > 9) bad(`${scn}: ${scene.hotspots.length} hotspots is too many to find on a phone; keep the nine most physical exhibits`);
  for (const [i, h] of scene.hotspots.entries()) {
    const at = `${many ? `${scn}, ` : ''}hotspot ${i + 1} (${h.label})`;
    if (!Number.isInteger(h.clue) || h.clue < 0 || h.clue >= clues.length) bad(`${at}: clue ${h.clue} is not an index into crimeScene.clues (0 to ${clues.length - 1})`);
    if (seen.has(h.clue)) bad(`${at}: clue ${h.clue} already has a hotspot`);
    seen.add(h.clue);
    if (Math.abs(h.yaw) > 180 || Math.abs(h.pitch) > 80) bad(`${at}: yaw ${h.yaw}, pitch ${h.pitch} is out of range`);
    if (h.label.length > (cjk ? 14 : 32)) bad(`${at}: the label is too long for its tag`);
    if (size(h.line) > (cjk ? 110 : 45)) bad(`${at}: the line is ${size(h.line)} ${cjk ? 'characters' : 'words'}; keep it to what Conan can say in about ten seconds`);
    await picture(h.photo, at, 1, 1000);
    for (const [j, o] of scene.hotspots.entries()) {
      if (j <= i) continue;
      const rad = Math.PI / 180;
      const cos = Math.sin(h.pitch * rad) * Math.sin(o.pitch * rad) + Math.cos(h.pitch * rad) * Math.cos(o.pitch * rad) * Math.cos((h.yaw - o.yaw) * rad);
      const apart = Math.acos(Math.min(1, Math.max(-1, cos))) / rad;
      if (apart < 8) bad(`${at} and hotspot ${j + 1} (${o.label}) are only ${apart.toFixed(1)} degrees apart; their markers would overlap`);
    }
  }
  const texts = [JSON.stringify(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: walker, mode: 'scene', scene: n }, env)), escaped(sceneTextInstructions(c, [], n))];
  for (const text of texts) {
    for (const hidden of solution) if (text.includes(escaped(hidden))) bad(`${scn}: contains solution text: "${hidden.slice(0, 60)}…"`);
    if (text.includes(escaped(c.crimeScene.backgroundStory))) bad(`${scn}: contains the background story`);
    // What is in one place is not spoken of in another.
    for (const [m, other] of places.entries()) {
      if (m === n) continue;
      for (const h of other.hotspots) if (text.includes(escaped(h.line))) bad(`${scn}: Conan's instructions here contain a line from scene ${m + 1} ("${h.label}")`);
    }
  }
  // The instruction limit is in tokens: English runs to about four characters a token, Chinese to about one.
  const room = cjk ? 12000 : 20000;
  if (sceneActorInstructions(c, n).length >= room) bad(`${scn}: Conan's instructions are ${sceneActorInstructions(c, n).length} characters; shorten the lines or the extras to stay under ${room}`);
}
if (places.length && seen.size < clues.length) note(`scene: ${clues.length - seen.size} of ${clues.length} exhibits have no hotspot (${clues.map((_, i) => i).filter((i) => !seen.has(i)).join(', ')}); the case file lists them as logged for the detective`);

// ---- The closing comic ----
if (!c.finale?.panels.length) bad('no finale');
else {
  const panels = c.finale.panels;
  if (panels.length < 4 || panels.length > 6) bad(`finale: ${panels.length} panels, expected 4 to 6`);
  const prefixes = new Set<string>();
  for (const [i, p] of panels.entries()) {
    const match = /^finale\/([a-z0-9]{5})-\d\.png$/.exec(p.image);
    if (!match) bad(`finale panel ${i + 1}: "${p.image}" must be finale/<five random letters and digits>-<n>.png so it cannot be guessed`);
    else prefixes.add(match[1]);
    if (p.caption.length > (cjk ? 20 : 44)) bad(`finale panel ${i + 1}: caption is ${p.caption.length} characters, too long: "${p.caption}"`);
    await picture(p.image, `finale panel ${i + 1}`, 2 / 3, 1024);
  }
  if (prefixes.size > 1) bad('finale: the panels must share one random prefix');
  if (c.id !== 'case_001' && prefixes.has('x4m9t')) bad("finale: x4m9t is case 1's prefix; make up another");
  const total = panels.reduce((n, p) => n + size(p.say), 0);
  const [lo, hi] = cjk ? [150, 320] : [90, 150];
  if (total < lo || total > hi) bad(`finale: the narration is ${total} ${cjk ? 'characters' : 'words'}, expected ${lo} to ${hi}`);
  // gen.ts refuses to build if a line of the ending also stands in what the browser is sent,
  // in any case: say so here, where the line is named.
  const sent = JSON.stringify([...CASES, ...LAST_CASES].map((k) => [
    k.title, k.summary, k.tags, k.introText, k.crimeScene.victimName, k.crimeScene.causeOfDeath, k.crimeScene.location,
    k.crimeScene.timeOfDeath, k.crimeScene.clues, k.suspects.map((s) => [s.name, s.role]),
    k.opening ?? [], scenesOf(k), k.host ? [k.host.name, k.host.role] : [], k.guide ? [k.guide.name, k.guide.role, k.guide.open ?? '', k.guide.wrong ?? ''] : [], k.confirm?.line ?? '',
    Object.values(k.confirm?.when ?? {}).map((said) => said.map((l) => l.line)),
  ]));
  for (const [i, p] of panels.entries()) {
    for (const [what, text] of [['caption', p.caption], ['narration', p.say]] as const) {
      if (sent.includes(JSON.stringify(text).slice(1, -1))) bad(`finale panel ${i + 1}: the ${what} "${text}" also stands word for word in what the player is shown before the verdict; reword it`);
    }
  }
}

// ---- A last case: no partner, a guide in his place, and the rest of the ending ----
if (c.lastOf) {
  if (c.suspects.length !== 5) bad(`a last case has five suspects, and Conan is one of them; this one has ${c.suspects.length}`);
  if (!c.suspects.some((s) => s.name === 'Conan Christie')) bad('a last case needs Conan Christie among its five suspects');
  if (!c.guide) bad('a last case needs a `guide` to walk the scene and keep the floor at the gathering');
  else {
    for (const key of ['name', 'first', 'role', 'address', 'persona', 'manner', 'portraitUrl'] as const) if (!c.guide[key]?.trim()) bad(`guide: no ${key}`);
    const tail = decodeURIComponent(c.guide.portraitUrl.split('/Mystery-Game/')[1] ?? '');
    if (!tail || !existsSync(join(repo, tail))) bad(`guide: no portrait at ${c.guide.portraitUrl}`);
  }
  const speaks = (who: string) => who === 'host' || c.suspects.some((s) => s.id === who);
  if (c.confirm && !speaks(c.confirm.speaker)) bad(`confirm: the speaker "${c.confirm.speaker}" is neither "host" nor one of the suspects`);
  for (const [id, said] of Object.entries(c.confirm?.when ?? {})) {
    if (!c.suspects.some((s) => s.id === id)) bad(`confirm.when: "${id}" is not one of the suspects`);
    if (!said.length) bad(`confirm.when.${id}: no lines`);
    for (const l of said) {
      if (!speaks(l.speaker)) bad(`confirm.when.${id}: the speaker "${l.speaker}" is neither "host" nor one of the suspects`);
      if (!l.line?.trim()) bad(`confirm.when.${id}: an empty line`);
    }
  }
  // The epilogue has no limits of length: only its pictures are checked, and that it is named so it cannot be guessed.
  for (const [i, p] of (c.epilogue?.panels ?? []).entries()) {
    if (!/^finale\/[a-z0-9]{5}-[a-z0-9-]+\.png$/.test(p.image)) bad(`epilogue panel ${i + 1}: "${p.image}" must be under finale/ with the case's random prefix, so it cannot be guessed`);
    await picture(p.image, `epilogue panel ${i + 1}`, 2 / 3, 1024);
  }
}

for (const kind of ['comic', 'scene', ...places.slice(1).map((_, n) => `scene${n + 2}`)]) {
  if (!existsSync(resolve(here, `../art/${c.id}.${kind}.json`))) bad(`no game/art/${c.id}.${kind}.json: the prompts the art was made from must be committed with it`);
}

for (const text of notes) console.log(`note  ${text}`);
for (const text of problems) console.log(`FAIL  ${text}`);
console.log(problems.length ? `${c.id}: ${problems.length} problem(s).` : `${c.id}: all checks passed.`);
process.exit(problems.length ? 1 : 0);
