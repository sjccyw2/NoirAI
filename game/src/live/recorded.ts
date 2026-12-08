// Conan's lines on the tour, recorded.
//
// What he says on the tour is always the same, so it does not need a live
// session each time: that takes a few seconds to come up, and the words were
// on the screen long before the voice. The lines are recorded once, in his own
// voice (developer mode's Record keys, then scripts/takes.ts), and kept in
// public/audio/tour. A recording is played the moment its line comes up.
//
// A recording belongs to the exact words it was made from: its file is named
// after them. A line that has been reworded since, or never recorded, has no
// file, and is said by a live session as before.
import { asset } from '../cases';
import { rouseSound, soundContext, voiceLevel } from '../sound';
import { voiceKey } from './key';
import type { Spoken } from './line';

export { voiceKey };

const DIR = 'audio/tour';

/** Which lines have a recording: the list the recordings are filed with. Asked for once. */
let listed: Promise<Set<string>> | undefined;
const recorded = () =>
  (listed ??= fetch(asset(`${DIR}/index.json`))
    .then((res) => (res.ok ? res.json() : []))
    .then(
      (keys) => new Set<string>(Array.isArray(keys) ? keys : []),
      () => new Set<string>(), // no list, no recordings
    ));

const sounds = new Map<string, Promise<AudioBuffer | null>>();

/** A line's recording, fetched and ready to play. Null if it has none or it cannot be had. */
function sound(line: string): Promise<AudioBuffer | null> {
  const key = voiceKey(line);
  let ready = sounds.get(key);
  if (!ready) {
    ready = recorded()
      .then(async (keys) => {
        const context = soundContext();
        if (!keys.has(key) || !context) return null;
        const res = await fetch(asset(`${DIR}/${key}.mp3`));
        if (!res.ok) return null;
        return await context.decodeAudioData(await res.arrayBuffer());
      })
      .catch(() => null);
    sounds.set(key, ready);
  }
  return ready;
}

/** Has the recordings of these lines fetched ahead of time, so each plays the moment it is wanted. */
export function preload(lines: string[]): void {
  for (const line of lines) void sound(line);
}

declare global {
  interface Window {
    /** How many recorded lines are playing. For the automated tests. */
    __recorded?: number;
  }
}

/** How far the sound engine's clock must have moved on since a recording was started for it to count as being heard, in seconds. */
const HEARD = 0.03;

/**
 * Plays a line's recording. Resolves to null, having played nothing, if the line has none: the caller then has it
 * said live. `onLevel` is told how loud the voice is, many times a second, as a live line's is.
 *
 * `onStart` is told once, when the sound is really on its way out. That is nearly always at once. But a phone that
 * has just given the microphone back takes a second to hand its speaker over from a call to music, and until it has
 * the sound engine's clock stands still and nothing is heard: `onStart` waits for the clock, so that words held back
 * for it appear with the voice and not a second before. With the engine still asleep (nobody has touched the page)
 * there is no telling when he will be heard, and it is told at once.
 */
export async function playRecorded(line: string, on: { onLevel: (level: number) => void; onStart?: () => void }): Promise<Spoken | null> {
  const buffer = await sound(line);
  const context = soundContext();
  if (!buffer || !context) return null;

  let finished = false;
  let started = false;
  let told = false;
  let from = 0; // the engine's clock when he was started
  let frame = 0;
  const tell = () => {
    if (told || finished) return;
    told = true;
    on.onStart?.();
  };
  let finish: (ok: boolean) => void = () => undefined;
  const source = context.createBufferSource();
  const analyser = context.createAnalyser();
  analyser.fftSize = 256;
  source.buffer = buffer;
  source.connect(analyser).connect(context.destination);
  const data = new Uint8Array(analyser.fftSize);

  const done = new Promise<boolean>((resolve) => {
    finish = (ok) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      context.removeEventListener('statechange', begin);
      if (started) {
        window.__recorded = Math.max(0, (window.__recorded ?? 1) - 1);
        try {
          source.stop();
        } catch {
          /* it had played out */
        }
      }
      source.disconnect();
      analyser.disconnect();
      on.onLevel(0);
      resolve(ok);
    };
  });

  const meter = () => {
    frame = requestAnimationFrame(meter);
    if (context.currentTime - from > HEARD) tell();
    analyser.getByteTimeDomainData(data);
    let sum = 0;
    for (const v of data) sum += (v - 128) * (v - 128);
    const level = Math.min(1, Math.sqrt(sum / data.length) / 40);
    on.onLevel(level);
    voiceLevel(level); // the room tone makes way for him
  };
  // A browser that has not been touched yet keeps the sound engine asleep. He starts when it wakes.
  function begin() {
    if (finished || started || context!.state !== 'running') return;
    started = true;
    window.__recorded = (window.__recorded ?? 0) + 1;
    source.onended = () => finish(true);
    from = context!.currentTime;
    source.start();
    meter();
  }
  context.addEventListener('statechange', begin);
  rouseSound();
  begin();
  if (!started) tell();

  return { done, cancel: () => finish(started) };
}
