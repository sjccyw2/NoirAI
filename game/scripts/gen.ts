// Build step: produces everything the browser is allowed to see.
//   src/generated/cases.json  public case data (no killer, secrets, alibis or timelines)
//   src/generated/last.json   the same for the last cases (Scenario.lastOf), kept apart so that nothing that lists
//                             or counts the cases ever sees them
//   public/cases/<id>/*.webp  portraits and crime-scene art, resized for the web
// It also notes which cases have a recorded briefing in public/audio (see narrate.ts).
// The full case files stay in ../worker and are only ever bundled into the Worker.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { artPath } from '../../worker/src/art';
import { CASES, LAST_CASES } from '../../worker/src/cases';
import { languageFor } from '../../worker/src/casting';
import { scenesOf } from '../../worker/src/prompts';
import type { ComicPanel, PublicCase, SceneWalk } from '../../worker/src/types';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../..');
const outData = resolve(here, '../src/generated');
const outImages = resolve(here, '../public/cases');

/** Case art was hosted at https://<pages>/Mystery-Game/CaseN/File.ext; the same files live in the repo root. */
function sourceFile(url: string): string {
  const tail = decodeURIComponent(url.split('/Mystery-Game/')[1] ?? '');
  const file = join(repo, tail);
  if (!tail || !existsSync(file)) throw new Error(`No local image for ${url}`);
  return file;
}

async function convert(src: string, dest: string, width: number): Promise<void> {
  if (existsSync(dest) && statSync(dest).mtimeMs >= statSync(src).mtimeMs) return;
  mkdirSync(dirname(dest), { recursive: true });
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
}

/** The repo folder holding a case's art (Case1, Case2 …), taken from where its scene photograph lives. */
const artFolder = (c: (typeof CASES)[number]) => dirname(sourceFile(c.crimeSceneUrl ?? ''));

/** Converts one piece of a case's art and returns its site-relative path. */
async function art(c: (typeof CASES)[number], image: string, width: number): Promise<string> {
  if (image === 'lineup') return image;
  const src = join(artFolder(c), image);
  if (!existsSync(src)) throw new Error(`${c.id}: no art at ${src}`);
  const path = artPath(c.id, image);
  await convert(src, join(here, '../public', path), width);
  return path;
}

const panels = (c: (typeof CASES)[number], list: ComicPanel[]) =>
  Promise.all(list.map(async (p) => ({ ...p, image: await art(c, p.image, 1200) })));

/** A recorded narration for a comic, with the second each panel starts at, if one has been made. */
function recording(name: string): { src: string; cues: number[] } | undefined {
  const cues = resolve(here, `../public/audio/${name}.json`);
  if (!existsSync(resolve(here, `../public/audio/${name}.mp3`)) || !existsSync(cues)) return undefined;
  return { src: `audio/${name}.mp3`, cues: JSON.parse(readFileSync(cues, 'utf8')) };
}

/** One place to walk, with its pictures converted and their paths made site-relative. */
const place = async (c: (typeof CASES)[number], scene: SceneWalk): Promise<SceneWalk> => ({
  ...scene,
  ...(scene.still ? { still: await art(c, scene.still, 1600) } : {}),
  panorama: await art(c, scene.panorama, 4096),
  hotspots: await Promise.all(scene.hotspots.map(async (h) => ({ ...h, photo: await art(c, h.photo, 1000) }))),
});

const publicCases: PublicCase[] = [];
const lastCases: PublicCase[] = [];
for (const c of [...CASES, ...LAST_CASES]) {
  const scene = `cases/${c.id}/scene.webp`;
  // The scene photograph: where a case has one cut from its own panorama (scene-art.ts photograph), that one,
  // so that the photograph in the case file can never disagree with the room the player walks round.
  const cut = join(artFolder(c), 'scene', 'photograph.png');
  await convert(existsSync(cut) ? cut : sourceFile(c.crimeSceneUrl ?? ''), join(outImages, c.id, 'scene.webp'), 1800);
  const places: SceneWalk[] = [];
  for (const scene of scenesOf(c)) places.push(await place(c, scene));
  const suspects = [];
  for (const s of c.suspects) {
    await convert(sourceFile(s.portraitUrl), join(outImages, c.id, `${s.id}.webp`), 1600);
    // A suspect's description is for the models (how they come across); the player is never shown it.
    suspects.push({ id: s.id, name: s.name, role: s.role, portrait: `cases/${c.id}/${s.id}.webp` });
  }
  // A last case's guide walks the scene and hosts the gathering; her portrait is converted like a suspect's.
  if (c.guide) await convert(sourceFile(c.guide.portraitUrl), join(outImages, c.id, 'guide.webp'), 1600);
  (c.lastOf ? lastCases : publicCases).push({
    id: c.id,
    title: c.title,
    era: c.era,
    difficulty: c.difficulty,
    summary: c.summary,
    tags: c.tags,
    introText: c.introText,
    language: languageFor(c.id),
    narration: existsSync(resolve(here, `../public/audio/${c.id}.mp3`)) ? `audio/${c.id}.mp3` : null,
    crimeScene: {
      victimName: c.crimeScene.victimName,
      causeOfDeath: c.crimeScene.causeOfDeath,
      location: c.crimeScene.location,
      timeOfDeath: c.crimeScene.timeOfDeath,
      clues: c.crimeScene.clues,
      image: scene,
    },
    suspects,
    ...(c.opening ? { opening: { panels: await panels(c, c.opening), audio: recording(`${c.id}-opening`) } } : {}),
    ...(places.length ? { scene: places[0] } : {}),
    ...(places.length > 1 ? { scenes: places } : {}),
    ...(c.host ? { host: { name: c.host.name, role: c.host.role } } : {}),
    ...(c.finale ? { finale: true } : {}),
    ...(c.lastOf ? { lastOf: c.lastOf } : {}),
    ...(c.confirm
      ? {
          confirm: {
            speaker: c.confirm.speaker,
            line: c.confirm.line,
            // The game says these itself when someone is named with the buttons rather than aloud.
            ...(c.confirm.when ? { when: Object.fromEntries(Object.entries(c.confirm.when).map(([id, said]) => [id, said.map((l) => ({ speaker: l.speaker, line: l.line }))])) } : {}),
          },
        }
      : {}),
    ...(c.guide ? { guide: { name: c.guide.name, first: c.guide.first, role: c.guide.role, address: c.guide.address, portrait: `cases/${c.id}/guide.webp` } } : {}),
  });
  // The ending's panels are converted too, but nothing in the public data points at them:
  // the Worker hands out their paths with the verdict (the epilogue's only with a correct one).
  if (c.finale) await panels(c, c.finale.panels);
  if (c.epilogue) await panels(c, c.epilogue.panels);
}

mkdirSync(outData, { recursive: true });
const lastJson = JSON.stringify(lastCases, null, 1);
// Everything the browser is sent, numbered and last, is checked as one.
const json = JSON.stringify(publicCases, null, 1) + lastJson;
// Guard: nothing from the solution may leak into the public bundle.
for (const c of [...CASES, ...LAST_CASES]) {
  for (const s of c.suspects) {
    for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive, s.belief ?? '', s.counts ?? '', s.confession ?? '']) {
      if (hidden.length > 12 && json.includes(JSON.stringify(hidden).slice(1, -1))) {
        throw new Error(`Solution text leaked into public data: ${c.id}/${s.id}`);
      }
    }
  }
  for (const p of [...(c.finale?.panels ?? []), ...(c.epilogue?.panels ?? [])]) {
    for (const hidden of [p.say, p.caption, artPath(c.id, p.image)]) {
      if (json.includes(JSON.stringify(hidden).slice(1, -1))) throw new Error(`The ending leaked into public data: ${c.id}`);
    }
  }
  // The character study is for the wiki only, and is nothing but the solution.
  const study = [c.study?.premise, c.study?.solution.how, c.study?.solution.why, ...c.suspects.map((s) => s.study?.whyTheyLie)];
  for (const hidden of study) {
    if (hidden && json.includes(JSON.stringify(hidden).slice(1, -1))) throw new Error(`The character study leaked into public data: ${c.id}`);
  }
}
writeFileSync(join(outData, 'cases.json'), JSON.stringify(publicCases, null, 1));
writeFileSync(join(outData, 'last.json'), lastJson);
console.log(`Wrote ${publicCases.length} public cases, ${lastCases.length} last case${lastCases.length === 1 ? '' : 's'} and their images.`);
