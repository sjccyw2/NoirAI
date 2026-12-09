// A motion comic: full-bleed panels with a slow camera move, a few lettered
// words on each, and a narrator. Used for a case's cold open and for the
// closing account of what really happened.
//
// The pictures never wait for the voice. Panel one is on screen at once. If
// there is a recording, the pictures follow its clock. If not, the live
// narrator reads the script and the pictures follow his transcript. If he is
// late, fails, or the player wants no sound, the comic runs on a timer and the
// subtitles carry the story.
//
// Holding the picture down runs the comic at twice its speed until it is let go,
// the way a video does: a recording is played faster with its pitch kept, and a
// timer counts faster. A live reading cannot be hurried.
import { useEffect, useMemo, useRef, useState } from 'react';
import { MOCK } from './api';
import { asset, caseById } from './cases';
import { LiveSession } from './live/session';
import type { ComicPanel, NarrationScript, PublicSuspect } from './shared';
import { play, voiceLevel } from './sound';
import { keepAwake } from './awake';
import { useStore } from './store';
import { Icon } from './ui';
import './comic.css';

export interface ComicProps {
  caseId: string;
  /** `image` is a site-relative path (pass it through asset()), or "lineup" for a panel made of the suspects' portraits. */
  panels: ComicPanel[];
  /** A recorded narration and the second each panel starts at. Without one, the live narrator reads `script`. */
  audio?: { src: string; cues: number[] };
  /** Which script the live narrator reads when there is no recording. */
  script: Exclude<NarrationScript, 'briefing'>;
  /** Label of the button that ends the comic, shown on the last panel: "Walk the scene". */
  doneLabel: string;
  /** The player finished or skipped the comic. */
  onDone: () => void;
  /** A way out without going on: where the comic was opened from. Names the place, "Case files". */
  exit?: { label: string; go: () => void };
  /** Who is telling it, when it is somebody in the story rather than the narrator: "Count Lorenzo Zanardi, the host of the ball". */
  teller?: string;
}

// ---- Pace ----

/** A panel with no voice to follow stays up this long at least. */
const MIN_PANEL_MS = 3500;
/** Reading time allowed per word of narration when the comic runs on a timer. */
const MS_PER_WORD = 380;
/** The same for a Chinese or Japanese character, which is a word or most of one. */
const MS_PER_GLYPH = 240;
/** How long the narrator has to say his first word before the comic goes on without him. */
const START_MS = 4000;
/** A little longer if the line to him is already open and he is about to speak. */
const START_MS_CONNECTED = 6500;
/** Turning the pictures by hand calls the narrator for the panel the player stops on, this long after the last turn. */
const RECALL_MS = 450;
/** The fastest the pictures chase the transcript, in words a second. Speech is about 2.5; text can arrive in bursts. */
const FOLLOW_WORDS_PER_S = 3.6;
/** The beat between the end of a line and the cut to the next picture, unless the next line starts first. */
const BEAT_MS = 550;
/** The panel that deals out the suspects is held a little longer, so the last face can be taken in. */
const DEAL_HOLD_MS = 1000;
/** Once every word of the script has been heard, the way on is offered this soon after the last of them. */
const LAST_WORD_MS = 700;
/** Length of the dissolve between panels. Matches comic-in in comic.css. */
const FADE_MS = 900;
/** How many times its own speed the comic runs at while the picture is held down. */
const FAST = 2;
/** A press on the picture that lasts this long is a hold. */
const HOLD_MS = 450;
/** A press that has moved this far before then is a drag, not a hold. */
const HOLD_SLOP_PX = 12;

// ---- The script, as words ----

const GLYPH = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const WORD = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[\p{L}\p{N}]+(?:['’]\p{L}+)*/gu;

/** The words of a text, lower-cased and stripped of punctuation, so the script and a transcript of it can be compared. */
const wordsOf = (text: string): string[] => (text.match(WORD) ?? []).map((w) => w.toLowerCase().replace(/['’]/g, ''));

interface Line {
  /** Index of its first word in the whole script. */
  start: number;
  /** How many words it has. */
  size: number;
  /** How long its panel stays up when no voice sets the pace. */
  ms: number;
  /** The line as shown in the subtitle: each written word, and how many of the line's words have been said once it has. */
  shown: { text: string; upTo: number }[];
  /** For a panel that deals out the suspects one at a time: the word at which each lands. */
  marks: number[];
}

function linesOf(panels: ComicPanel[], people: number): { lines: Line[]; script: string[] } {
  const script: string[] = [];
  const firstLineup = panels.findIndex((p) => p.image === 'lineup');
  const lines = panels.map((panel, i): Line => {
    const words = wordsOf(panel.say);
    const start = script.length;
    script.push(...words);
    let upTo = 0;
    const shown = panel.say.split(/\s+/).filter(Boolean).map((text) => ({ text, upTo: (upTo += wordsOf(text).length) }));
    const marks = i === firstLineup ? dealMarks(panel.say, people) : [];
    const ms = Math.max(MIN_PANEL_MS, words.reduce((sum, w) => sum + (GLYPH.test(w) ? MS_PER_GLYPH : MS_PER_WORD), 0)) + (marks.length ? DEAL_HOLD_MS - BEAT_MS : 0);
    return { start, size: words.length, ms, shown, marks };
  });
  return { lines, script };
}

/**
 * When each suspect is dealt onto the desk. If the line ends by naming them one
 * short sentence at a time ("His wife. His partner. …") each lands as its
 * sentence begins; otherwise they are spread evenly across the line.
 */
function dealMarks(say: string, people: number): number[] {
  const sentences = (say.match(/[^.!?。！？]+[.!?。！？]*/g) ?? []).map((s) => wordsOf(s).length).filter(Boolean);
  const total = sentences.reduce((a, b) => a + b, 0);
  if (sentences.length > people) {
    let at = total;
    return sentences.slice(-people).reverse().map((n) => (at -= n)).reverse();
  }
  return Array.from({ length: people }, (_, k) => Math.round(total * (0.1 + (0.8 * k) / Math.max(1, people))));
}

/**
 * How far through the script the narrator is, given where this stretch of his
 * transcript began and the words heard since. A transcript never matches the
 * script exactly (numbers come back as digits, a word is dropped or added), so
 * each heard word is looked for near the place it is expected and, if it is not
 * there, counted as one word of progress all the same.
 */
function follow(script: string[], from: number, heard: string[]): number {
  let at = from;
  for (const word of heard) {
    if (at >= script.length) break;
    if (script[at] === word) {
      at += 1;
      continue;
    }
    // Short words ("his", "the") are everywhere; only a longer one is trusted to say where we are.
    const reach = word.length > 3 ? 8 : 2;
    let found = -1;
    for (let j = at + 1; j <= Math.min(script.length - 1, at + reach); j++) {
      if (script[j] === word) {
        found = j;
        break;
      }
    }
    if (found < 0 && word.length > 3) {
      for (let j = at - 1; j >= Math.max(0, at - 5); j--) {
        if (script[j] === word) {
          found = j;
          break;
        }
      }
    }
    at = found >= 0 ? found + 1 : at + 1;
  }
  return Math.min(at, script.length);
}

// ---- The player ----

/**
 * What sets the pace.
 * wait   the live narrator has been called and has not spoken yet
 * live   the live narrator is reading; the pictures follow his transcript
 * audio  a recording is playing; the pictures follow its clock
 * timer  no voice; each panel stays up for its reading time
 */
type Pace = 'wait' | 'live' | 'audio' | 'timer';

/** Everything the screen needs to draw, changed only when one of these changes. */
interface Still {
  index: number;
  /** Counts every change of picture, so a panel shown twice is two shots. */
  shot: number;
  paused: boolean;
  /** The last panel has played out: the way on is offered. */
  finished: boolean;
  /** How many words of the current line have been said. */
  said: number;
  pace: Pace;
  /** The picture is held down and the comic is running fast for it. */
  fast: boolean;
}

const FIRST: Still = { index: 0, shot: 0, paused: false, finished: false, said: 0, pace: 'timer', fast: false };
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/** Index of the last item that passes, or -1. */
function lastWhere<T>(items: T[], test: (item: T) => boolean): number {
  for (let i = items.length - 1; i >= 0; i--) if (test(items[i])) return i;
  return -1;
}

interface PlayerOptions {
  caseId: string;
  panels: ComicPanel[];
  lines: Line[];
  words: string[];
  audio?: { src: string; cues: number[] };
  script: Exclude<NarrationScript, 'briefing'>;
  /** Quiet mode: no voice of any kind is opened. */
  quiet: boolean;
  sound: boolean;
}

/**
 * Runs the comic: which panel is up, how far through it we are, and what is
 * setting the pace. Kept out of React so that a frame-by-frame clock, a voice
 * session and an audio file can be started and stopped in one place.
 */
class Player {
  private index = 0;
  private shot = 0;
  private paused = false;
  private finished = false;
  /** How far through the current panel, 0 to 1. */
  private frac = 0;
  private pace: Pace = 'timer';
  private sound: boolean;
  /** How many times its own speed the comic is running at: 1, or more while the picture is held down. */
  private rate = 1;

  // Timer.
  private elapsed = 0;
  private span: number;

  // Live narrator.
  private session: LiveSession | null = null;
  private take = 0;
  /** Words of the script heard so far, and the (smoothed) place the pictures have reached. */
  private heard = 0;
  private reached = 0;
  private turnFrom = 0;
  private lastHeard = 0;
  private lastVoice = 0;
  private voiced = false;
  private connected = false;
  private waited = 0;
  private lineEndedAt = 0;
  /** He has read to the end and been hung up on; the pictures may still be catching up. */
  private readOut = false;
  /** He was called and never spoke (no line to be had): he is not called again for this comic. */
  private unreachable = false;
  private recalling: ReturnType<typeof setTimeout> | undefined;

  // Recording.
  private track: HTMLAudioElement | null = null;
  private trackOk = false;
  private cues: number[] = [];
  private stalled = 0;
  private lastTime = -1;

  private raf = 0;
  private then = 0;
  private dead = false;
  private last: Still = FIRST;

  constructor(
    private o: PlayerOptions,
    private onStill: (still: Still) => void,
    private onFrac: (index: number, frac: number) => void,
  ) {
    this.sound = o.sound;
    this.span = o.lines[0]?.ms ?? MIN_PANEL_MS;
    if (o.audio) {
      // A cue that is missing is worked out from the reading time of the panel before it.
      o.lines.forEach((_, i) => this.cues.push(Math.max(i ? this.cues[i - 1] : 0, o.audio!.cues[i] ?? (i ? this.cues[i - 1] + o.lines[i - 1].ms / 1000 : 0))));
      const track = new Audio(asset(o.audio.src));
      track.preload = 'auto';
      track.addEventListener('timeupdate', () => voiceLevel(1)); // a recorded narrator: the room tone makes way for it too
      track.addEventListener('error', () => {
        // The recording cannot be had: carry on without it.
        if (this.dead) return;
        this.trackOk = false;
        if (this.pace === 'audio') this.toTimer(this.stalled);
      });
      this.track = track;
      this.trackOk = true;
    }
  }

  private get end() {
    return this.o.lines.length - 1;
  }

  start(): void {
    this.then = performance.now();
    this.raf = requestAnimationFrame(this.tick);
    // A page that was opened or reloaded straight onto the comic may not make
    // sound until it is touched; a narrator nobody can hear is not called.
    const mayPlay = MOCK || navigator.userActivation?.hasBeenActive !== false;
    if (this.sound && !this.o.quiet && mayPlay && this.o.lines.length) {
      if (this.track) this.followTrack(0);
      else this.callNarrator();
    }
    this.publish();
  }

  destroy(): void {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.recalling);
    this.hangUp();
    if (this.track) {
      this.track.pause();
      this.track.removeAttribute('src');
      this.track.load();
      this.track = null;
    }
  }

  // -- What the player's hands can do --

  next(): void {
    this.go(this.index + 1);
  }

  prev(): void {
    // Nothing comes before the first panel, and a tap there should not cost the narrator.
    if (this.index === 0 && (this.pace === 'wait' || this.pace === 'live')) return;
    this.go(this.index - 1);
  }

  private go(to: number): void {
    if (this.dead || !this.o.lines.length) return;
    if (to > this.end) {
      // Past the last panel there is only the way on. Whoever is speaking is left to finish.
      this.finished = true;
      this.publish();
      return;
    }
    const i = Math.max(0, to);
    if (this.canTrack()) {
      // A recording can be moved to the panel's cue.
      this.show(i);
      this.followTrack(this.cues[i]);
    } else {
      // A live reading cannot be moved to another place. The narrator is hung up on and, if he can be had,
      // called again to read from this panel on; otherwise the comic goes on by timer from here.
      this.hangUp();
      this.pace = 'timer';
      this.show(i);
      this.recall();
    }
    this.publish();
  }

  togglePause(): void {
    if (this.dead) return;
    this.paused = !this.paused;
    if (this.paused) {
      if (this.pace === 'audio') this.track?.pause();
      else if (this.session) {
        // A live reading cannot be held either.
        this.hangUp();
        this.toTimer();
      }
    } else {
      this.then = performance.now();
      if (this.pace === 'audio') void this.track?.play().catch(() => this.pace === 'audio' && this.toTimer());
      else if (this.canTrack() && !this.finished) this.followTrack(this.cues[this.index] + this.frac * this.cueSpan(this.index));
      // Let go, a live reading starts again at the top of the panel it was held on.
      else if (this.pace !== 'live') this.recall();
    }
    this.publish();
  }

  /**
   * Runs the comic faster, or at its own speed again. A recording is played faster with its pitch kept, and the
   * pictures follow its clock as before; a timer counts faster. A live reading goes on at the narrator's pace.
   */
  setRate(rate: number): void {
    if (this.dead || rate === this.rate) return;
    this.rate = rate;
    if (this.track) this.track.playbackRate = rate;
    this.publish();
  }

  setSound(on: boolean): void {
    if (this.dead || on === this.sound) return;
    this.sound = on;
    if (!on) {
      this.track?.pause();
      this.hangUp();
      if (this.pace !== 'timer') this.toTimer();
    } else if (!this.o.quiet && !this.finished) {
      if (this.canTrack()) this.followTrack(this.cues[this.index] + this.frac * this.cueSpan(this.index));
      // A live reading starts at the top of the panel that is up.
      else this.recall();
    }
    this.publish();
  }

  // -- The clock --

  private tick = (now: number): void => {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this.tick);
    const gap = now - this.then;
    this.then = now;
    // A hidden tab gets no frames. Coming back, the timer picks up where it stopped.
    const dt = Math.min(gap, 100);
    if (!this.paused && this.o.lines.length) {
      if (this.pace === 'wait') this.awaitVoice(dt);
      else if (this.pace === 'live') this.followVoice(dt, now, gap > 1500);
      else if (this.pace === 'audio') this.followClock(dt);
      else this.count(dt * this.rate);
    }
    this.onFrac(this.index, this.frac);
    this.publish();
  };

  private publish(): void {
    const line = this.o.lines[this.index];
    const said = !line ? 0 : this.finished && this.index === this.end ? line.size : this.pace === 'wait' ? 0 : Math.floor(this.frac * line.size + 1e-6);
    const fast = this.rate > 1 && !this.paused && !this.finished && (this.pace === 'audio' || this.pace === 'timer');
    const b = this.last;
    if (b.index === this.index && b.shot === this.shot && b.paused === this.paused && b.finished === this.finished && b.said === said && b.pace === this.pace && b.fast === fast) return;
    this.last = { index: this.index, shot: this.shot, paused: this.paused, finished: this.finished, said, pace: this.pace, fast };
    this.onStill(this.last);
  }

  private show(i: number): void {
    if (i !== this.index || this.frac > 0) this.shot += 1;
    this.index = i;
    this.frac = 0;
    this.elapsed = 0;
    this.span = this.o.lines[i].ms;
    this.lineEndedAt = 0;
    this.finished = false;
  }

  private finish(): void {
    this.finished = true;
    this.frac = 1;
  }

  /** Carry on with no voice. Time already spent waiting on one is taken off a panel that has not begun. */
  private toTimer(waited = 0): void {
    this.pace = 'timer';
    const full = this.o.lines[this.index].ms;
    this.span = this.frac > 0 ? full : Math.max(MIN_PANEL_MS, full - waited);
    this.elapsed = this.frac * this.span;
  }

  private count(dt: number): void {
    if (this.frac >= 1 && this.index === this.end) return void (this.finished = true);
    this.elapsed += dt;
    this.frac = Math.min(1, this.elapsed / this.span);
    if (this.frac < 1) return;
    if (this.index < this.end) this.show(this.index + 1);
    else this.finish();
  }

  // -- The live narrator --

  /**
   * After the pictures were turned by hand, or held and let go, or the sound came back: the narrator is called
   * to read from the panel that is up. He is called a moment later, so that turning several pictures quickly
   * calls him once, for the one the player stops on. Until he speaks the panel waits, as the first one does.
   */
  private recall(): void {
    clearTimeout(this.recalling);
    if (this.dead || this.finished || this.unreachable || !this.sound || this.o.quiet || this.track || !this.o.lines.length) return;
    const line = this.o.lines[this.index];
    if (!line.size && this.index === this.end) return; // nothing left to read
    this.hangUp();
    this.pace = 'wait';
    this.waited = 0;
    this.connected = false;
    this.frac = 0;
    this.elapsed = 0;
    if (this.paused) return; // he is called when the comic is let go
    this.recalling = setTimeout(() => {
      if (!this.dead && !this.paused && !this.session && this.pace === 'wait') this.callNarrator(this.index);
    }, RECALL_MS);
  }

  private callNarrator(from = 0): void {
    const take = ++this.take;
    const { caseId, panels, script, words, lines } = this.o;
    // He reads from the top of a panel; the words before it count as heard.
    this.heard = this.reached = this.turnFrom = lines[from]?.start ?? 0;
    this.waited = 0;
    this.connected = this.voiced = this.readOut = false;
    this.pace = 'wait';
    // The mock narrator is not given the script by a server; it is left where he can find it.
    if (MOCK) window.__mockScript = panels.slice(from).map((p) => p.say).join(' ');
    const mine = () => !this.dead && take === this.take && this.session === live;
    const live: LiveSession = new LiveSession(
      { caseId, characterId: 'narrator', mode: 'narration', script, ...(from ? { from } : {}) },
      {
        onStatus: (status) => {
          if (!mine()) return;
          if (status === 'live') this.connected = true;
          if (status === 'error' || status === 'closed') {
            // He is gone, by a fault or because the line was closed from the far end.
            if (status === 'error' && this.pace === 'wait') this.unreachable = true;
            this.session = null;
            if (this.heard >= 0.9 * words.length && this.pace === 'live') this.readToEnd();
            else if (this.pace === 'wait' || (this.pace === 'live' && !this.readOut)) this.toTimer(this.pace === 'wait' ? this.waited : 0);
          }
        },
        // The transcript arrives as the line being spoken, growing, and then as a finished stretch.
        onCaption: (speaker, text) => {
          if (mine() && speaker === 'assistant' && text) this.hear(follow(words, this.turnFrom, wordsOf(text)));
        },
        onTurn: (speaker, text) => {
          if (!mine() || speaker !== 'assistant') return;
          this.turnFrom = Math.max(this.turnFrom, follow(words, this.turnFrom, wordsOf(text)));
          this.hear(this.turnFrom);
        },
        onThinking: () => undefined,
        onLevel: (level) => {
          if (!mine() || level < 0.04) return;
          this.voiced = true;
          this.lastVoice = performance.now();
        },
      },
    );
    this.session = live;
    void live.start();
  }

  private hangUp(): void {
    clearTimeout(this.recalling);
    const live = this.session;
    this.session = null;
    void live?.close();
  }

  private hear(at: number): void {
    this.heard = Math.max(this.heard, at);
    this.lastHeard = performance.now();
    if (this.pace === 'wait') this.pace = 'live';
  }

  private readToEnd(): void {
    this.readOut = true;
    this.heard = this.o.words.length;
    this.hangUp();
  }

  private awaitVoice(dt: number): void {
    this.waited += dt;
    if (this.waited < (this.connected ? START_MS_CONNECTED : START_MS)) return;
    // He did not come. The comic goes on without him, and does not wait for him again.
    this.unreachable = true;
    this.hangUp();
    this.toTimer(this.waited);
  }

  private followVoice(dt: number, now: number, wasAway: boolean): void {
    const { lines, words } = this.o;
    // Back from a hidden tab: he kept reading, so go straight to where he is.
    if (wasAway) {
      this.reached = this.heard;
      const i = lastWhere(lines, (l) => l.start <= this.heard && l.size > 0);
      if (i > this.index) this.show(i);
    }
    const line = lines[this.index];
    const lineEnd = line.start + line.size;
    this.reached = Math.max(line.start, Math.min(this.heard, this.reached + (FOLLOW_WORDS_PER_S * dt) / 1000));
    // A panel with nothing to say is held for its reading time; the one that deals out the suspects, a little past its line.
    const hold = !line.size ? line.ms : line.marks.length ? DEAL_HOLD_MS : BEAT_MS;
    this.frac = line.size ? clamp01((this.reached - line.start) / line.size) : this.lineEndedAt ? clamp01((now - this.lineEndedAt) / hold) : 0;
    if (this.reached >= lineEnd) {
      if (this.index < this.end) {
        this.lineEndedAt ||= now;
        // Cut on the first word of the next line, or after a beat: the picture leads the voice a little.
        if ((hold === BEAT_MS && this.heard > lineEnd) || now - this.lineEndedAt > hold) this.show(this.index + 1);
      } else if (this.readOut || (this.heard >= words.length && now - this.lastHeard > LAST_WORD_MS)) this.finish();
    }
    if (this.readOut) return;
    // There is no signal that he has finished. He has when nearly all the script
    // has been heard and both the transcript and his voice have gone quiet.
    // Then he is hung up on: the session is never left open to be talked to.
    const quiet = now - this.lastHeard;
    const hush = this.voiced ? now - this.lastVoice : Infinity;
    if (this.heard >= 0.9 * words.length && quiet > 2500 && (hush > 1200 || quiet > 15000)) this.readToEnd();
    else if (quiet > 9000) {
      // He stopped part of the way through.
      this.hangUp();
      this.toTimer();
    }
  }

  // -- The recording --

  private canTrack(): boolean {
    return Boolean(this.track) && this.trackOk && this.sound && !this.o.quiet;
  }

  private cueSpan(i: number): number {
    const track = this.track;
    const to = i < this.end ? this.cues[i + 1] : track && Number.isFinite(track.duration) ? track.duration : this.cues[i] + this.o.lines[i].ms / 1000;
    return Math.max(0.5, to - this.cues[i]);
  }

  private followTrack(at: number): void {
    const track = this.track!;
    try {
      track.currentTime = at;
    } catch {
      /* not ready to seek; it starts from the top */
    }
    this.pace = 'audio';
    this.stalled = 0;
    this.lastTime = -1;
    // The browser may refuse to play sound before the page has been touched.
    if (!this.paused) void track.play().catch(() => !this.dead && this.pace === 'audio' && this.toTimer(this.stalled));
  }

  private followClock(dt: number): void {
    const track = this.track!;
    const t = track.currentTime;
    if (t === this.lastTime && !track.ended) {
      // Not playing yet, or stuck loading: the pictures do not wait for it.
      this.stalled += dt;
      if (this.stalled > START_MS) {
        track.pause();
        this.toTimer(this.stalled);
        return;
      }
    } else this.stalled = 0;
    this.lastTime = t;
    const i = Math.max(0, lastWhere(this.cues, (cue) => cue <= t + 0.01));
    if (i !== this.index) this.show(i);
    this.frac = clamp01((t - this.cues[i]) / this.cueSpan(i));
    if (!track.ended) return;
    if (i === this.end) this.finish();
    else this.toTimer();
  }
}

// ---- The screen ----

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A caption that is typed onto the picture, a key at a time. The whole line holds its place from the start, so nothing shifts. */
function Typed({ text }: { text: string }) {
  const [n, setN] = useState(() => (reducedMotion() ? text.length : 0));
  useEffect(() => {
    if (reducedMotion()) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const strike = () => {
      i += 1;
      setN(i);
      // A typist pauses after a full stop and runs through a space.
      if (i < text.length) timer = setTimeout(strike, /[.,:;]/.test(text[i - 1]) ? 190 : text[i - 1] === ' ' ? 18 : 36);
    };
    timer = setTimeout(strike, 380);
    return () => clearTimeout(timer);
  }, [text]);
  return (
    <>
      <span>{text.slice(0, n)}</span>
      {n > 0 && n < text.length && <span className="comic-cursor" />}
      <span className="comic-untyped">{text.slice(n)}</span>
    </>
  );
}

const TILTS = [-3, 2, -1.5, 2.5, -2, 1.5];

/** One picture: a panel's art with its camera move, or the suspects dealt onto the desk. */
function Shot(props: { panel: ComicPanel; index: number; ms: number; suspects: PublicSuspect[]; dealt: number; allAtOnce: boolean; room: number; broken: boolean; onBroken: () => void }) {
  const { panel, index, suspects, dealt } = props;
  const [loaded, setLoaded] = useState(false);
  // Long enough that the camera is still moving when the panel is held past its time.
  const move = { '--dur': `${Math.max(10, (props.ms / 1000) * 1.5).toFixed(1)}s` } as React.CSSProperties;

  if (panel.image === 'lineup') {
    const half = Math.ceil(suspects.length / 2);
    return (
      <div className="comic-shot comic-shot-lineup">
        <div className={`comic-desk comic-move-${index % 5}`} style={move} />
        <div className="comic-lineup" style={{ '--words': `${props.room}px` } as React.CSSProperties}>
          <div className="comic-rows">
            {/* On an upright screen the prints sit in two rows, the longer one on top; on a wide one, in a single row. */}
            {[suspects.slice(0, half), suspects.slice(half)].map((row, r) => (
              <div className="comic-row" key={r}>
                {row.map((s) => {
                  const k = suspects.indexOf(s);
                  return (
                    <div key={s.id} className={`comic-place ${k < dealt ? 'is-shown' : ''}`} style={{ '--tilt': `${TILTS[k % TILTS.length]}deg`, '--d': props.allAtOnce ? k : 0 } as React.CSSProperties}>
                      <figure className="print comic-suspect">
                        <img src={asset(s.portrait)} alt="" draggable={false} />
                        <figcaption className="placard">
                          <span className="placard-name">{s.name}</span>
                          <span className="placard-role">{s.role}</span>
                        </figcaption>
                      </figure>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const src = asset(panel.image);
  return (
    <div className="comic-shot">
      {/* On a window wider than the picture, a blurred copy of it fills the sides. */}
      {!props.broken && <div className="comic-fill" style={{ backgroundImage: `url("${src}")` }} />}
      <div className="comic-frame">
        {props.broken ? (
          // The picture could not be had. The desk stands in, and the words carry the panel.
          <div className={`comic-desk comic-move-${index % 5}`} style={move} />
        ) : (
          <img
            className={`comic-art comic-move-${index % 5} ${loaded ? 'is-loaded' : ''}`}
            style={move}
            src={src}
            alt=""
            draggable={false}
            ref={(el) => void (el?.complete && el.naturalWidth > 0 && setLoaded(true))}
            onLoad={() => setLoaded(true)}
            onError={props.onBroken}
          />
        )}
      </div>
    </div>
  );
}

/** A swipe is a drag of at least this far across the screen, and plainly more across than up or down. */
const SWIPE_PX = 40;
const SWIPE_SLOPE = 1.5;

export function Comic({ caseId, panels, audio, script, doneLabel, onDone, exit, teller }: ComicProps) {
  const sound = useStore((s) => s.sound);
  const setSound = useStore((s) => s.setSound);
  const suspects = useMemo(() => caseById(caseId)?.suspects ?? [], [caseId]);
  const { lines, script: words } = useMemo(() => linesOf(panels, suspects.length), [panels, suspects]);

  const [still, setStill] = useState<Still>(FIRST);
  /** The pictures on screen: the current one on top and, during a dissolve, the one it is replacing underneath. */
  const [layers, setLayers] = useState([{ index: 0, shot: 0 }]);
  const [broken, setBroken] = useState<Record<string, true>>({});
  const [wordsHeight, setWordsHeight] = useState(0);

  const player = useRef<Player | null>(null);
  const pips = useRef<HTMLOListElement>(null);
  const wordsBox = useRef<HTMLDivElement>(null);
  const doneButton = useRef<HTMLButtonElement>(null);
  const done = useRef(onDone);
  done.current = onDone;
  const left = useRef(false);
  /** Where a finger (or the mouse) went down, while it may still turn out to be a swipe; and when the last swipe was. */
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const swipedAt = useRef(-Infinity); // never: a tap in the page's first moments is not the end of a swipe
  /** A press that may yet turn out to be a hold, and whether the comic is running fast because one did. */
  const hold = useRef<{ id: number; timer: ReturnType<typeof setTimeout> } | null>(null);
  const held = useRef(false);
  const stage = useRef<HTMLElement>(null);

  // The player lives as long as this comic is on screen. Leaving, by any road, hangs up on the narrator and stops the recording.
  useEffect(() => {
    const { sound: soundOn, input } = useStore.getState();
    // The automated tests can have the recording set aside, to try the live reading on a case that has one.
    const recorded = window.__noRecordings ? undefined : audio;
    const p = new Player({ caseId, panels, lines, words, audio: recorded, script, quiet: input === 'text', sound: soundOn }, setStill, (i, frac) => {
      const bar = pips.current?.children[i]?.firstElementChild as HTMLElement | null | undefined;
      if (bar) bar.style.transform = `scaleX(${frac.toFixed(4)})`;
    });
    player.current = p;
    p.start();
    return () => {
      p.destroy();
      player.current = null;
    };
    // A comic is played from the top once; a different one is a different component (give it a key).
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => player.current?.setSound(sound), [sound]);

  /** The press is over, or was never a hold. True if the comic had been running fast for it. */
  const endHold = (): boolean => {
    if (hold.current) clearTimeout(hold.current.timer);
    hold.current = null;
    if (!held.current) return false;
    held.current = false;
    player.current?.setRate(1);
    // Letting go ends in a click on whatever is underneath. That click is the end of the hold, not a tap.
    swipedAt.current = performance.now();
    return true;
  };
  // A hold also ends when the window is left: no finger or button is seen to come up then.
  useEffect(() => {
    const stop = () => void endHold();
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', stop);
      if (hold.current) clearTimeout(hold.current.timer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // A comic that is playing keeps the screen on: it can run for minutes with nobody touching the phone. Paused, or
  // played out and waiting for the player to go on, it lets the phone dim as it normally would.
  const playing = !still.paused && !still.finished;
  useEffect(() => (playing ? keepAwake() : undefined), [playing]);

  const leave = () => {
    if (left.current) return;
    left.current = true;
    player.current?.destroy();
    done.current();
  };
  const goBack = () => {
    if (left.current) return;
    left.current = true;
    player.current?.destroy();
    exit?.go();
  };

  // Dissolve: the new picture fades in over the old one, which is then taken away.
  useEffect(() => {
    setLayers((now) => (now[now.length - 1].shot === still.shot ? now : [now[now.length - 1], { index: still.index, shot: still.shot }]));
    const timer = setTimeout(() => setLayers((now) => now.slice(-1)), FADE_MS + 150);
    return () => clearTimeout(timer);
  }, [still.shot, still.index]);

  // Have the next picture ready before it is needed.
  useEffect(() => {
    const next = panels[still.index + 1];
    if (!next) return;
    for (const path of next.image === 'lineup' ? suspects.map((s) => s.portrait) : [next.image]) new Image().src = asset(path);
  }, [still.index, panels, suspects]);

  // Arrow keys and Space turn the pictures; P holds them. Once the comic has played out, the same keys (and Enter) move on.
  const readyNow = useRef(false);
  const byKeyboard = useRef(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      byKeyboard.current = true;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const onControl = Boolean((e.target as Element | null)?.closest?.('button, a, input, textarea, select'));
      const onward = e.key === 'ArrowRight' || (e.key === ' ' && !onControl);
      if (readyNow.current && (onward || (e.key === 'Enter' && !onControl))) {
        e.preventDefault();
        leave();
      } else if (onward) {
        e.preventDefault();
        player.current?.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        player.current?.prev();
      } else if (e.key.toLowerCase() === 'p' && !onControl) player.current?.togglePause();
    };
    const onPointer = () => void (byKeyboard.current = false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer, true);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // The suspects are laid out in the room the words leave them, whatever the words' length and the screen's size.
  useEffect(() => {
    const el = wordsBox.current;
    if (!el) return;
    const measure = () => setWordsHeight(el.offsetHeight);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const last = still.index === panels.length - 1;
  const ready = last && still.finished;
  readyNow.current = ready;
  // When the comic has played out, the way on is under the player's thumb; someone using the keyboard finds it under their keys.
  useEffect(() => {
    if (ready && byKeyboard.current) doneButton.current?.focus({ preventScroll: true });
  }, [ready]);

  // How many suspects are on the desk. The first line-up deals them out as the narration names them; a later one shows them all.
  const firstLineup = panels.findIndex((p) => p.image === 'lineup');
  const dealtNow = still.index === firstLineup && !ready ? (lines[still.index]?.marks ?? []).filter((mark) => still.said >= mark && still.said > 0).length : suspects.length;
  // A picture that is being dissolved away keeps the prints it had and the room it had, so it does not shift as it goes.
  const dealt = useRef<Record<number, number>>({});
  dealt.current[still.shot] = dealtNow;
  const room = useRef<Record<number, number>>({});
  room.current[still.shot] = wordsHeight;
  const isDealing = panels[still.index]?.image === 'lineup' && still.index === firstLineup;
  useEffect(() => {
    // Each print lands with the sound of a photograph put down on a desk.
    if (isDealing && dealtNow > 0 && !ready) play('paper');
  }, [isDealing, dealtNow, ready]);

  const panel = panels[still.index];
  if (!panel) return null;
  const line = lines[still.index];
  const noFocus = (e: React.MouseEvent) => e.preventDefault(); // a tap on the picture should not move keyboard focus onto it

  // A swipe turns the pictures as well, the way it does in a phone's stories: drag left for the next one, right for the one before.
  // It can start anywhere but on a control, and a second finger (a pinch) calls it off.
  // Kept down without moving, the press is a hold instead, and the comic runs fast until it is let go.
  const onDragStart = (e: React.PointerEvent) => {
    const onControl = Boolean((e.target as Element).closest('button:not(.comic-zone), a'));
    drag.current = e.isPrimary && e.button === 0 && !onControl ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
    endHold();
    if (!drag.current || still.paused || ready) return;
    const id = e.pointerId;
    const timer = setTimeout(() => {
      hold.current = null;
      if (drag.current?.id !== id) return;
      held.current = true;
      player.current?.setRate(FAST);
      // The press is followed wherever it goes, so that letting go is seen even off the picture.
      try {
        stage.current?.setPointerCapture(id);
      } catch {
        /* the pointer has already gone */
      }
    }, HOLD_MS);
    hold.current = { id, timer };
  };
  const onDragMove = (e: React.PointerEvent) => {
    const from = drag.current;
    if (!hold.current || !from || from.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - from.x, e.clientY - from.y) < HOLD_SLOP_PX) return;
    clearTimeout(hold.current.timer);
    hold.current = null;
  };
  const onDragEnd = (e: React.PointerEvent) => {
    const from = drag.current;
    drag.current = null;
    if (endHold()) return;
    if (!from || from.id !== e.pointerId) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < SWIPE_SLOPE * Math.abs(dy)) return;
    swipedAt.current = performance.now();
    byKeyboard.current = false;
    if (dx > 0) player.current?.prev();
    else if (ready) leave(); // past the end of a comic that has played out is the way on, as it is for the arrow key
    else player.current?.next();
  };
  // A drag with a mouse ends in a click on whatever it was let go over. That click is part of the swipe, not a tap.
  const afterSwipe = (e: React.MouseEvent) => {
    if (performance.now() - swipedAt.current > 400) return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <main
      ref={stage}
      className={`comic ${still.paused ? 'is-paused' : ''} ${still.fast ? 'is-fast' : ''}`}
      data-panel={still.index + 1}
      data-pace={still.pace}
      style={{ '--words': `${wordsHeight}px` } as React.CSSProperties}
      onPointerDown={onDragStart}
      onPointerMove={onDragMove}
      onPointerUp={onDragEnd}
      onPointerCancel={() => {
        drag.current = null;
        endHold();
      }}
      onClickCapture={afterSwipe}
      // A finger kept on the picture is a hold here, not a call for the browser's menu.
      onContextMenu={(e) => (drag.current || held.current) && e.preventDefault()}
    >
      <div className="comic-stage" aria-hidden="true">
        {layers.map((layer) => {
          const p = panels[layer.index];
          return (
            <Shot
              key={layer.shot}
              panel={p}
              index={layer.index}
              ms={lines[layer.index].ms}
              suspects={suspects}
              dealt={dealt.current[layer.shot] ?? suspects.length}
              allAtOnce={layer.index !== firstLineup}
              room={room.current[layer.shot] ?? wordsHeight}
              broken={Boolean(broken[p.image])}
              onBroken={() => setBroken((b) => ({ ...b, [p.image]: true }))}
            />
          );
        })}
      </div>
      <div className="comic-shade" aria-hidden="true" />

      {/* The left third of the picture goes back; the rest goes on. A swipe does the same from anywhere. */}
      <button className="comic-zone comic-zone-back" tabIndex={-1} aria-label="Back one picture" onMouseDown={noFocus} onClick={() => player.current?.prev()} />
      <button className="comic-zone comic-zone-next" tabIndex={-1} aria-label="Next picture" onMouseDown={noFocus} onClick={() => player.current?.next()} />

      <header className="comic-top">
        <ol className="comic-pips" ref={pips} aria-hidden="true">
          {panels.map((_, i) => (
            <li key={i}>
              <span style={i === still.index ? undefined : { transform: `scaleX(${i < still.index ? 1 : 0})` }} />
            </li>
          ))}
        </ol>
        <div className="comic-controls">
          {exit && (
            <button className="comic-chip comic-exit" aria-label={`Back to the ${exit.label.toLowerCase()}`} onClick={goBack}>
              <Icon name="back" />
              <span>{exit.label}</span>
            </button>
          )}
          <button className="comic-chip" aria-label={still.paused ? 'Play' : 'Pause'} onClick={() => player.current?.togglePause()}>
            <Icon name={still.paused ? 'play' : 'pause'} filled />
          </button>
          <button className="comic-chip" aria-label={sound ? 'Turn sound off' : 'Turn sound on'} onClick={() => setSound(!sound)}>
            <Icon name={sound ? 'sound' : 'soundOff'} />
          </button>
          {!ready && (
            <button className="comic-chip comic-skip" onClick={leave}>
              Skip
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 6l6 6-6 6M13 6l6 6-6 6" />
              </svg>
            </button>
          )}
        </div>
        {still.fast && (
          <p className="comic-fast" role="status">
            <span aria-hidden="true">{FAST}×</span>
            <span className="comic-sr">Playing at {FAST} times the speed</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
              <path d="M3 5.5v13l8.5-6.5zM12.5 5.5v13L21 12z" />
            </svg>
          </p>
        )}
      </header>

      <div className="comic-words" ref={wordsBox}>
        <p className="comic-caption" aria-hidden="true">
          <Typed key={still.shot} text={panel.caption} />
        </p>
        {/* A cold open told by somebody in the story says whose words these are. */}
        {teller && <p className="comic-teller typed" aria-hidden="true">{teller}</p>}
        {/* The narrator's line, so nothing is lost with the sound off. Each word lights as it is said. */}
        <p className="comic-say" aria-hidden="true">
          {line.shown.map((w, k) => (
            <span key={k} className={w.upTo <= still.said ? 'is-said' : ''}>{w.text} </span>
          ))}
        </p>
        <p className="comic-sr" role="status">
          Picture {still.index + 1} of {panels.length}. {panel.caption} {teller ? `${teller}: ` : ''}{panel.say}
        </p>
        {last && (
          <div className={`comic-done ${ready ? 'is-ready' : ''}`}>
            <button ref={doneButton} className="btn btn-lamp btn-large" onClick={leave}>{doneLabel}</button>
          </div>
        )}
      </div>
    </main>
  );
}
