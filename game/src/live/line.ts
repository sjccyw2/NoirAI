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
export function speak(
  request: Omit<SessionRequest, 'sdp'>,
  text: string,
  on: SpeakHandlers,
  /** The session is put up now and says nothing until `cue()`; see prepareLine. */
  held = false,
): Spoken & { /** Everything transcribed so far. */ heard: () => string; /** A held reader: say it now. */ cue: () => void; /** Has any of it been heard? */ started: () => boolean; /** Was a held reader given its line? */ told: () => boolean } {
  const total = text.replace(/\s+/g, ' ').length;
  const tail = on.tail ?? 700;
  let began = Date.now();
  let cued = !held; // an ordinary reader starts by itself
  let up = false; // the session can be spoken to
  let told = 0; // when a held reader was given its line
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
      if (status === 'live' || status === 'standby') {
        up = true;
        if (held && cued) tell();
      }
    },
    onCaption: (speaker, caption) => {
      if (speaker !== 'assistant' || !caption || !cued) return;
      saying = caption;
      heard = spokenBefore + caption.length;
      lastDelta = Date.now();
      on.onProgress?.(caption);
    },
    onTurn: (speaker, turn) => {
      if (speaker !== 'assistant' || !cued) return;
      spokenBefore += turn.length + 1;
      said.push(turn);
      saying = '';
    },
    onThinking: () => undefined,
    onLevel: (level) => {
      if (!cued) return;
      if (level > 0.04) lastLoud = Date.now();
      if (!finished) on.onLevel(level);
    },
    onStream: on.onStream,
  });

  /** Hands a held reader its line. */
  const tell = () => {
    if (told || finished) return;
    told = Date.now();
    session.direct(`Say exactly: <say>${text.replace(/[<>]/g, '')}</say>`);
  };

  const watch = setInterval(() => {
    if (!cued) return;
    const now = Date.now();
    const started = heard > 0 || lastLoud > 0;
    const quiet = now - Math.max(lastLoud, lastDelta);
    if (!started) {
      // A held reader that makes no sound on its cue is given up on quickly: the line is then said the ordinary way.
      if (now - began > 10_000 || (told && now - told > HELD_GRACE_MS)) finish(false);
      return;
    }
    const covered = heard / Math.max(1, total);
    // A recording is not over before the voice has been heard at all, however far ahead of it the words arrive.
    const sounded = on.tail === undefined || lastLoud > 0;
    // Said, and the voice has stopped; or stalled part-way; or far over any time the line could take.
    if ((covered > 0.8 && sounded && now - lastLoud > tail && now - lastDelta > Math.min(tail, 500)) || quiet > 4000 || now - began > 12_000 + total * 110) finish(true);
  }, 120);

  void session.start();
  return {
    done,
    cancel: () => finish(heard > 0),
    heard: () => [...said, saying].filter(Boolean).join(' '),
    cue: () => {
      if (cued) return;
      cued = true;
      began = Date.now();
      if (up) tell();
    },
    started: () => heard > 0 || lastLoud > 0,
    told: () => told > 0,
  };
}

/** How long a held reader has to make a sound after it is given its line. It normally starts within a second. */
const HELD_GRACE_MS = 2500;

/** A held reader once made no sound on its cue: for the rest of this visit, lines are said the ordinary way. */
let holdingFails = false;

/** A speaker made ready ahead of their turn. */
export interface Standby {
  /** It is their turn: the line is said now. */
  go: (on: SpeakHandlers) => Spoken;
  /** They are not going to speak after all. */
  drop: () => void;
}

/**
 * Gets a character ready to say a line a little later. Putting a voice line up takes a few seconds, most of it
 * before a word is said; at the gathering that was a silence between one speaker and the next. So while one
 * speaker is talking the next one's line is put up and kept waiting, and is handed its words when its turn comes.
 *
 * If a held reader does not speak when cued, the line is said the ordinary way (a fresh reader given the words
 * at once), and no more readers are held on this visit.
 */
export function prepareLine(request: { caseId: string; characterId: string; line: string }): Standby | undefined {
  if (holdingFails) return undefined;
  let on: SpeakHandlers | undefined;
  const held = speak(
    { caseId: request.caseId, characterId: request.characterId, mode: 'line', hold: true },
    request.line,
    { onLevel: (level) => on?.onLevel(level), onProgress: (text) => on?.onProgress?.(text) },
    true,
  );
  return {
    go(handlers) {
      on = handlers;
      held.cue();
      let again: Spoken | undefined;
      let cancelled = false;
      const done = held.done.then((ok) => {
        if (ok || cancelled || held.started()) return ok;
        // Not a sound from it: say the line the way it was always said. If it had its line and still said nothing,
        // holding does not work here; if it never got as far as being given it, that was the connection.
        if (held.told()) holdingFails = true;
        again = speakLine(request, handlers);
        return again.done;
      });
      return {
        done,
        cancel: () => {
          cancelled = true;
          held.cancel();
          again?.cancel();
        },
      };
    },
    drop: () => held.cancel(),
  };
}

export function speakLine(
  /** `setting` is "tour" when the line is Conan showing a new detective round, and "desk" when he is at his own desk between cases, not a line at the gathering. */
  request: { caseId: string; characterId: string; line: string; setting?: 'tour' | 'desk' },
  on: SpeakHandlers,
): Spoken {
  return speak({ caseId: request.caseId, characterId: request.characterId, mode: 'line', line: request.line, ...(request.setting ? { setting: request.setting } : {}) }, request.line, on);
}
