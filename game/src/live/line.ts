// One written line, said aloud in a character's own voice.
//
// At the gathering the suspects' words are written by the stage director (a
// text model that knows the truth) and each line is then spoken by a short
// live session: that character's voice, given the words and no microphone.
// There is no "finished speaking" signal, so the line is over when nearly all
// of it has been transcribed and the voice has gone quiet.
import { LiveSession } from './session';

export interface Spoken {
  /** Resolves when the line has been said. False if it could not be heard at all. */
  done: Promise<boolean>;
  /** Cut the line off. */
  cancel: () => void;
}

export function speakLine(
  /** `setting` is "tour" when the line is Conan showing a new detective round, not a line at the gathering. */
  request: { caseId: string; characterId: string; line: string; setting?: 'tour' },
  on: { onLevel: (level: number) => void; onProgress?: (heard: string) => void },
): Spoken {
  const total = request.line.replace(/\s+/g, ' ').length;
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
  const session = new LiveSession(
    { caseId: request.caseId, characterId: request.characterId, mode: 'line', line: request.line, ...(request.setting ? { setting: request.setting } : {}) },
    {
      onStatus: (status) => {
        // If the voice cannot be reached the words are still on the screen; the scene goes on.
        if (status === 'error' || status === 'closed') finish(heard > 0);
      },
      onCaption: (speaker, text) => {
        if (speaker !== 'assistant' || !text) return;
        heard = spokenBefore + text.length;
        lastDelta = Date.now();
        on.onProgress?.(text);
      },
      onTurn: (speaker, text) => {
        if (speaker === 'assistant') spokenBefore += text.length + 1;
      },
      onThinking: () => undefined,
      onLevel: (level) => {
        if (level > 0.04) lastLoud = Date.now();
        if (!finished) on.onLevel(level);
      },
    },
  );

  const watch = setInterval(() => {
    const now = Date.now();
    const started = heard > 0 || lastLoud > 0;
    const quiet = now - Math.max(lastLoud, lastDelta);
    if (!started) {
      if (now - began > 10_000) finish(false);
      return;
    }
    const covered = heard / Math.max(1, total);
    // Said, and the voice has stopped; or stalled part-way; or far over any time the line could take.
    if ((covered > 0.8 && now - lastLoud > 700 && now - lastDelta > 500) || quiet > 4000 || now - began > 12_000 + total * 110) finish(true);
  }, 120);

  void session.start();
  return { done, cancel: () => finish(heard > 0) };
}
