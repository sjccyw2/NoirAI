// Recording, from developer mode: Conan's lines on the tour, and the narrator's reading of the comics.
//
// These are always the same words, so they are recorded once and played from a
// file, with no wait for a live session. They have to be recorded through the
// live voice model all the same, because that is the only place the game's
// designed voices exist. So the recording is made here, in a browser, the way
// the game itself would say them: one short reader's session a take, with the
// voice that arrives saved as well as played.
//
// What comes out is one zip of takes and a list of what is in it (takes.json).
// `npx tsx scripts/takes.ts <the zip>` turns that into the files the game
// plays: it trims each take, joins a comic's panels and notes when each starts.
import { api } from './api';
import { CASES, PARTNER } from './cases';
import { speak } from './live/line';
import { voiceKey } from './live/recorded';
import type { SessionRequest } from './shared';
import { TOUR_CASE, tourLines } from './tour';

/** One recording of one piece of text, as listed in takes.json. */
export interface Take {
  file: string;
  kind: 'tour' | 'opening' | 'closing';
  caseId: string;
  /** A comic's panel, counted from 0. */
  panel?: number;
  /** A tour line's name (live/recorded.ts). */
  key?: string;
  /** What was to be said, and what the voice model reports having said. */
  text: string;
  heard: string;
  seconds: number;
  /** How many goes it took. */
  tries: number;
}

interface Job extends Pick<Take, 'kind' | 'caseId' | 'panel' | 'key' | 'text'> {
  /** The file's name, without its ending. */
  name: string;
  request: Omit<SessionRequest, 'sdp'>;
}

/** What to record: the tour, these lines of his alone, or the comics of these cases. */
export type Wanted = 'tour' | { lines: string[] } | { comics: string[] };

function tourJobs(lines: string[] = tourLines()): Job[] {
  // The same line can come up twice (the microphone's two ways of asking); it is recorded once.
  return [...new Set(lines)].map((text) => {
    const key = voiceKey(text);
    return { name: `tour/${key}`, kind: 'tour', caseId: TOUR_CASE, key, text, request: { caseId: TOUR_CASE, characterId: PARTNER, mode: 'line', line: text, setting: 'tour' } };
  });
}

async function comicJobs(caseIds: string[]): Promise<Job[]> {
  const jobs: Job[] = [];
  for (const caseId of caseIds) {
    const c = CASES.find((x) => x.id === caseId);
    if (!c) continue;
    const panel = (kind: 'opening' | 'closing', text: string, i: number): Job => ({
      name: `${caseId}/${kind}-${String(i + 1).padStart(2, '0')}`,
      kind,
      caseId,
      panel: i,
      text,
      request: { caseId, characterId: 'narrator', mode: 'narration', script: kind, from: i, only: true },
    });
    (c.opening?.panels ?? []).forEach((p, i) => p.say.trim() && jobs.push(panel('opening', p.say, i)));
    if (c.finale) {
      // The ending's words are the Worker's to give: they come with a verdict, on anyone.
      const verdict = await api.accuse(caseId, c.suspects[0].id);
      (verdict.finale?.panels ?? []).forEach((p, i) => p.say.trim() && jobs.push(panel('closing', p.say, i)));
    }
  }
  return jobs;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** Letters and digits only, for telling whether what was said is what was written. */
const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** The container a browser can record a voice into: Chrome and Firefox one, Safari another. ffmpeg reads them all. */
function container(): { type: string; ending: string } | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined;
  return [
    { type: 'audio/webm;codecs=opus', ending: 'webm' },
    { type: 'audio/ogg;codecs=opus', ending: 'ogg' },
    { type: 'audio/mp4', ending: 'm4a' },
  ].find((c) => MediaRecorder.isTypeSupported(c.type));
}

/** One go at one piece of text. Null if nothing usable came of it. */
async function attempt(job: Job, into: { type: string }, hold: { cancel?: () => void }): Promise<{ data: Uint8Array; heard: string; seconds: number } | null> {
  const chunks: Blob[] = [];
  let recorder: MediaRecorder | undefined;
  let stopped: Promise<unknown> = Promise.resolve();
  let began = 0;
  const spoken = speak(job.request, job.text, {
    onLevel: () => undefined,
    // A take runs on well past the last word (the quiet is trimmed afterwards), and is not ended by a pause for breath.
    tail: 1600,
    onStream: (stream) => {
      recorder = new MediaRecorder(stream, { mimeType: into.type, audioBitsPerSecond: 96_000 });
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      stopped = new Promise((r) => recorder!.addEventListener('stop', r, { once: true }));
      recorder.start(250);
      began = performance.now();
    },
  });
  hold.cancel = spoken.cancel;
  const said = await spoken.done;
  hold.cancel = undefined;
  const seconds = began ? (performance.now() - began) / 1000 : 0;
  // Closing the session ends the track, which stops the recorder by itself; either way its last piece is waited for.
  const rec = recorder as MediaRecorder | undefined;
  if (rec && rec.state !== 'inactive') rec.stop();
  await Promise.race([stopped, wait(2000)]);
  if (!said || !chunks.length) return null;
  const heard = spoken.heard();
  // The whole of it, more or less as written: not cut short, and nothing added.
  const ratio = plain(heard).length / Math.max(1, plain(job.text).length);
  if (ratio < 0.85 || ratio > 1.2) return null;
  const data = new Uint8Array(await new Blob(chunks).arrayBuffer());
  return data.length > 2000 ? { data, heard, seconds: Number(seconds.toFixed(1)) } : null;
}

// ---- A zip, stored without compression (the takes are compressed already) ----

const CRC = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return (data: Uint8Array) => {
    let c = 0xffffffff;
    for (const byte of data) c = table[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
})();

function zip(files: { name: string; data: Uint8Array }[]): Blob {
  const parts: BlobPart[] = [];
  const directory: Uint8Array[] = [];
  let at = 0;
  const header = (signature: number, size: number) => {
    const view = new DataView(new ArrayBuffer(size));
    view.setUint32(0, signature, true);
    return view;
  };
  const bytes = (view: DataView) => new Uint8Array(view.buffer as ArrayBuffer);
  for (const file of files) {
    const name = new TextEncoder().encode(file.name);
    const crc = CRC(file.data);
    const local = header(0x04034b50, 30);
    local.setUint16(4, 20, true); // version needed
    local.setUint16(6, 0x0800, true); // names are UTF-8
    local.setUint32(14, crc, true);
    local.setUint32(18, file.data.length, true);
    local.setUint32(22, file.data.length, true);
    local.setUint16(26, name.length, true);
    parts.push(bytes(local), name, file.data as BlobPart);
    const entry = header(0x02014b50, 46);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint16(8, 0x0800, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, file.data.length, true);
    entry.setUint32(24, file.data.length, true);
    entry.setUint16(28, name.length, true);
    entry.setUint32(42, at, true); // where its local header is
    directory.push(bytes(entry), name);
    at += 30 + name.length + file.data.length;
  }
  const size = directory.reduce((n, d) => n + d.length, 0);
  const end = header(0x06054b50, 22);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, at, true);
  return new Blob([...parts, ...(directory as BlobPart[]), bytes(end)], { type: 'application/zip' });
}

// ---- A run ----

export interface Run {
  /** Stop after the take in hand. What has been recorded so far is still handed over. */
  stop: () => void;
  /** The zip, and how it went. Rejects if nothing could be recorded at all. */
  done: Promise<{ zip: Blob; takes: number; missing: string[] }>;
}

const TRIES = 3;

/** Records what is wanted, a take at a time, saying how it is going as it goes. */
export function record(wanted: Wanted, report: (text: string) => void): Run {
  let stopping = false;
  const hold: { cancel?: () => void } = {};
  const done = (async () => {
    const into = container();
    if (!into) throw new Error('This browser cannot record sound. Use a current Chrome, Edge or Firefox on a computer.');
    report('Finding what there is to record…');
    const jobs = wanted === 'tour' ? tourJobs() : 'lines' in wanted ? tourJobs(wanted.lines) : await comicJobs(wanted.comics);
    if (!jobs.length) throw new Error('There is nothing to record.');
    const files: { name: string; data: Uint8Array }[] = [];
    const takes: Take[] = [];
    const missing: string[] = [];
    for (const [i, job] of jobs.entries()) {
      if (stopping) break;
      let got: Awaited<ReturnType<typeof attempt>> = null;
      let tries = 0;
      while (!got && tries < TRIES && !stopping) {
        tries += 1;
        report(`Recording ${i + 1} of ${jobs.length}: ${job.name}${tries > 1 ? ` (try ${tries})` : ''}\n${job.text}`);
        got = await attempt(job, into, hold).catch(() => null);
        if (stopping) got = null; // a take that was cut off is not kept
        if (!got && !stopping) await wait(1500); // a moment before trying again
      }
      if (!got) {
        if (!stopping) missing.push(job.name);
        // Nothing usable from the first two: something is wrong with the whole run, and going on would only spend money.
        if (!takes.length && missing.length >= 2) {
          throw new Error('The first takes could not be recorded: the voice did not arrive, or did not say what it was given. Has the Worker been redeployed since recording was added? The voice check below says whether sound is arriving.');
        }
        continue;
      }
      const file = `${job.name}.${into.ending}`;
      files.push({ name: file, data: got.data });
      takes.push({ file, kind: job.kind, caseId: job.caseId, panel: job.panel, key: job.key, text: job.text, heard: got.heard, seconds: got.seconds, tries });
    }
    if (!takes.length) throw new Error('Nothing could be recorded. Is the game server answering, and the sound arriving? The voice check below says.');
    const list = { version: 1, made: new Date().toISOString(), wanted, takes, missing };
    files.push({ name: 'takes.json', data: new TextEncoder().encode(JSON.stringify(list, null, 2)) });
    return { zip: zip(files), takes: takes.length, missing };
  })();
  return {
    stop: () => {
      stopping = true;
      hold.cancel?.();
    },
    done,
  };
}
