// One written line, said aloud in a character's own voice.
//
// At the gathering the suspects' words are written by the stage director (a
// text model that knows the truth) and each line is then spoken by a short
// live session: that character's voice, given the words and no microphone.
// There is no "finished speaking" signal, so the line is over when nearly all
// of it has been transcribed and the voice has gone quiet.
import type { SessionRequest } from '../shared';
import { LiveSession } from './session';

export interface Spoken {
  /** Resolves when the line has been said. False if it could not be heard at all. */
  done: Promise<boolean>;
  /** Cut the line off. */
  cancel: () => void;
}

export interface SpeakHandlers {
  onLevel: (level: number) => void;
  onProgress?: (heard: string) => void;
  /** The voice itself, as it arrives: for a recording being made of it. */
  onStream?: (stream: MediaStream) => void;
  /**
   * How long the voice must have been quiet, in milliseconds, for the line to count as over. A recording waits
   * longer than a scene does: a pause for breath must not end the take.
   */
  tail?: number;
}

/**
 * One reader's session: `text` is what it has been given to say, by whatever request, and the line is over when
 * nearly all of that has been transcribed and the voice has gone quiet.
 */
export function speak(request: Omit<SessionRequest, 'sdp'>, text: string, on: SpeakHandlers): Spoken & { /** Everything transcribed so far. */ heard: () => string } {
  const total = text.replace(/\s+/g, ' ').length;
  const tail = on.tail ?? 700;
  const began = Date.now();
  let heard = 0; // characters transcribed so far
  let lastDelta = 0;
  let lastLoud = 0;
  let finished = false;
  let finish: (ok: boolean) => void = () => undefined;

  const done = new Promise<boolean>((resolve) => {
    finish = (ok) => {
      if (finished) return;
      finished = true;
      clearInterval(watch);
      on.onLevel(0);
      void session.close();
      resolve(ok);
    };
  });

  let spokenBefore = 0; // characters in parts of the line already closed off as finished
  const said: string[] = []; // those parts
  let saying = ''; // and the part still growing
  const session = new LiveSession(request, {
    onStatus: (status) => {
      // If the voice cannot be reached the words are still on the screen; the scene goes on.
      if (status === 'error' || status === 'closed') finish(heard > 0);
    },
    onCaption: (speaker, caption) => {
      if (speaker !== 'assistant' || !caption) return;
      saying = caption;
      heard = spokenBefore + caption.length;
      lastDelta = Date.now();
      on.onProgress?.(caption);
    },
    onTurn: (speaker, turn) => {
      if (speaker !== 'assistant') return;
      spokenBefore += turn.length + 1;
      said.push(turn);
      saying = '';
    },
    onThinking: () => undefined,
    onLevel: (level) => {
      if (level > 0.04) lastLoud = Date.now();
      if (!finished) on.onLevel(level);
    },
    onStream: on.onStream,
  });

  const watch = setInterval(() => {
    const now = Date.now();
    const started = heard > 0 || lastLoud > 0;
    const quiet = now - Math.max(lastLoud, lastDelta);
    if (!started) {
      if (now - began > 10_000) finish(false);
      return;
    }
    const covered = heard / Math.max(1, total);
    // A recording is not over before the voice has been heard at all, however far ahead of it the words arrive.
    const sounded = on.tail === undefined || lastLoud > 0;
    // Said, and the voice has stopped; or stalled part-way; or far over any time the line could take.
    if ((covered > 0.8 && sounded && now - lastLoud > tail && now - lastDelta > Math.min(tail, 500)) || quiet > 4000 || now - began > 12_000 + total * 110) finish(true);
  }, 120);

  void session.start();
  return { done, cancel: () => finish(heard > 0), heard: () => [...said, saying].filter(Boolean).join(' ') };
}

export function speakLine(
  /** `setting` is "tour" when the line is Conan showing a new detective round, not a line at the gathering. */
  request: { caseId: string; characterId: string; line: string; setting?: 'tour' },
  on: SpeakHandlers,
): Spoken {
  return speak({ caseId: request.caseId, characterId: request.characterId, mode: 'line', line: request.line, ...(request.setting ? { setting: request.setting } : {}) }, request.line, on);
}
