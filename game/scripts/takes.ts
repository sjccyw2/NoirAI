// Files the takes recorded from developer mode (src/record.ts) as the audio the game plays.
//   npx tsx scripts/takes.ts <five-liars-takes-….zip, or a folder it was unpacked into> [more of them …] [--tempo=1.2]
// Needs ffmpeg and, for a zip, unzip.
//
// Each take is trimmed of the quiet before and after it, and then played faster than it was said, pitch kept: Conan's
// tour lines a tenth faster before the case opens and a fifth faster at the stops, the narrator's reading of the comics
// a tenth faster. --tempo sets one speed for everything. Then:
//   Conan's tour lines   public/audio/tour/<key>.mp3, and index.json listing every line that has one
//   a case's opening     public/audio/<case>-opening.mp3 and .json   (picked up by the build)
//   a case's ending      public/audio/<case>-<token>.mp3, and the `audio` line in the case's `finale`
//                        (worker/src/cases), which the Worker sends with the verdict
// A comic's panels are joined with a short pause, and the second each starts at is noted, so the pictures follow
// the voice. A comic is filed only when every panel has a take whose words are still the words in the case: one
// recorded from an older script, or part of one, is left out and said so.
// Afterwards: rebuild `play/` (npm run build:pages) and redeploy the Worker.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CASES } from '../../worker/src/cases';
import { voiceKey } from '../src/live/key';
import { SETUP_LINES } from '../src/setupLines';

interface Take {
  file: string;
  kind: 'tour' | 'opening' | 'closing';
  caseId: string;
  panel?: number;
  key?: string;
  text: string;
  heard: string;
  seconds: number;
}

const PAUSE = 0.6; // seconds of quiet between a comic's panels
// How fast the takes are played, against how they were said: the pitch is kept. Conan's tour runs a fifth faster
// than he said it and the narrator a tenth faster than he read, which is how each sounded best. `--tempo=1` sets
// one speed for a whole run.
const asked = Number(process.argv.find((a) => a.startsWith('--tempo='))?.split('=')[1]);
if (process.argv.some((a) => a.startsWith('--tempo=')) && !(asked >= 0.5 && asked <= 2)) {
  console.error('--tempo takes a number from 0.5 to 2, for example --tempo=1.2');
  process.exit(1);
}
// The speed each kind of take is played at. Conan said his lines before the case opens (the setup) about a twelfth
// faster than the ones he says at the stops, so they are sped up less: heard, the whole tour then runs at one pace.
const TEMPO = { setup: asked || 1.1, tour: asked || 1.2, comic: asked || 1.1 };
const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : Object.values(value as object).flatMap(strings));
const SETUP = new Set(strings(SETUP_LINES).map(voiceKey));
const here = dirname(fileURLToPath(import.meta.url));
// TAKES_OUT files them somewhere else, and leaves the Worker's cases alone: for trying a zip out, and for the tests.
const elsewhere = process.env.TAKES_OUT;
const out = elsewhere ? resolve(elsewhere) : resolve(here, '../public/audio');
mkdirSync(out, { recursive: true });
const sources = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!sources.length) {
  console.error('Name the zip of takes (or the folder it was unpacked into).');
  process.exit(1);
}

const ffmpeg = (...args: string[]) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]);
const seconds = (file: string) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim());
const same = (a: string, b: string) => a.replace(/\s+/g, ' ').trim() === b.replace(/\s+/g, ' ').trim();

const work = mkdtempSync(join(tmpdir(), 'takes-'));
let wavs = 0;
/**
 * A take with the quiet before and after it cut away, as a WAV. Where the voice starts and stops is measured, and a
 * margin is left at each end: a twentieth of a second before, a quarter after, so that a last word said softly, and
 * the way it dies away, are kept. (A filter that strips silence by itself took such words off.)
 */
function trimmed(file: string, tempo: number): string {
  const whole = join(work, `${wavs++}.wav`);
  ffmpeg('-i', file, '-ar', '24000', '-ac', '1', whole);
  const length = seconds(whole);
  const heard = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', whole, '-af', 'silencedetect=noise=-50dB:d=0.2', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const quiet = [...heard.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  // The quiet that runs to the very end has a start and no end.
  const last = heard.match(/silence_start: ([\d.]+)(?![\s\S]*silence_end)/);
  const from = quiet.length && quiet[0][0] < 0.05 ? Math.max(0, quiet[0][1] - 0.05) : 0;
  const to = last ? Math.min(length, Number(last[1]) + 0.25) : quiet.length && quiet.at(-1)![1] > length - 0.05 ? Math.min(length, quiet.at(-1)![0] + 0.25) : length;
  const wav = join(work, `${wavs++}.wav`);
  // Cut first, then change the speed: the cut points are times in the take as it was recorded.
  const cut = `atrim=start=${from.toFixed(3)}:end=${Math.max(to, from + 0.1).toFixed(3)},asetpts=PTS-STARTPTS`;
  ffmpeg('-i', whole, '-af', tempo === 1 ? cut : `${cut},atempo=${tempo}`, '-ar', '24000', '-ac', '1', wav);
  return wav;
}
// Speech needs little: mono at 64 kbit/s keeps a comic's reading near half a megabyte.
const mp3 = (...inputAndOutput: string[]) => ffmpeg(...inputAndOutput.slice(0, -1), '-ac', '1', '-b:a', '64k', inputAndOutput.at(-1)!);

// ---- Read the takes ----

const takes: (Take & { path: string })[] = [];
for (const source of sources) {
  let dir = resolve(source);
  if (!existsSync(dir)) {
    console.error(`${source}: not found`);
    process.exit(1);
  }
  if (statSync(dir).isFile()) {
    const unpacked = mkdtempSync(join(work, 'zip-'));
    execFileSync('unzip', ['-q', '-o', dir, '-d', unpacked]);
    dir = unpacked;
  }
  const list = JSON.parse(readFileSync(join(dir, 'takes.json'), 'utf8')) as { takes: Take[]; missing?: string[] };
  if (list.missing?.length) console.warn(`${source}: the recorder could not get ${list.missing.join(', ')}`);
  for (const take of list.takes) {
    // A name from a file someone was sent is not trusted to stay inside its folder.
    const path = resolve(dir, take.file);
    if (!path.startsWith(`${dir}/`) || !existsSync(path)) {
      console.warn(`${take.file}: listed, but not there`);
      continue;
    }
    takes.push({ ...take, path });
  }
}

let filed = 0;
let left = 0;

// ---- Conan's tour lines ----

const tourDir = join(out, 'tour');
for (const take of takes.filter((t) => t.kind === 'tour')) {
  // The name must follow from the words, or the game would never ask for it.
  if (take.key !== voiceKey(take.text)) {
    console.warn(`${take.file}: its name does not match its words; left out`);
    left++;
    continue;
  }
  mkdirSync(tourDir, { recursive: true });
  mp3('-i', trimmed(take.path, SETUP.has(take.key) ? TEMPO.setup : TEMPO.tour), join(tourDir, `${take.key}.mp3`));
  filed++;
}
if (existsSync(tourDir)) {
  const keys = readdirSync(tourDir).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
  writeFileSync(join(tourDir, 'index.json'), `${JSON.stringify(keys)}\n`);
  console.log(`tour: ${keys.length} lines have a recording`);
}

// ---- The comics ----

/** Joins a comic's takes, a pause after each, into one file, and returns the second each panel starts at. */
function join_(name: string, files: string[]): number[] {
  const cues: number[] = [];
  let at = 0;
  for (const file of files) {
    cues.push(Number(at.toFixed(2)));
    at += seconds(file) + PAUSE;
  }
  const inputs = files.flatMap((f) => ['-i', f]);
  const filter = `${files.map((_, i) => `[${i}:a]apad=pad_dur=${PAUSE}[a${i}]`).join(';')};${files.map((_, i) => `[a${i}]`).join('')}concat=n=${files.length}:v=0:a=1[out]`;
  mp3(...inputs, '-filter_complex', filter, '-map', '[out]', join(out, `${name}.mp3`));
  return cues;
}

for (const c of CASES) {
  for (const kind of ['opening', 'closing'] as const) {
    const mine = takes.filter((t) => t.caseId === c.id && t.kind === kind);
    if (!mine.length) continue;
    const says = (kind === 'opening' ? (c.opening ?? []) : (c.finale?.panels ?? [])).map((p) => p.say);
    // The last take of a panel wins, so a comic recorded again in a later zip replaces the earlier one.
    const perPanel = says.map((say, i) => (say.trim() ? mine.findLast((t) => t.panel === i) : undefined));
    const wrong = says.flatMap((say, i) => (say.trim() && (!perPanel[i] || !same(perPanel[i]!.text, say)) ? [i + 1] : []));
    if (wrong.length) {
      console.warn(`${c.id} ${kind}: panel ${wrong.join(', ')} ${perPanel[wrong[0] - 1] ? 'was recorded from other words than the case has now' : 'has no take'}; the comic is left out`);
      left++;
      continue;
    }
    const files = perPanel.map((take) => (take ? trimmed(take.path, TEMPO.comic) : null));
    // A panel with nothing to say starts where the next one does.
    const spoken = files.filter((f): f is string => Boolean(f));
    const spokenCues = (name: string) => {
      const cues = join_(name, spoken);
      let next = 0;
      return files.map((f) => cues[f ? next++ : Math.min(next, cues.length - 1)]);
    };
    if (kind === 'opening') {
      const cues = spokenCues(`${c.id}-opening`);
      writeFileSync(join(out, `${c.id}-opening.json`), JSON.stringify(cues));
    } else {
      // Named after the ending's art, so the address cannot be guessed from the case's id alone.
      const token = c.finale!.panels[0]?.image.split('/').pop()?.split('-')[0] ?? 'closing';
      const name = `${c.id}-${token}`;
      const cues = spokenCues(name);
      const line = `audio: { src: 'audio/${name}.mp3', cues: ${JSON.stringify(cues)} },`;
      // The Worker sends the recording's address with the verdict: it goes into the case's `finale`.
      const file = resolve(here, `../../worker/src/cases/${c.id}.ts`);
      const source = readFileSync(file, 'utf8');
      const had = /^(\s*)finale: \{\n\s*audio: \{[^\n]*\},\n/m;
      const fresh = /^(\s*)finale: \{\n/m;
      const next = had.test(source) ? source.replace(had, `$1finale: {\n$1  ${line}\n`) : source.replace(fresh, `$1finale: {\n$1  ${line}\n`);
      if (elsewhere) console.log(`${c.id}: its finale would be given\n    ${line}`);
      else if (next === source && !source.includes(line)) console.warn(`${c.id}: add this to its finale in worker/src/cases by hand:\n    ${line}`);
      else writeFileSync(file, next);
    }
    console.log(`${c.id} ${kind}: ${spoken.length} panels`);
    filed += spoken.length;
  }
}

rmSync(work, { recursive: true, force: true });
console.log(`${filed} takes filed${left ? `, ${left} left out` : ''}. Now rebuild play/ (npm run build:pages)${takes.some((t) => t.kind === 'closing') ? ' and redeploy the Worker' : ''}.`);
