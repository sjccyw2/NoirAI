import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MOCK, api } from '../api';
import { asset, caseById, scenesOf, walkerOf } from '../cases';
import { LiveSession, type LiveStatus } from '../live/session';
import { type Pano, canTilt, createPano } from '../pano';
import type { Hotspot, SceneWalk, Turn } from '../shared';
import { play } from '../sound';
import { type LogLine, pathOf, useStore } from '../store';
import { Coach, useTouring } from '../tour';
import { Corner, Icon, Key } from '../ui';
import '../scene.css';

declare global {
  interface Window {
    /** Mock mode: the panorama on screen, and the way to make another, for the automated walk to check. */
    __pano?: Pano;
    __createPano?: typeof createPano;
  }
}

const NONE: number[] = [];
/** What Conan says when the last exhibit has been found. `a` is what the one walking the scene calls the detective. */
const DONE = (a: string) => `That's everything, ${a}. Let's open the case file.`;
/** What he says when asked where to look. */
const OVER_HERE = (a: string) => `Try over here, ${a}.`;
/** How long without a find before the "Where?" key lights up. */
const NUDGE_MS = 20_000;

let counter = 0;
const uid = () => `${Date.now().toString(36)}s${(counter++).toString(36)}`;

/** A label that already says whose or which: "The surgeon's report", "His phone". */
const DETERMINED = /^(the|a|an|his|her|their|its|this|that|these|those)\s/i;
/** The first letter in lower case, unless the word is written in capitals ("USB drive"). */
const lower = (label: string) => (/^[A-Z][^A-Z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label);
/** "Brandy glass" becomes "the brandy glass"; "The surgeon's report" and "His phone" keep their own first word. */
const named = (label: string) => (DETERMINED.test(label) ? lower(label) : `the ${lower(label)}`);

// What Conan says aloud when the detective taps something: its name and a word or two, no more. The exhibit's
// card carries what he makes of it, to be read; he says all of that aloud only when he is asked about it aloud.
// Nothing here says more about one exhibit than another, so a remark is never a hint.
const REMARKS: Record<string, string[]> = {
  en: [
    "That's interesting.",
    'Good eye, boss.',
    'Hm. Worth a closer look.',
    'Now that is interesting.',
    'Ah, I wondered about that.',
    'Well spotted, boss.',
    'Ecco. Into the file.',
    'Allora, have a good look.',
  ],
  yue: ['有啲意思。', '好眼力，阿頭。', '嗯，值得留意。', '呢樣嘢幾有趣喎。', '阿頭，睇真啲。', '記低佢先。'],
  zh: ['有点意思。', '好眼力，头儿。', '嗯，值得留意。', '这个有意思。', '头儿，您仔细看看。', '先记下来。'],
};
// A last case's guide is not Conan: she has her own words in the lines written for her, and none of his here. She
// calls the detective by her own word for them (Scenario.guide.address).
const GUIDE_REMARKS: Record<string, (a: string) => string[]> = {
  en: (a) => ["That's interesting.", `Good eye, ${a}.`, 'Hm. Worth a closer look.', 'Now that is interesting.', 'Ah, I wondered about that.', `Well spotted, ${a}.`, 'Have a good look.', 'Into the file with it.'],
  yue: () => ['有啲意思。', '好眼力。', '嗯，值得留意。', '呢樣嘢幾有趣喎。', '睇真啲。', '記低佢先。'],
  zh: () => ['有点意思。', '好眼力。', '嗯，值得留意。', '这个有意思。', '您仔细看看。', '先记下来。'],
};

/** The `n`th remark of a walk about an exhibit: "The brandy glass? That's interesting." Conan's, or with `guide` set a guide's. */
function remark(label: string, language: string, n: number, guide?: string): string {
  const lines = guide === undefined ? (REMARKS[language] ?? REMARKS.en) : (GUIDE_REMARKS[language] ?? GUIDE_REMARKS.en)(guide);
  const english = guide === undefined ? lines === REMARKS.en : !GUIDE_REMARKS[language] || language === 'en';
  const line = lines[n % lines.length];
  if (!english) return `${label}？${line}`;
  const name = named(label);
  return `${name[0].toUpperCase()}${name.slice(1)}? ${line}`;
}

/**
 * Spoken captions are film subtitles: when Conan says several things in a row, only the last few
 * sentences stay on screen, never a wall of text over the room.
 */
function latest(text: string, room = 190): string {
  if (text.length <= room) return text;
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [text];
  let kept = sentences.pop() ?? '';
  while (sentences.length && kept.length + sentences[sentences.length - 1].length <= room) kept = sentences.pop() + kept;
  return kept.trim();
}

/** Degrees between two directions. */
function apart(a: { yaw: number; pitch: number }, b: { yaw: number; pitch: number }): number {
  const r = Math.PI / 180;
  const cos = Math.sin(a.pitch * r) * Math.sin(b.pitch * r) + Math.cos(a.pitch * r) * Math.cos(b.pitch * r) * Math.cos((a.yaw - b.yaw) * r);
  return Math.acos(Math.min(1, Math.max(-1, cos))) / r;
}

/** The crime scene, walked with the partner. A case without one goes straight to its file. */
/** About how far into a tag its punched hole is, in pixels: the tag hangs from the thing by it (0.66rem). */
const HOLE = 10.5;
/** A marker counts as on the screen until it is this many pixels past the edge, which leaves room for its glow and shadow. */
const EDGE = 8;

export function Scene({ caseId, at = 0 }: { caseId: string; at?: number }) {
  const scenes = useMemo(() => scenesOf(caseById(caseId)), [caseId]);
  const scene = scenes[at];
  useEffect(() => {
    if (scene) return;
    // A place the case does not have: its first one, or the case file if there is nowhere to walk.
    useStore.getState().replace(scenes.length ? { name: 'scene', caseId } : { name: 'board', caseId });
  }, [scene, scenes, caseId]);
  return scene ? <Walk key={`${caseId}/${at}`} caseId={caseId} at={at} scenes={scenes} /> : null;
}

/** The place after this one that still has something to find, going round; null when every other place is done. */
function nextPlace(scenes: SceneWalk[], at: number, found: number[]): number | null {
  for (let step = 1; step < scenes.length; step++) {
    const i = (at + step) % scenes.length;
    if (scenes[i].hotspots.some((h) => !found.includes(h.clue))) return i;
  }
  return null;
}

/** What Conan says when the last exhibit of a place has been found: on to the next place, or to the case file. */
function lastWord(scenes: SceneWalk[], at: number, found: number[], a: string): string {
  const next = nextPlace(scenes, at, found);
  return next === null ? DONE(a) : `That's everything here, ${a}. On to ${named(scenes[next].name ?? 'The next room')}.`;
}

function Walk({ caseId, at, scenes }: { caseId: string; at: number; scenes: SceneWalk[] }) {
  const scene = scenes[at];
  const up = useStore((s) => s.up);
  const replace = useStore((s) => s.replace);
  const patchCase = useStore((s) => s.patchCase);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const found = useStore((s) => s.cases[caseId]?.found) ?? NONE;

  const spots = scene.hotspots;
  const language = caseById(caseId)?.language ?? 'en';
  // Who walks it with the detective: Conan, or in a last case its guide.
  const walker = useMemo(() => walkerOf(caseId), [caseId]);
  const guide = caseById(caseId)?.guide ? walker.address : undefined;
  const count = spots.filter((h) => found.includes(h.clue)).length;
  const done = count === spots.length;
  /** The place to go on to from here, if another still has something to find. */
  const next = nextPlace(scenes, at, found);

  /** The exhibit whose card is open. */
  const [open, setOpen] = useState<number | null>(null);
  const [caption, setCaption] = useState(done ? lastWord(scenes, at, found, walker.address) : scene.greeting);
  /** What the detective is saying, or has just asked. */
  const [heard, setHeard] = useState('');
  const [thinking, setThinking] = useState(false);
  const [muted, setMuted] = useState(false);
  /** The voice line did not open: carry on in writing. */
  const [fallback, setFallback] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState('');
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [nudges, setNudges] = useState(0);
  /** The hotspot Conan has just pointed out. */
  const [called, setCalled] = useState<number | null>(null);
  const [tilting, setTilting] = useState(false);
  const [note, setNote] = useState('');
  const tiltable = useMemo(canTilt, []);
  const typing = input === 'text' || fallback;
  // The first time at the first scene, Conan says what the keys are for before the walk begins.
  const touring = useTouring('scene', caseId);

  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pano = useRef<Pano | null>(null);
  const marks = useRef(new Map<number, HTMLButtonElement>());
  const card = useRef<HTMLElement>(null);
  const session = useRef<LiveSession | null>(null);
  /** True while Conan can be made to speak. */
  const speaking = useRef(false);
  /** A question has been put aloud and his answer is still to come. */
  const awaiting = useRef(false);
  /** He still has to say that everything has been found. */
  const owed = useRef(false);
  /** The last exhibit he was asked to speak about, and when: tapping the same tag again and again does not make him repeat himself. */
  const lastSaid = useRef({ clue: -1, at: 0 });
  /** How many exhibits he has remarked on this walk, so that he does not say the same thing twice running. */
  const remarks = useRef(0);
  const press = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  // ---- The panorama ----

  /** Puts each marker where its place in the picture is on screen right now. */
  const place = useCallback(() => {
    const p = pano.current;
    const box = canvas.current;
    if (!p || !box) return;
    const width = box.clientWidth;
    const height = box.clientHeight;
    // Measured before anything is moved, so that the page is laid out once a frame and not once a marker.
    const sized = spots.map((h) => {
      const el = marks.current.get(h.clue);
      return el ? { h, el, w: el.offsetWidth, tall: el.offsetHeight, found: el.classList.contains('is-found') } : null;
    });
    for (const mark of sized) {
      if (!mark) continue;
      const { h, el, w, tall, found } = mark;
      const at = p.project(h.yaw, h.pitch);
      // A glint sits on the thing itself. A tag hangs beside it by its punched hole, so the thing can still be seen.
      // A marker is out of view once the whole of it is past the edge, not when its place in the picture is: a tag
      // is carried off the screen, never taken away while half of it still shows.
      const left = found ? HOLE : w / 2;
      const on = at.x + (w - left) > -EDGE && at.x - left < width + EDGE && at.y + tall / 2 > -EDGE && at.y - tall / 2 < height + EDGE;
      el.classList.toggle('is-off', !on);
      // A marker out of view waits, unseen, in the middle of the screen, so that reaching it with the Tab key never scrolls the page.
      const hang = found ? 'translate(-0.66rem, -50%)' : 'translate(-50%, -50%)';
      el.style.transform = on ? `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0) ${hang}` : 'translate3d(50vw, 40vh, 0) translate(-50%, -50%)';
    }
  }, [spots]);

  useEffect(() => {
    if (!canvas.current) return;
    const p = createPano(canvas.current, {
      src: asset(scene.panorama),
      hspan: scene.hspan,
      vspan: scene.vspan,
      yaw: scene.start.yaw,
      pitch: scene.start.pitch,
      webgl: MOCK && new URLSearchParams(location.search).has('flat') ? false : undefined,
    });
    pano.current = p;
    const stop = p.onChange(place);
    place();
    let current = true;
    // The markers appear with the picture, or without it if it cannot be had.
    void p.ready.catch(() => undefined).then(() => {
      if (!current) return;
      setReady(true);
      // The close-up photographs are fetched now, so a card opens with its picture already there.
      for (const h of spots) new Image().src = asset(h.photo);
    });
    if (MOCK) {
      window.__pano = p;
      window.__createPano = createPano;
    }
    return () => {
      current = false;
      stop();
      p.destroy();
      pano.current = null;
      if (window.__pano === p) delete window.__pano;
    };
  }, [scene, spots, place]);

  useLayoutEffect(place, [place, found, open]);

  // ---- Finding things ----

  const reveal = useCallback(
    (clue: number, by: 'tap' | 'ask') => {
      const spot = spots.find((h) => h.clue === clue);
      if (!spot) return;
      const before = useStore.getState().caseState(caseId).found ?? [];
      const fresh = !before.includes(clue);
      const after = fresh ? [...before, clue] : before;
      const complete = fresh && spots.every((h) => after.includes(h.clue));
      const word = lastWord(scenes, at, after, walker.address);
      if (fresh) {
        patchCase(caseId, (c) => ({ ...c, found: [...new Set([...(c.found ?? []), clue])].sort((a, b) => a - b) }));
        play('pin');
        if (complete) play('reveal', 0.6);
      } else play('paper');
      setOpen(clue);
      setCalled(null);
      setTouched(true);
      if (by === 'tap') {
        // Aloud, Conan names it and says a word or two; what he makes of it is on the card, to be read. He goes
        // through an exhibit aloud only when he is asked about it aloud.
        if (speaking.current) {
          const again = lastSaid.current.clue === clue && Date.now() - lastSaid.current.at < 12_000;
          lastSaid.current = { clue, at: Date.now() };
          if (!again) session.current?.direct(`The detective is looking at ${named(spot.label)}. Say exactly: <say>${remark(spot.label, language, remarks.current++, guide)}${complete ? ` ${word}` : ''}</say>`);
        } else if (complete) setCaption(word);
      } else if (complete) {
        // He is already answering the question; the last word waits until he has finished.
        if (speaking.current) owed.current = true;
        else setCaption(word);
      }
    },
    [caseId, patchCase, spots, scenes, at, language],
  );

  const shown = open === null ? undefined : spots.find((h) => h.clue === open);

  // When a card opens, the camera turns so that the thing itself sits in the part of the picture the card leaves clear.
  useLayoutEffect(() => {
    const el = card.current;
    const frame = stage.current;
    if (!shown || !el || !frame) return;
    const w = frame.clientWidth;
    const h = frame.clientHeight;
    const across = el.offsetWidth > w * 0.8; // a sheet across the bottom of a phone, or a card at the side
    const anchor = across ? { x: 0.5, y: Math.max(0.18, (64 + el.offsetTop) / 2 / h) } : { x: Math.max(0.2, el.offsetLeft / 2 / w), y: 0.5 };
    pano.current?.lookAt(shown.yaw, shown.pitch, undefined, anchor);
    el.focus({ preventScroll: true });
  }, [shown]);

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  // Nobody should be stuck: after a while without a find, the "Where?" key lights up. It never moves the camera by itself.
  useEffect(() => {
    setNudge(false);
    if (done) return;
    const t = setTimeout(() => setNudge(true), NUDGE_MS);
    return () => clearTimeout(t);
  }, [count, done, nudges]);

  useEffect(() => {
    if (called === null) return;
    const t = setTimeout(() => setCalled(null), 4000);
    return () => clearTimeout(t);
  }, [called]);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(''), 6000);
    return () => clearTimeout(t);
  }, [note]);

  // ---- Conan ----

  const record = useCallback(
    (role: LogLine['role'], text: string) =>
      patchCase(caseId, (c) => {
        const line = { id: uid(), role, text };
        // Each place keeps its own record: a question in one room is no part of the talk in another.
        if (!at) return { ...c, sceneLog: [...(c.sceneLog ?? []), line].slice(-80) };
        return { ...c, sceneLogs: { ...c.sceneLogs, [at]: [...(c.sceneLogs?.[at] ?? []), line].slice(-80) } };
      }),
    [caseId, patchCase, at],
  );

  /** Asks the Worker what a question was about. The history is what was said before it. */
  const consult = useCallback(
    (question: string) => {
      const state = useStore.getState().caseState(caseId);
      const log = (at ? state.sceneLogs?.[at] : state.sceneLog) ?? [];
      const history = log.slice(-12).map((l): Turn => ({ role: l.role === 'assistant' ? 'assistant' : 'user', text: l.text }));
      return api.scene({ caseId, ...(at ? { scene: at } : {}), question, found: state.found ?? [], history });
    },
    [caseId, at],
  );

  /** Has Conan say a line of the game's: aloud if he can, otherwise as his caption. */
  const tell = useCallback((line: string) => {
    if (speaking.current) session.current?.direct(`Say exactly: <say>${line}</say>`);
    else setCaption(line);
  }, []);

  // The voice line: Conan is with the detective for the whole walk, and greets them himself when it opens.
  useEffect(() => {
    // While he is showing the detective round, the line waits: one voice at a time.
    if (typing || touring) return;
    let current = true;
    const conversation = new LiveSession(
      { caseId, characterId: walker.id, mode: 'scene', ...(at ? { scene: at } : {}) },
      {
        onStatus: (status: LiveStatus) => {
          if (!current) return;
          if (status === 'live' || status === 'standby') speaking.current = true;
          if (status === 'closed' || status === 'error') {
            // No microphone, no server, or the line dropped: the walk carries on in writing.
            speaking.current = false;
            setFallback(true);
            setThinking(false);
            setHeard('');
            if (status === 'error') setNote(`No voice line here. You can type to ${walker.first} instead.`);
          }
        },
        onCaption: (speaker, text) => {
          if (!current) return;
          if (speaker === 'user') setHeard(text);
          else if (text) setCaption(latest(text));
        },
        onTurn: (speaker, text) => {
          if (speaker === 'user') {
            const asked = consult(text); // before the question joins the record, so it is not its own history
            record('user', text);
            if (!current) return;
            setHeard('');
            awaiting.current = true;
            // Conan answers aloud by himself; the Worker is only asked which exhibit, if any, the question was about.
            asked.then((res) => current && res.clue !== null && reveal(res.clue, 'ask')).catch(() => undefined);
          } else {
            if (awaiting.current) record('assistant', text);
            awaiting.current = false;
            if (!current) return;
            const word = lastWord(scenes, at, useStore.getState().caseState(caseId).found ?? [], walker.address);
            if (owed.current) {
              owed.current = false;
              conversation.direct(`Say exactly: <say>${word}</say>`);
            } else if (text.endsWith(word)) setCaption(word);
          }
        },
        onThinking: (on) => current && setThinking(on),
        onLevel: (level) => current && stage.current?.style.setProperty('--voice', level.toFixed(3)),
      },
    );
    session.current = conversation;
    setMuted(false);
    void conversation.start();
    const leave = () => void conversation.close();
    window.addEventListener('pagehide', leave);
    return () => {
      current = false;
      speaking.current = false;
      awaiting.current = false;
      owed.current = false;
      session.current = null;
      stage.current?.style.setProperty('--voice', '0');
      window.removeEventListener('pagehide', leave);
      void conversation.close();
    };
  }, [typing, touring, attempt, caseId, at, scenes, consult, record, reveal]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const said = draft.trim();
    if (!said || (typing && thinking)) return;
    setDraft('');
    if (!typing) return session.current?.say(said); // mock voice: the box stands in for the microphone
    setOpen(null);
    setHeard(said);
    setThinking(true);
    const asked = consult(said);
    record('user', said);
    try {
      const res = await asked;
      record('assistant', res.reply);
      setCaption(res.reply);
      if (res.clue !== null) reveal(res.clue, 'ask');
    } catch {
      setCaption(`I lost that, ${walker.address}. Ask me again.`);
    } finally {
      setThinking(false);
      setHeard('');
    }
  }

  // ---- Keys ----

  // The scene belongs to the case file: every way out of it goes there, whether this is the first walk or the fifth.
  const toFile = () => up({ name: 'board', caseId });
  // From one place to another the walk goes on in place of this screen: the way back is still the case file.
  const toPlace = (i: number) => replace(i ? { name: 'scene', caseId, at: i } : { name: 'scene', caseId });

  function where() {
    const p = pano.current;
    if (!p) return;
    setNudges((n) => n + 1);
    const rest = spots.filter((h) => !found.includes(h.clue));
    if (rest.length === 0) return tell(lastWord(scenes, at, found, walker.address));
    const view = p.view();
    const nearest = rest.reduce((a, b) => (apart(view, a) <= apart(view, b) ? a : b));
    setOpen(null);
    setCalled(nearest.clue);
    setTouched(true);
    p.lookAt(nearest.yaw, nearest.pitch);
    tell(OVER_HERE(walker.address));
  }

  async function toggleTilt() {
    const on = (await pano.current?.tilt(!tilting)) ?? false;
    setTilting(on);
    if (!tilting && !on) setNote('This device cannot tilt to look. Drag instead.');
  }

  function switchInput() {
    if (typing) {
      setFallback(false);
      setInput('voice');
      setAttempt((a) => a + 1);
    } else setInput('text');
  }

  // A tap on the picture (not a drag across it) puts the card down.
  const onPress = (e: React.PointerEvent) => {
    press.current = { x: e.clientX, y: e.clientY };
    setTouched(true);
  };
  const onRelease = (e: React.PointerEvent) => {
    const from = press.current;
    press.current = null;
    if (from && open !== null && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 8) close();
  };

  // A drag that happens to begin on a marker still looks around: once the finger has moved, the gesture is
  // handed to the panorama, which takes the pointer over, and the marker is not pressed.
  const grip = useRef<{ id: number; x: number; y: number } | null>(null);
  const handed = useRef(false);
  const onMarkDown = (e: React.PointerEvent) => {
    const mark = (e.target as Element).closest('.mark');
    if (!mark || (e.pointerType === 'mouse' && e.button !== 0)) return;
    handed.current = false;
    grip.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try {
      mark.setPointerCapture(e.pointerId); // so the marker keeps hearing about a mouse that slides off it
    } catch {
      /* the pointer has already gone */
    }
  };
  const onMarkMove = (e: React.PointerEvent) => {
    const from = grip.current;
    if (!from || from.id !== e.pointerId || !canvas.current || Math.hypot(e.clientX - from.x, e.clientY - from.y) < 8) return;
    grip.current = null;
    handed.current = true;
    setTouched(true);
    canvas.current.dispatchEvent(new PointerEvent('pointerdown', { pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, button: 0, buttons: 1, clientX: e.clientX, clientY: e.clientY }));
  };
  const onMarkUp = () => void (grip.current = null);

  // On a phone the keyboard covers the bottom of the screen; the words and the box ride up above it.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const lift = () => {
      // Only while something is being typed, and not when the page has merely been pinched larger.
      const writing = document.activeElement instanceof HTMLInputElement && vv.scale < 1.01;
      stage.current?.style.setProperty('--keyboard', `${writing ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop).toFixed(0) : 0}px`);
    };
    lift();
    vv.addEventListener('resize', lift);
    vv.addEventListener('scroll', lift);
    window.addEventListener('focusin', lift);
    window.addEventListener('focusout', lift);
    return () => {
      vv.removeEventListener('resize', lift);
      vv.removeEventListener('scroll', lift);
      window.removeEventListener('focusin', lift);
      window.removeEventListener('focusout', lift);
    };
  }, []);

  const number = (h: Hotspot) => h.clue + 1;
  // While a card is open, Conan's caption is not shown if it is only him saying what the card says.
  const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const echo = (() => {
    if (!shown) return false;
    const line = plain(shown.line);
    // He may have said "Try over here" in the same breath, just before.
    const said = plain(caption).replace(new RegExp(`^${plain(OVER_HERE(walker.address))} ?`), '');
    return line.startsWith(said) || said.includes(line.slice(0, 32));
  })();

  return (
    <main className={`walk${ready ? ' is-ready' : ''}${shown ? ' is-carded' : ''}${scenes.length > 1 ? ' has-places' : ''}`} ref={stage}>
      <canvas
        ref={canvas}
        className="walk-pano"
        tabIndex={0}
        role="application"
        aria-label="The scene. Drag to look around, or use the arrow keys."
        onPointerDown={onPress}
        onPointerUp={onRelease}
        onKeyDown={() => setTouched(true)}
      />
      <div className="walk-shade" aria-hidden="true" />

      <div
        className="walk-marks"
        onPointerDown={onMarkDown}
        onPointerMove={onMarkMove}
        onPointerUp={onMarkUp}
        onPointerCancel={onMarkUp}
        onWheel={(e) => pano.current?.zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0012)))}
      >
        {spots.map((h) => {
          const got = found.includes(h.clue);
          return (
            <button
              key={h.clue}
              ref={(el) => void (el ? marks.current.set(h.clue, el) : marks.current.delete(h.clue))}
              className={`mark is-off${got ? ' is-found' : ''}${open === h.clue ? ' is-open' : ''}${called === h.clue ? ' is-called' : ''}`}
              data-clue={h.clue}
              style={{ '--wait': `${(h.clue % 5) * -0.55}s` } as React.CSSProperties}
              aria-label={got ? `Exhibit ${number(h)}: ${h.label}` : 'Something to examine'}
              onClick={(e) => {
                if (handed.current) return void (handed.current = false); // that was a drag, not a press
                opener.current = e.currentTarget;
                reveal(h.clue, 'tap');
              }}
              // Reached with the Tab key while out of view, the camera turns to it.
              onFocus={(e) => e.currentTarget.classList.contains('is-off') && e.currentTarget.matches(':focus-visible') && pano.current?.lookAt(h.yaw, h.pitch)}
            >
              {got ? <span className="mark-tag">Exhibit {number(h)}</span> : <span className="mark-glint" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <header className="walk-top">
        <button className="btn btn-quiet walk-back" aria-label="Back to the case file" onClick={toFile}><Icon name="back" /><span>Case file</span></button>
        <p className="walk-count" role="status" data-tour="count">
          <b>{count} of {spots.length}</b> exhibits found
        </p>
        <Corner />
      </header>

      {/* A case with more than one place: each is a step away, and shows how much of it has been found. */}
      {scenes.length > 1 && (
        <nav className="walk-places" aria-label="Places to see">
          {scenes.map((place, i) => {
            const got = place.hotspots.filter((h) => found.includes(h.clue)).length;
            return (
              <button key={i} className="walk-place" aria-current={i === at ? 'true' : undefined} disabled={i === at} onClick={() => toPlace(i)}>
                {place.name ?? `Place ${i + 1}`}
                <b aria-label={`${got} of ${place.hotspots.length} found`}>{got}/{place.hotspots.length}</b>
              </button>
            );
          })}
        </nav>
      )}

      {ready && !touched && <p className="walk-hint typed" aria-hidden="true">Drag to look around</p>}

      <footer className="walk-foot">
        <div className="walk-partner">
          <img className="walk-face" src={asset(walker.portrait)} alt="" />
          <div className="walk-words" aria-live="polite">
            <p className="walk-name">
              {walker.first}
              {thinking && <span className="walk-thinking" aria-label="thinking"> . . .</span>}
            </p>
            {heard && <p className="subtitle subtitle-you">{heard}</p>}
            {!echo && <p className="subtitle walk-line">{caption}</p>}
          </div>
        </div>

        {done &&
          (next === null ? (
            <button className="btn btn-lamp btn-large walk-on" onClick={toFile}>Open the case file</button>
          ) : (
            <button className="btn btn-lamp btn-large walk-on" onClick={() => toPlace(next)}>Go to {named(scenes[next].name ?? 'The next room')}</button>
          ))}

        {(typing || MOCK) && (
          <form className="say walk-say" onSubmit={submit} data-tour="say">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={typing ? `Ask ${walker.first} about anything here` : 'Mock mode: type what you would say'}
              aria-label={typing ? `Ask ${walker.first}` : 'Say (mock mode)'}
              enterKeyHint="send"
            />
            {typing && <button className="btn btn-lamp" type="submit" disabled={thinking || !draft.trim()}>Ask</button>}
          </form>
        )}

        <div className="dock walk-dock">
          {!typing && (
            <Key tour="mute" icon={muted ? 'micOff' : 'mic'} label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Turn microphone on' : 'Mute microphone'} on={muted} onClick={() => { session.current?.setMuted(!muted); setMuted(!muted); }} />
          )}
          <span className={`walk-where${nudge && !done ? ' is-nudging' : ''}`}>
            <Key tour="where" label="Where?" title="Where should I look?" onClick={where}>
              <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" />
              </svg>
            </Key>
          </span>
          {tiltable && (
            <Key label="Tilt" title={tilting ? 'Stop tilting to look' : 'Tilt to look'} on={tilting} onClick={() => void toggleTilt()}>
              <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 5.5h5a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM4.5 9.5 2.5 12l2 2.5M19.5 9.5l2 2.5-2 2.5" />
              </svg>
            </Key>
          )}
          <Key tour="input" icon={typing ? 'mic' : 'keys'} label={typing ? 'Speak' : 'Type'} title={typing ? 'Speak instead' : 'Type instead'} onClick={switchInput} />
          {(!done || next !== null) && <Key tour="file" icon="folder" label="Case file" title="Open the case file" onClick={toFile} />}
        </div>
      </footer>

      {note && <p className="toast walk-note" role="status">{note}</p>}

      {touring && <Coach stop="scene" />}

      {shown && (
        <aside className="sheet walk-card" key={shown.clue} ref={card} tabIndex={-1} role="dialog" aria-label={`Exhibit ${number(shown)}: ${shown.label}`}>
          <figure className="print walk-photo">
            <img className="prop prop-tape" src={asset('art/tape.webp')} alt="" />
            <img src={asset(shown.photo)} alt="" />
          </figure>
          <div className="walk-card-head">
            <p className="typed-label">Exhibit {number(shown)}</p>
            <h2 className="walk-card-title">{shown.label}</h2>
            <p className="stamp stamp-small stamp-ok">In the file</p>
          </div>
          <p className="typed walk-card-line">
            <img src={asset(walker.portrait)} alt={`${walker.first}:`} />
            {shown.line}
          </p>
          <button className="btn btn-ink walk-card-close" onClick={close}>Close</button>
        </aside>
      )}
    </main>
  );
}
