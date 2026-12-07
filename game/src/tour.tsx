// The tour of the first case: the first time someone plays, Conan shows them round.
//
// It belongs to the first case and is given once. Before the case opens he
// introduces himself and settles how the detective will play (screens/Setup.tsx).
// After that he stops them once at each place they come to for the first time
// (the scene, the case file, the interrogation room, his own desk) and says
// what the things there are for and what they can say to him.
//
// While he is talking the place waits: its own voice line is not put up until
// he has finished, so there is never more than one voice, and a suspect never
// hears him. What he says is written here and shown on a slip of paper. Where
// the detective plays by voice with the sound on he also says it aloud. His
// lines are recorded (live/recorded.ts) and play at once; one that has not
// been recorded is a short reader's session in his voice, as at the gathering.
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CASES, PARTNER, PARTNER_FIRST, asset, partnerPortrait } from './cases';
import { type Spoken, speakLine } from './live/line';
import { playRecorded, preload, voiceKey } from './live/recorded';
import { useStore } from './store';
import './tour.css';

/** The case the tour is given in. */
export const TOUR_CASE = CASES[0].id;

/** The places Conan stops the detective, after the setup. */
export type Stop = 'scene' | 'file' | 'room' | 'partner';

/** Something that differs between a detective who speaks and one who types. */
type Either = string | { voice: string; text: string };

interface Step {
  id: string;
  /** What Conan says. Anything in double quotes is something the detective can say to him, and is set apart. */
  say: Either;
  /**
   * What he is talking about: one or more names that the screen gives its controls with `data-tour`.
   * The lamp goes on them. A step whose thing is not on the screen (a key this device does not have) is passed over.
   */
  target?: Either;
}

const STOPS: Record<Stop, Step[]> = {
  scene: [
    { id: 'scene.look', say: 'Here we are, boss! The room, exactly as it was found. Drag to look around.' },
    { id: 'scene.find', target: 'count', say: 'Anything that catches the light is worth a look! Tap it, and into the file it goes. The count is up here.' },
    { id: 'scene.where', target: 'where', say: "Lost? No shame in it! Press Where and I'll point." },
    {
      id: 'scene.ask',
      target: { voice: 'mute', text: 'say' },
      say: {
        voice: `Or just ask me! "${PARTNER_FIRST}, what's on the desk?" I'm listening the whole time, unless you press Mute.`,
        text: `Or ask me. Type it here: "What's on the desk?"`,
      },
    },
    {
      id: 'scene.keys',
      target: 'input file',
      say: {
        voice: "Type swaps your voice for the keyboard, if you can't talk. And Case file takes us back to the desk when you've seen enough.",
        text: "Speak swaps the keyboard for your voice. And Case file takes us back to the desk when you've seen enough.",
      },
    },
  ],
  file: [
    { id: 'file.suspects', target: 'suspects', say: "Ecco! Here they are, boss. Five people, five stories, and not one of them straight. Tap a face and I'll sit them down for you." },
    { id: 'file.exhibits', target: 'exhibits', say: 'Everything from the scene. Any of it can go on the table when a story needs testing.' },
    { id: 'file.notes', target: 'notes', say: "Your notes. What each of them claims goes down here by the clock, and whatever can't both be true gets a red ring." },
    { id: 'file.conan', target: 'conan', say: "And me! When you want to think it through, I'm right here, coffee in hand." },
    { id: 'file.gather', target: 'gather', say: 'And when you know who did it? Gather them all, and say it to their faces! One accusation a case, boss, so no hurry.' },
  ],
  room: [
    {
      id: 'room.talk',
      say: {
        voice: "Before you go in, boss! In there you just talk. Ask where they were, what they saw. They all lie a little. But press on something specific, and they crack.",
        text: "Before you go in, boss! In there you type your question and send it. Ask where they were, what they saw. They all lie a little. But press on something specific, and they crack.",
      },
    },
    { id: 'room.evidence', target: 'evidence', say: 'Evidence puts an exhibit on the table, or something another suspect told you.' },
    { id: 'room.transcript', target: 'transcript', say: "Transcript is every word said in there. Pin a line and it's in your notes." },
    {
      id: 'room.commands',
      target: 'leave',
      say: {
        voice: `And I'm right outside. Start with my name. "${PARTNER_FIRST}, note that" keeps the last answer. "${PARTNER_FIRST}, bring me the doctor" changes suspects. "${PARTNER_FIRST}, that's all" and we step out. Leave does the same.`,
        text: `And I'm right outside. Type my name first. "${PARTNER_FIRST}, note that" keeps the last answer. "${PARTNER_FIRST}, bring me the doctor" changes suspects. "${PARTNER_FIRST}, that's all" and we step out. Leave does the same.`,
      },
    },
  ],
  partner: [
    { id: 'partner.think', say: "My desk! Ask me what doesn't add up. I only know what you know, boss, but I have a very good nose for a hole in a story." },
    {
      id: 'partner.commands',
      say: `Or tell me what to do. "Bring me Mary." "Back to the case file." "Read me the briefing again." And when you're sure: "Let's bring the suspects in." That's the tour, boss! The rest is yours.`,
    },
  ],
};

/**
 * What he says during the setup, before the case opens (screens/Setup.tsx). The microphone has a line for each
 * thing it can be doing: not asked for yet, being asked for, open and waiting for a word, still waiting after a
 * while, heard, or refused.
 */
export const SETUP_LINES = {
  hello: 'Boss! There you are! Conan Christie, your partner. Allora: five people in this one, and every single one of them is lying about something. Wonderful, no? Before we go in, let me show you how we work.',
  how: "This is a talking job, boss! You ask your questions out loud, and they answer you, to your face. Can't talk where you are? Then you type. So, which will it be?",
  mic: {
    ask: 'Then I need to hear you! Your browser is about to ask whether this game may use the microphone. Say yes, boss. Trust me.',
    asking: 'Then I need to hear you! Your browser is about to ask whether this game may use the microphone. Say yes, boss. Trust me.',
    listening: 'Now say something. Anything at all.',
    quiet: "I can't hear you yet, boss. Speak up, or check which microphone the browser is using.",
    heard: 'Loud and clear, boss! Beautiful.',
    blocked: "It's blocked, boss. Allow the microphone for this site in the browser's settings and try again. Or type for now.",
  },
  keys: 'Two keys up here, on every screen. One turns the sound on or off. The other fills the whole screen with the game, which is how I like it.',
  keysOne: 'The key up here is on every screen. It turns the sound on or off.',
  roll: "First, how we got here. Sit back, it plays by itself! Tap the right of the picture to go on, the left to go back, and Skip is at the top if you're in a hurry. I'll be waiting at the scene.",
  ready: "That's all you need! Let's get to work, boss.",
} as const;

/** The setup is one stop as far as the record goes: done or not. */
const SETUP = 'setup';
const EVERYTHING = [SETUP, ...Object.values(STOPS).flatMap((steps) => steps.map((s) => s.id))];

// ---- The record: is the tour being given, and how far has it got ----

interface Tour {
  /** The tour is being given. Off once it has been finished or skipped, and for anyone who was playing before there was one. */
  on: boolean;
  /** What Conan has already said. */
  seen: string[];
  see: (id: string) => void;
  /** The detective would rather find their own way. */
  end: () => void;
  /** Asked for again from "How to play". */
  restart: () => void;
}

export const useTour = create<Tour>()(
  persist(
    (set) => ({
      // A first visit is one with nothing saved. Someone with cases already on the books knows their way round.
      on: Object.keys(useStore.getState().cases).length === 0,
      seen: [],
      see: (id) =>
        set((s) => {
          const seen = s.seen.includes(id) ? s.seen : [...s.seen, id];
          return { seen, on: s.on && !EVERYTHING.every((step) => seen.includes(step)) };
        }),
      end: () => set({ on: false }),
      restart: () => set({ on: true, seen: [] }),
    }),
    { name: 'five-liars.tour', partialize: (s) => ({ on: s.on, seen: s.seen }) },
  ),
);
// Whether this was a first visit is settled once and written down, so that it does not change with what is played next.
useTour.setState({});

/** True while Conan still has the setup to go through with the detective. */
export const useSetupDue = () => useTour((s) => s.on && !s.seen.includes(SETUP));
export const finishSetup = () => useTour.getState().see(SETUP);

/** True while Conan still has something to say at this place. The place holds its own voice line until he has. */
export function useTouring(stop: Stop, caseId: string): boolean {
  return useTour((s) => s.on && caseId === TOUR_CASE && STOPS[stop].some((step) => !s.seen.includes(step.id)));
}

const pick = (value: Either | undefined, typing: boolean) => (typeof value === 'object' ? (typing ? value.text : value.voice) : value);

/** What he says aloud at a stop: the lines as a detective who speaks is given them. A typist is not spoken to. */
const aloud = (stop: Stop) => STOPS[stop].map((step) => pick(step.say, false) ?? '');

/**
 * Every line of the tour that he can say aloud, in the order he comes to them: what there is to record. While the
 * microphone is open he keeps quiet, so the two lines for that are not among them.
 */
export function tourLines(): string[] {
  const { hello, how, mic, keys, keysOne, roll, ready } = SETUP_LINES;
  return [hello, how, mic.ask, mic.heard, mic.blocked, keys, keysOne, roll, ready, ...(Object.keys(STOPS) as Stop[]).flatMap(aloud)];
}

/** For the automated tests: the names his lines' recordings go by, so a test can stand in for them. */
(globalThis as { __tourKeys?: () => string[] }).__tourKeys = () => tourLines().map(voiceKey);

/** Has what he will say next fetched ahead of time (where it has been recorded), so he never keeps the detective waiting. */
export const readyVoice = (at: Stop | typeof SETUP) => preload(at === SETUP ? tourLines().slice(0, 9) : aloud(at));

// ---- His voice ----

/**
 * Has Conan say a line aloud while it is the one on screen, where the detective plays by voice and the sound is on.
 * A line that has been recorded is played at once. One that has not is said by a live session in his voice, which
 * takes a few seconds to come up. His loudness is written to `--voice` on the stage, so his picture can answer to it.
 */
export function useConanVoice(line: string, stage: RefObject<HTMLElement | null>): void {
  const sound = useStore((s) => s.sound);
  const input = useStore((s) => s.input);
  useEffect(() => {
    if (!line || !sound || input !== 'voice') return;
    let spoken: Spoken | undefined;
    let left = false;
    let live: ReturnType<typeof setTimeout> | undefined;
    const onLevel = (level: number) => stage.current?.style.setProperty('--voice', level.toFixed(3));
    // A moment for the words to arrive on the screen, and then he says them.
    const soon = setTimeout(() => {
      void playRecorded(line, { onLevel }).then((recorded) => {
        if (left) return recorded?.cancel();
        if (recorded) return void (spoken = recorded);
        // Not recorded. A beat more before a live session is asked for: someone tapping through does not call
        // him up for lines they never wait to hear.
        live = setTimeout(() => (spoken = speakLine({ caseId: TOUR_CASE, characterId: PARTNER, line, setting: 'tour' }, { onLevel })), 230);
      });
    }, 120);
    const leave = () => spoken?.cancel();
    window.addEventListener('pagehide', leave);
    return () => {
      left = true;
      clearTimeout(soon);
      clearTimeout(live);
      window.removeEventListener('pagehide', leave);
      spoken?.cancel();
      stage.current?.style.setProperty('--voice', '0');
    };
  }, [line, sound, input, stage]);
}

// ---- The lamp: finding the thing he is talking about ----

const EDGE = 12; // the least room, in pixels, left between the slip and the edge of the screen
const GAP = 16; // between the lamp and the slip

/** Everything on screen that carries one of these names. A control that is there but not shown (the phone's dock on a desk) does not count. */
function named(names: string): HTMLElement[] {
  return names
    .split(' ')
    .flatMap((name) => [...document.querySelectorAll<HTMLElement>(`[data-tour~="${name}"]`)])
    .filter((el) => el.getClientRects().length > 0);
}

interface Spot {
  /** Where the lamp falls. Null when he is not talking about any one thing. */
  lamp: { left: number; top: number; width: number; height: number } | null;
  /** Where the slip of paper goes. */
  slip: { left: number; top: number };
}

/** Where the lamp and the slip belong right now, given what he is talking about and how big the slip is (if there is one). */
function place(names: string | undefined, slip: HTMLElement | null): Spot {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = slip?.offsetWidth ?? 0;
  const h = slip?.offsetHeight ?? 0;
  const within = (value: number, least: number, most: number) => Math.max(least, Math.min(value, Math.max(least, most)));
  const found = names ? named(names) : [];
  if (!found.length) return { lamp: null, slip: { left: (vw - w) / 2, top: within((vh - h) * 0.6, EDGE, vh - h - EDGE) } };

  const boxes = found.map((el) => el.getBoundingClientRect());
  const pad = 6;
  const left = Math.max(4, Math.min(...boxes.map((b) => b.left)) - pad);
  const top = Math.max(4, Math.min(...boxes.map((b) => b.top)) - pad);
  const right = Math.min(vw - 4, Math.max(...boxes.map((b) => b.right)) + pad);
  const bottom = Math.min(vh - 4, Math.max(...boxes.map((b) => b.bottom)) + pad);
  const lamp = { left, top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };

  // The slip goes beside the thing, never over it if that can be helped: below, above, to its left, to its right.
  const across = within((left + right) / 2 - w / 2, EDGE, vw - w - EDGE);
  const down = within((top + bottom) / 2 - h / 2, EDGE, vh - h - EDGE);
  if (bottom + GAP + h <= vh - EDGE) return { lamp, slip: { left: across, top: bottom + GAP } };
  if (top - GAP - h >= EDGE) return { lamp, slip: { left: across, top: top - GAP - h } };
  if (left - GAP - w >= EDGE) return { lamp, slip: { left: left - GAP - w, top: down } };
  if (right + GAP + w <= vw - EDGE) return { lamp, slip: { left: right + GAP, top: down } };
  // No room anywhere beside it: the slip takes the end of the screen the thing is furthest from.
  return { lamp, slip: { left: across, top: (top + bottom) / 2 > vh / 2 ? EDGE : vh - h - EDGE } };
}

/**
 * Keeps the lamp on the thing and the slip beside it, wherever the page moves them. `step` says which line this is
 * for, so that two lines about the same thing are still looked up afresh. `missing` is called if the thing named is
 * not on the screen at all.
 */
export function useSpot(step: string, names: string | undefined, slip?: RefObject<HTMLElement | null>, missing?: () => void): Spot | null {
  const [spot, setSpot] = useState<Spot | null>(null);
  const gone = useRef(missing);
  gone.current = missing;
  useLayoutEffect(() => {
    setSpot(null);
    const first = names ? named(names)[0] : undefined;
    if (names && !first) return void gone.current?.();
    if (first) {
      // Brought into view once. After that the page is left where the reader puts it.
      const box = first.getBoundingClientRect();
      if (box.top < 72 || box.bottom > window.innerHeight - 72) first.scrollIntoView({ block: box.height > window.innerHeight * 0.7 ? 'start' : 'center', behavior: 'instant' });
    }
    let frame = 0;
    let last = '';
    const follow = () => {
      frame = requestAnimationFrame(follow);
      if (slip && !slip.current) return;
      const next = place(names, slip?.current ?? null);
      const key = JSON.stringify(next, (_k, v) => (typeof v === 'number' ? Math.round(v) : v));
      if (key === last) return;
      last = key;
      setSpot(next);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [step, names, slip]);
  return spot;
}

/** The lamp itself: everything else on the screen falls into shadow. With nothing to light, the whole screen dims. */
export function Lamp({ spot }: { spot: Spot | null }) {
  return (
    <>
      {/* Whatever is pressed while he is talking is not meant for the screen behind. */}
      <div className={`tour-shade ${spot?.lamp ? '' : 'is-dim'}`} />
      {spot?.lamp && <div className="tour-lamp" style={spot.lamp} />}
    </>
  );
}

/** His words, with anything the detective can say to him set apart, as if run over with a marker. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/("[^"]+")/).map((part, i) =>
        part.startsWith('"') ? (
          <q key={i} className="tour-cue">
            {part.slice(1, -1)}
          </q>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** While he has the floor, nothing behind him can be pressed or tabbed to. */
function useFloor(): void {
  useEffect(() => {
    const root = document.getElementById('root');
    root?.setAttribute('inert', '');
    return () => root?.removeAttribute('inert');
  }, []);
}

// ---- Conan at a stop ----

/** Conan stopping the detective at a place they have come to for the first time. Shown by the place itself while `useTouring` says so. */
export function Coach({ stop }: { stop: Stop }) {
  const seen = useTour((s) => s.seen);
  const see = useTour((s) => s.see);
  const end = useTour((s) => s.end);
  const typing = useStore((s) => s.input === 'text');
  const steps = STOPS[stop];
  const at = steps.findIndex((s) => !seen.includes(s.id));
  const step = steps[at];
  const line = step ? (pick(step.say, typing) ?? '') : '';

  const stage = useRef<HTMLDivElement>(null);
  const slip = useRef<HTMLElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  // A step about something this screen does not have is passed over without a word.
  const spot = useSpot(step?.id ?? '', step && pick(step.target, typing), slip, () => step && see(step.id));
  useConanVoice(spot ? line : '', stage);
  useEffect(() => readyVoice(stop), [stop]);
  useFloor();
  // When he has finished, the page is put back where it was, not left wherever his last point happened to be.
  useEffect(() => {
    const top = window.scrollY;
    return () => window.scrollTo({ top, behavior: 'instant' });
  }, []);
  // The way on is under the finger, or the Enter key, at every step. It can take the focus only once the slip is showing.
  const placed = Boolean(spot);
  useEffect(() => {
    if (placed) next.current?.focus({ preventScroll: true });
  }, [step?.id, placed]);

  if (!step) return null;
  return createPortal(
    <div className="tour" ref={stage} role="dialog" aria-modal="true" aria-label={`${PARTNER_FIRST} shows you round`} aria-describedby="tour-line">
      <Lamp spot={spot} />
      <section className={`tour-slip sheet ${spot ? 'is-placed' : ''}`} ref={slip} style={spot?.slip} key={step.id}>
        <img className="tour-face" src={asset(partnerPortrait(TOUR_CASE))} alt="" />
        <div className="tour-words">
          <p className="typed-label">{PARTNER_FIRST}</p>
          <p className="tour-line" id="tour-line">
            <Words text={line} />
          </p>
        </div>
        <footer className="tour-foot">
          <button className="link" onClick={end}>Skip the tour</button>
          <span className="tour-count typed" aria-label={`Step ${at + 1} of ${steps.length}`}>
            {at + 1} of {steps.length}
          </span>
          <button className="btn btn-ink" ref={next} onClick={() => see(step.id)}>
            {at === steps.length - 1 ? 'Got it' : 'Next'}
          </button>
        </footer>
      </section>
    </div>,
    document.body,
  );
}
