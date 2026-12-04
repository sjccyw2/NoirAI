// Records each case's briefing as an audio file, read by a text-to-speech
// model, and saves it to public/audio/<case>.mp3. The recordings are committed,
// so players hear them instantly and nothing is generated at play time.
//   OPENAI_API_KEY=sk-... npx tsx scripts/narrate.ts [case_001 …] [--force]
// Needs a key whose project can use the TTS model below.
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
process.exit(failed ? 1 : 0);
