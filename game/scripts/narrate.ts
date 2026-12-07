// Records each case's briefing as an audio file, read by a text-to-speech
// model, and saves it to public/audio/<case>.mp3. The recordings are committed,
// so players hear them instantly and nothing is generated at play time.
//   OPENAI_API_KEY=sk-... npx tsx scripts/narrate.ts [case_001 …] [--force]
// Needs a key whose project can use the TTS model below. It reads in one of
// OpenAI's stock voices: the game's own designed voices exist only in the live
// model, and are recorded from developer mode instead (src/record.ts, then
// scripts/takes.ts).
//
// Cases with a cold open or a closing comic also get those recorded, one take
// per panel joined with a short pause, along with the second each panel starts
// at so the pictures can follow the voice:
//   public/audio/<case>-opening.mp3 and .json   picked up by the build
//   public/audio/<case>-<token>.mp3             the ending; paste the printed `audio` line into the case's `finale`
// TTS_FAKE=1 writes silence of about the right length instead of calling the
// API, for trying the comic player's timing without a TTS key.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CASES } from '../../worker/src/cases';
import { languageFor } from '../../worker/src/casting';

const MODEL = process.env.TTS_MODEL ?? 'gpt-4o-mini-tts';
const VOICE = process.env.TTS_VOICE ?? 'onyx';
const STYLE =
  'You are the narrator of a film noir: a low, unhurried, world-weary voice, close to the microphone, as if dictating case notes late at night. Measured pace. Let short sentences land. Pause briefly between paragraphs. Never cheerful, never theatrical.';
const LANGUAGE = { en: '', yue: ' Read the text in Hong Kong Cantonese.', zh: ' Read the text in Mandarin Chinese.' };

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/audio');
mkdirSync(out, { recursive: true });
const wanted = process.argv.slice(2).filter((a) => a.startsWith('case_'));
const force = process.argv.includes('--force');
let failed = false;

for (const c of CASES.filter((x) => !wanted.length || wanted.includes(x.id))) {
  const file = join(out, `${c.id}.mp3`);
  if (existsSync(file) && !force) {
    console.log(`${c.id}: already recorded`);
    continue;
  }
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, voice: VOICE, input: c.introText, instructions: STYLE + LANGUAGE[languageFor(c.id)], response_format: 'wav' }),
  });
  if (!res.ok) {
    const data: any = await res.json().catch(() => ({}));
    console.error(`${c.id}: ${data?.error?.message ?? res.status}`);
    failed = true;
    continue;
  }
  const wav = join(out, `${c.id}.wav`);
  writeFileSync(wav, Buffer.from(await res.arrayBuffer()));
  // Speech needs little bitrate: mono 64 kbit/s keeps a two-minute briefing near 1 MB.
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-b:a', '64k', file]);
  execFileSync('rm', [wav]);
  console.log(`${c.id}: recorded`);
}

// ---- Comics: the cold open and the closing account ----

const PAUSE = 0.6; // seconds of quiet between panels

async function speak(text: string, language: keyof typeof LANGUAGE, wav: string): Promise<void> {
  if (process.env.TTS_FAKE) {
    const seconds = Math.max(2, text.split(/\s+/).length * 0.4);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(seconds), wav]);
    return;
  }
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, voice: VOICE, input: text, instructions: STYLE + LANGUAGE[language], response_format: 'wav' }),
  });
  if (!res.ok) {
    const data: any = await res.json().catch(() => ({}));
    throw new Error(data?.error?.message ?? String(res.status));
  }
  writeFileSync(wav, Buffer.from(await res.arrayBuffer()));
}

const seconds = (file: string) =>
  Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim());

/** Records a comic's lines one take each, joins them, and returns when each panel starts. */
async function comic(name: string, lines: string[], language: keyof typeof LANGUAGE): Promise<number[]> {
  const takes: string[] = [];
  const cues: number[] = [];
  let at = 0;
  for (const [i, line] of lines.entries()) {
    const wav = join(out, `${name}.${i}.wav`);
    await speak(line, language, wav);
    takes.push(wav);
    cues.push(Number(at.toFixed(2)));
    at += seconds(wav) + PAUSE;
  }
  // Each take padded with the pause, then joined into one file.
  const inputs = takes.flatMap((t) => ['-i', t]);
  const filter = `${takes.map((_, i) => `[${i}:a]aresample=24000,apad=pad_dur=${PAUSE}[a${i}]`).join(';')};${takes.map((_, i) => `[a${i}]`).join('')}concat=n=${takes.length}:v=0:a=1[out]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', filter, '-map', '[out]', '-ac', '1', '-b:a', '64k', join(out, `${name}.mp3`)]);
  for (const t of takes) execFileSync('rm', [t]);
  return cues;
}

for (const c of CASES.filter((x) => !wanted.length || wanted.includes(x.id))) {
  const language = languageFor(c.id);
  try {
    if (c.opening && (force || !existsSync(join(out, `${c.id}-opening.mp3`)))) {
      const cues = await comic(`${c.id}-opening`, c.opening.map((p) => p.say), language);
      writeFileSync(join(out, `${c.id}-opening.json`), JSON.stringify(cues));
      console.log(`${c.id}: recorded the opening`);
    }
    if (c.finale) {
      // Named after the ending's art so the address cannot be guessed from the case's id alone.
      const token = c.finale.panels[0]?.image.split('/').pop()?.split('-')[0] ?? 'closing';
      const name = `${c.id}-${token}`;
      if (force || !existsSync(join(out, `${name}.mp3`))) {
        const cues = await comic(name, c.finale.panels.map((p) => p.say), language);
        console.log(`${c.id}: recorded the ending. Add this to its finale in worker/src/cases:`);
        console.log(`    audio: { src: 'audio/${name}.mp3', cues: ${JSON.stringify(cues)} },`);
      }
    }
  } catch (err) {
    console.error(`${c.id}: ${String(err)}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
