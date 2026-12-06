// Sound: room tone under every screen and a small set of effects.
//
// Nothing here is a recording. The beds (rain, wind, machinery, a summer night,
// tape hiss) are a few seconds of shaped noise rendered when the game starts
// and looped; the effects are noise bursts and oscillators played on demand.
// That keeps the game a single small download with nothing to license.
//
// The browser only allows sound after the player has touched the page, so the
// engine starts on the first press and plays whatever bed was asked for by then.

export type Bed = 'rain' | 'wind' | 'hum' | 'night' | 'tape';
export type Effect = 'key' | 'keyHeavy' | 'keyUp' | 'type' | 'space' | 'bell' | 'tap' | 'paper' | 'door' | 'tapeOn' | 'tapeOff' | 'pin' | 'reveal' | 'stamp' | 'solved' | 'failed' | 'lamp' | 'stir' | 'point' | 'accusation';

/** What a case sounds like from the desk. Anything not listed gets rain on the window. */
const CASE_BEDS: Record<string, Bed> = {
  case_004: 'hum', // a space station
  case_005: 'night', // a Tuscan vineyard
  case_007: 'hum', // server rooms and air conditioning
  case_008: 'wind', // the frontier
  case_009: 'wind', // the Arctic
  case_010: 'night', // a Kyoto garden
  case_012: 'wind', // Beijing in winter
  case_013: 'hum',
};
export const bedFor = (caseId: string): Bed => CASE_BEDS[caseId] ?? 'rain';

const LOOP = 7; // seconds in a bed
const FADE = 0.6; // seconds of the end folded into the start, so the loop has no seam

let ctx: AudioContext | null = null;
let master: GainNode;
let bedBus: GainNode; // every bed goes through this, so the room tone can drop under a voice without touching the effects
let noise: AudioBuffer; // a second of white noise, the raw material for the effects
const beds = new Map<Bed, AudioBuffer>();
let playing: { bed: Bed; source: AudioBufferSourceNode; gain: GainNode } | null = null;
let wanted: { bed: Bed; level: number } | null = null;
let enabled = true;

/** Names of the sounds played so far, for the automated playthrough to check. */
const played: string[] = [];
(globalThis as { __sounds?: string[] }).__sounds = played;

// ---- rendering the beds -----------------------------------------------------

type Voice = (i: number, rate: number) => number;

/** Renders a mono loop from a per-sample function and folds its tail into its head. */
function loop(c: AudioContext, voice: Voice): AudioBuffer {
  const rate = c.sampleRate;
  const n = Math.floor(LOOP * rate);
  const f = Math.floor(FADE * rate);
  const raw = new Float32Array(n + f);
  for (let i = 0; i < raw.length; i++) raw[i] = voice(i, rate);
  const buffer = c.createBuffer(1, n, rate);
  const out = buffer.getChannelData(0);
  for (let i = 0; i < n; i++) out[i] = i < f ? raw[i] * (i / f) + raw[n + i] * (1 - i / f) : raw[i];
  return buffer;
}

/** One-pole filters, enough to shape noise. */
const lowpass = (cutoff: number, rate: number) => {
  const a = 1 - Math.exp((-2 * Math.PI * cutoff) / rate);
  let y = 0;
  return (x: number) => (y += a * (x - y));
};
const highpass = (cutoff: number, rate: number) => {
  const lp = lowpass(cutoff, rate);
  return (x: number) => x - lp(x);
};
const white = () => Math.random() * 2 - 1;

function render(c: AudioContext, bed: Bed): AudioBuffer {
  const rate = c.sampleRate;
  switch (bed) {
    // Rain against a window: a soft patter, a low wash from the street, and single drops on the glass.
    case 'rain': {
      const hissHp = highpass(600, rate);
      const hissLp = lowpass(2600, rate);
      const washLp = lowpass(260, rate);
      const dropHp = highpass(2200, rate);
      let drop = 0;
      return loop(c, (i) => {
        if (Math.random() < 22 / rate) drop = 0.5 + Math.random() * 0.5;
        drop *= 0.9975;
        const gust = 0.8 + 0.2 * Math.sin((2 * Math.PI * i) / (rate * LOOP));
        return gust * (0.26 * hissLp(hissHp(white())) + 0.9 * washLp(white())) + 0.16 * drop * dropHp(white());
      });
    }
    // Wind: noise through a band that wanders, rising and falling.
    case 'wind': {
      let low = 0;
      let band = 0;
      const q = 0.35;
      return loop(c, (i) => {
        const t = i / rate;
        const sweep = Math.sin((2 * Math.PI * t) / LOOP) * 0.6 + Math.sin((2 * Math.PI * 2 * t) / LOOP + 1) * 0.4;
        const f = 2 * Math.sin((Math.PI * (480 + 260 * sweep)) / rate);
        // A state-variable filter, taking the band-pass output.
        low += f * band;
        const high = white() - low - q * band;
        band += f * high;
        return 0.5 * band * (0.65 + 0.35 * sweep);
      });
    }
    // Machinery: mains hum, its octave, and air moving through ducts.
    case 'hum': {
      const air = lowpass(420, rate);
      return loop(c, (i) => {
        const t = i / rate;
        // Whole numbers of cycles fit the loop, so the tones meet themselves exactly.
        const tone = 0.5 * Math.sin(2 * Math.PI * 56 * t) + 0.22 * Math.sin(2 * Math.PI * 112 * t) + 0.08 * Math.sin(2 * Math.PI * 168 * t);
        const beat = 0.85 + 0.15 * Math.sin((2 * Math.PI * 3 * t) / LOOP);
        return 0.16 * tone * beat + 0.6 * air(white());
      });
    }
    // A warm night outdoors: still air and crickets.
    case 'night': {
      const air = lowpass(500, rate);
      return loop(c, (i) => {
        const t = i / rate;
        // Two crickets, each chirping in short bursts of three pulses.
        const chirp = (pitch: number, every: number, offset: number) => {
          const phase = (t + offset) % every;
          if (phase > 0.21) return 0;
          const pulse = phase % 0.07;
          return pulse < 0.04 ? Math.sin(Math.PI * (pulse / 0.04)) * Math.sin(2 * Math.PI * pitch * t) : 0;
        };
        return 0.5 * air(white()) + 0.05 * chirp(4300, 1.0, 0) + 0.035 * chirp(3900, 1.4, 0.5);
      });
    }
    // The interrogation room: the close air of a small room with a tape running, and only a trace of the tape's hiss.
    case 'tape': {
      const hp = highpass(3000, rate);
      const airHp = highpass(200, rate);
      const airLp = lowpass(1100, rate);
      const rumble = lowpass(90, rate);
      return loop(c, (i) => 0.3 * airLp(airHp(white())) + 0.02 * hp(white()) + 0.6 * rumble(white()) * (0.8 + 0.2 * Math.sin((2 * Math.PI * 4 * i) / (rate * LOOP))));
    }
  }
}

// ---- how the room tone breathes ----------------------------------------------

// A bed is a short loop, and a loop at one level is a constant hiss. So every bed
// passes through a filter that keeps it soft and a gain that rises and falls, both
// moved by three slow tides whose lengths never line up: the sound comes forward,
// recedes almost to nothing, and does not repeat in any way the ear can follow.
const TIDES: [seconds: number, share: number][] = [
  [13, 0.55],
  [21, 0.3],
  [34, 0.15],
];
const SWELL_MID = 0.62; // the swell moves between about 0.3 and 0.95 of the level a screen asks for
const SWELL_DEPTH = 0.33;
const TONE_HZ = 1500; // the filter opens to about 2.7 kHz at the top of a swell and closes to about 850 Hz at the bottom
const TONE_CENTS = 1000;

/** What every bed passes through after its own level. Built on whichever context is rendering, so it can be measured offline. */
function bedChain(c: BaseAudioContext): { input: GainNode; output: AudioNode } {
  const input = c.createGain();
  const tone = c.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = TONE_HZ;
  tone.Q.value = 0.5;
  const swell = c.createGain();
  swell.gain.value = SWELL_MID;
  for (const [seconds, share] of TIDES) {
    const tide = c.createOscillator();
    tide.frequency.value = 1 / seconds;
    const toSwell = c.createGain();
    toSwell.gain.value = SWELL_DEPTH * share;
    const toTone = c.createGain();
    toTone.gain.value = TONE_CENTS * share;
    tide.connect(toSwell).connect(swell.gain);
    tide.connect(toTone).connect(tone.detune);
    tide.start();
  }
  input.connect(tone).connect(swell);
  return { input, output: swell };
}

// ---- starting and stopping --------------------------------------------------

function start() {
  if (ctx || typeof AudioContext === 'undefined') return;
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = enabled ? 1 : 0;
  // A gentle limiter, so stacked effects never clip.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.ratio.value = 8;
  master.connect(limiter).connect(ctx.destination);
  bedBus = ctx.createGain();
  bedBus.gain.value = ducked ? DUCK : 1;
  const chain = bedChain(ctx);
  bedBus.connect(chain.input);
  chain.output.connect(master);
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = white();
  apply();
}

/**
 * The game's one audio context, for anything else that needs one (the voice line's meter and its silent track).
 * A browser has only so many audio outputs, shared by all its tabs (ten in Chrome on Android), and keeps hold of
 * one for some seconds after it is last used. Every audio context takes one. A voice line that opened contexts
 * of its own could leave none for the voice itself: the words arrived and the player was refused.
 */
export function soundContext(): AudioContext | undefined {
  start();
  return ctx ?? undefined;
}

/**
 * Wakes the engine if the browser has left it suspended. A context whose last waking failed (no audio output was
 * free for it) takes no notice of being woken again until it has first been told to rest.
 */
export function rouseSound() {
  const c = ctx;
  if (!c || c.state !== 'suspended' || document.hidden) return;
  void c
    .suspend()
    .then(() => (document.hidden ? undefined : c.resume()))
    .catch(() => undefined);
}

/** Called once by the app: wakes the engine on the first press and rests it while the tab is hidden. */
export function installSound() {
  const wake = () => {
    start();
    rouseSound();
  };
  window.addEventListener('pointerdown', wake, true);
  window.addEventListener('keydown', wake, true);
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  });
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (ctx) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.05);
}

// ---- beds -------------------------------------------------------------------

function apply() {
  if (!ctx || !wanted) return;
  const now = ctx.currentTime;
  if (playing && playing.bed === wanted.bed) {
    playing.gain.gain.setTargetAtTime(wanted.level, now, 0.4);
    return;
  }
  if (playing) {
    const old = playing;
    old.gain.gain.setTargetAtTime(0, now, 0.35);
    old.source.stop(now + 2);
  }
  let buffer = beds.get(wanted.bed);
  if (!buffer) beds.set(wanted.bed, (buffer = render(ctx, wanted.bed)));
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.gain.setTargetAtTime(wanted.level, now, 0.9);
  source.connect(gain).connect(bedBus);
  source.start();
  playing = { bed: wanted.bed, source, gain };
  played.push(`bed:${wanted.bed}`);
}

/** Sets the room tone. `level` is how present it is at the top of a swell: about 0.15 at the desk, far less in a room where people talk. */
export function ambience(bed: Bed, level = 0.5) {
  wanted = { bed, level };
  apply();
}

// ---- making way for a voice --------------------------------------------------

const DUCK = 0.15; // how much of the room tone is left while somebody is speaking
const HOLD = 900; // milliseconds it stays down after the last sound of the voice, so it does not pump between words
let ducked = false;
let release: ReturnType<typeof setTimeout> | undefined;

function duck(on: boolean) {
  ducked = on;
  // Down quickly, back up slowly.
  if (ctx) bedBus.gain.setTargetAtTime(on ? DUCK : 1, ctx.currentTime, on ? 0.06 : 0.5);
}

/**
 * Told how loud a character's voice is, many times a second while it plays. The
 * room tone drops out of its way and comes back in the pause after. It comes
 * back by itself when the reports stop, so a voice that is cut off cannot leave
 * the room silent.
 */
export function voiceLevel(level: number) {
  if (level < 0.04) return;
  if (!ducked) duck(true);
  clearTimeout(release);
  release = setTimeout(() => duck(false), HOLD);
}

/** For the automated tests: whether the room tone is held down, and what it is set to. */
(globalThis as { __soundState?: () => { ducked: boolean; bed?: Bed; level?: number } }).__soundState = () => ({ ducked, bed: wanted?.bed, level: wanted?.level });

// ---- effects ----------------------------------------------------------------

/** A burst of filtered noise with a sharp start and a set decay. */
function burst(at: number, o: { type: BiquadFilterType; from: number; to?: number; q?: number; gain: number; attack?: number; decay: number }) {
  const c = ctx!;
  const source = c.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = o.type;
  filter.Q.value = o.q ?? 0.8;
  filter.frequency.setValueAtTime(o.from, at);
  if (o.to) filter.frequency.exponentialRampToValueAtTime(o.to, at + o.decay);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(o.gain, at + (o.attack ?? 0.002));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + (o.attack ?? 0.002) + o.decay);
  source.connect(filter).connect(gain).connect(master);
  source.start(at, Math.random() * 0.5);
  source.stop(at + (o.attack ?? 0.002) + o.decay + 0.05);
}

/** A tone that starts at once and dies away, optionally sliding in pitch. */
function tone(at: number, o: { wave?: OscillatorType; from: number; to?: number; gain: number; attack?: number; decay: number; cutoff?: number }) {
  const c = ctx!;
  const osc = c.createOscillator();
  osc.type = o.wave ?? 'sine';
  osc.frequency.setValueAtTime(o.from, at);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, at + o.decay);
  const gain = c.createGain();
  const attack = o.attack ?? 0.004;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(o.gain, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + o.decay);
  let last: AudioNode = osc;
  if (o.cutoff) {
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = o.cutoff;
    last = osc.connect(filter);
  }
  last.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + attack + o.decay + 0.05);
}

/** Strings swelling into a chord and fading: several slightly detuned saws per note behind a low-pass. */
function swell(at: number, notes: number[], o: { gain: number; rise: number; hold: number; fall: number; cutoff: number }) {
  for (const note of notes) {
    for (const detune of [-7, 0, 6]) {
      const c = ctx!;
      const osc = c.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = note;
      osc.detune.value = detune;
      const filter = c.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(o.cutoff * 0.4, at);
      filter.frequency.linearRampToValueAtTime(o.cutoff, at + o.rise);
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(o.gain / notes.length, at + o.rise);
      gain.gain.setValueAtTime(o.gain / notes.length, at + o.rise + o.hold);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + o.rise + o.hold + o.fall);
      osc.connect(filter).connect(gain).connect(master);
      osc.start(at);
      osc.stop(at + o.rise + o.hold + o.fall + 0.1);
    }
  }
}

/** A struck note with a soft, bell-like tail, for the piano under a sting. */
const struck = (at: number, pitch: number, gain: number, decay: number) => {
  tone(at, { wave: 'triangle', from: pitch, gain, decay, cutoff: pitch * 4 });
  tone(at, { from: pitch * 2, gain: gain * 0.3, decay: decay * 0.5 });
};

const hz = (semitonesFromA2: number) => 110 * 2 ** (semitonesFromA2 / 12);

/** No two keystrokes on a real machine sound quite alike. */
const vary = () => 0.92 + Math.random() * 0.16;

/**
 * One typewriter keystroke, built from its four parts: the tick of the lever
 * leaving its rest, the crack of the slug on the platen, the short ring of the
 * typebar, and the thud the whole machine gives. `weight` scales how hard.
 */
function strike(at: number, weight: number) {
  const v = vary();
  burst(at, { type: 'highpass', from: 5200, gain: 0.12 * weight, decay: 0.008 });
  burst(at + 0.006, { type: 'bandpass', from: 2300 * v, q: 1.1, gain: 0.42 * weight, decay: 0.032 });
  tone(at + 0.006, { wave: 'triangle', from: 1250 * v, gain: 0.05 * weight, decay: 0.05 });
  tone(at + 0.006, { from: 165 * v, to: 85, gain: 0.26 * weight, decay: 0.06 });
}

const EFFECTS: Record<Effect, (at: number) => void> = {
  // A typewriter key going down, the type slug striking the platen, and the frame of the machine under it.
  key: (at) => strike(at, 1),
  // The same with more weight behind it, for the key that moves the game on.
  keyHeavy: (at) => strike(at, 1.35),
  // ...and the key coming back up against its stop.
  keyUp: (at) => {
    const v = vary();
    burst(at, { type: 'bandpass', from: 3600 * v, q: 1.6, gain: 0.2, decay: 0.018 });
    tone(at, { from: 420 * v, to: 300, gain: 0.05, decay: 0.03 });
  },
  // A character typed into a text box: a lighter strike, so a sentence does not hammer.
  type: (at) => strike(at, 0.6),
  // The space bar: no slug, only the bar and the carriage moving on.
  space: (at) => {
    tone(at, { from: 130, to: 80, gain: 0.2, decay: 0.06 });
    burst(at, { type: 'lowpass', from: 900, gain: 0.16, decay: 0.05 });
  },
  // The bell at the end of the line, and the carriage thrown back.
  bell: (at) => {
    strike(at, 0.6);
    tone(at + 0.03, { from: 2090, gain: 0.13, decay: 0.9 });
    tone(at + 0.03, { from: 4215, gain: 0.05, decay: 0.5 });
    tone(at + 0.03, { from: 5630, gain: 0.02, decay: 0.3 });
    burst(at + 0.12, { type: 'bandpass', from: 1400, to: 700, q: 2.5, gain: 0.12, attack: 0.03, decay: 0.2 });
  },
  // A finger on paper, card or a photograph: no mechanism, only a soft pat.
  tap: (at) => {
    burst(at, { type: 'lowpass', from: 700, gain: 0.14, decay: 0.04 });
    tone(at, { from: 180, to: 120, gain: 0.06, decay: 0.04 });
  },
  // A sheet of paper sliding across the desk.
  paper: (at) => {
    burst(at, { type: 'bandpass', from: 900, to: 2600, q: 0.7, gain: 0.45, attack: 0.05, decay: 0.2 });
    burst(at + 0.19, { type: 'highpass', from: 3000, gain: 0.12, decay: 0.06 });
  },
  // A heavy door closing behind you, and the latch.
  door: (at) => {
    tone(at, { from: 95, to: 48, gain: 0.5, decay: 0.28 });
    burst(at, { type: 'lowpass', from: 500, gain: 0.3, decay: 0.12 });
    burst(at + 0.16, { type: 'bandpass', from: 1900, q: 3, gain: 0.12, decay: 0.03 });
  },
  // The record key on a tape machine: a clunk, then the motor coming up to speed.
  tapeOn: (at) => {
    tone(at, { from: 130, to: 70, gain: 0.35, decay: 0.07 });
    burst(at, { type: 'bandpass', from: 1500, q: 2, gain: 0.2, decay: 0.03 });
    tone(at + 0.05, { wave: 'triangle', from: 60, to: 118, gain: 0.07, attack: 0.15, decay: 0.5, cutoff: 500 });
  },
  tapeOff: (at) => {
    burst(at, { type: 'bandpass', from: 1300, q: 2, gain: 0.2, decay: 0.03 });
    tone(at, { from: 120, to: 60, gain: 0.3, decay: 0.09 });
    tone(at, { wave: 'triangle', from: 118, to: 50, gain: 0.06, decay: 0.4, cutoff: 500 });
  },
  // A pencil making a quick note.
  pin: (at) => {
    burst(at, { type: 'bandpass', from: 3200, q: 1, gain: 0.25, attack: 0.02, decay: 0.07 });
    burst(at + 0.11, { type: 'bandpass', from: 2800, q: 1, gain: 0.25, attack: 0.02, decay: 0.1 });
  },
  // Someone has cracked: low strings swell into a minor chord with a raised seventh, and one piano note falls on it.
  reveal: (at) => {
    swell(at, [hz(-7), hz(5), hz(8), hz(16)], { gain: 0.2, rise: 0.5, hold: 0.5, fall: 1.6, cutoff: 1400 });
    struck(at + 0.45, hz(-19), 0.3, 1.8);
    struck(at + 0.5, hz(17), 0.1, 1.4);
  },
  // A rubber stamp brought down hard on a folder.
  stamp: (at) => {
    tone(at, { from: 110, to: 42, gain: 0.7, decay: 0.22 });
    burst(at, { type: 'lowpass', from: 900, gain: 0.45, decay: 0.07 });
    burst(at + 0.01, { type: 'bandpass', from: 2600, q: 0.8, gain: 0.08, decay: 0.05 });
  },
  // The right name: the tension lets go into a major chord.
  solved: (at) => {
    swell(at, [hz(-7), hz(5), hz(9)], { gain: 0.16, rise: 0.4, hold: 0.3, fall: 0.5, cutoff: 1200 });
    swell(at + 1.0, [hz(-12), hz(0), hz(4), hz(7), hz(12)], { gain: 0.24, rise: 0.7, hold: 1.2, fall: 2.4, cutoff: 2200 });
    struck(at + 1.0, hz(-24), 0.3, 2.5);
    struck(at + 1.7, hz(16), 0.09, 2);
  },
  // A lamp swung round onto someone: the switch, and the filament coming up.
  lamp: (at) => {
    burst(at, { type: 'bandpass', from: 2100, q: 3, gain: 0.16, decay: 0.025 });
    tone(at, { from: 150, to: 90, gain: 0.22, decay: 0.06 });
    tone(at + 0.03, { wave: 'triangle', from: 100, to: 120, gain: 0.05, attack: 0.08, decay: 0.45, cutoff: 600 });
  },
  // The room stirring: chairs shifting and breath drawn, when something lands.
  stir: (at) => {
    burst(at, { type: 'bandpass', from: 420, to: 700, q: 0.8, gain: 0.2, attack: 0.12, decay: 0.5 });
    burst(at + 0.14, { type: 'bandpass', from: 900, to: 1500, q: 1.2, gain: 0.1, attack: 0.1, decay: 0.35 });
    burst(at + 0.3, { type: 'lowpass', from: 300, gain: 0.16, attack: 0.03, decay: 0.12 });
    tone(at + 0.3, { from: 90, to: 60, gain: 0.12, decay: 0.1 });
  },
  // A point made and written down: one low piano note under the pencil.
  point: (at) => {
    burst(at, { type: 'bandpass', from: 3000, q: 1, gain: 0.18, attack: 0.02, decay: 0.08 });
    struck(at + 0.05, hz(-7), 0.2, 1.4);
    struck(at + 0.05, hz(5), 0.07, 1.1);
  },
  // "It was you." Tremolo strings on a tight cluster, and two low piano octaves landing under them.
  accusation: (at) => {
    swell(at, [hz(-12), hz(-6), hz(1), hz(6), hz(13)], { gain: 0.26, rise: 0.12, hold: 0.9, fall: 1.8, cutoff: 1800 });
    struck(at, hz(-24), 0.36, 2.4);
    struck(at + 0.02, hz(-36), 0.3, 2.6);
    burst(at, { type: 'lowpass', from: 400, gain: 0.3, decay: 0.15 });
  },
  // The wrong name: the chord sinks instead.
  failed: (at) => {
    swell(at, [hz(-12), hz(-5), hz(3), hz(6)], { gain: 0.22, rise: 0.6, hold: 0.8, fall: 2.2, cutoff: 900 });
    struck(at + 0.5, hz(-24), 0.3, 2.5);
    struck(at + 1.3, hz(-25), 0.25, 2.5);
  },
};

/** Plays an effect, if sound has been allowed to start. `delay` is in seconds. */
export function play(effect: Effect, delay = 0) {
  played.push(effect);
  if (!ctx || !enabled || document.hidden) return;
  EFFECTS[effect](ctx.currentTime + delay);
}

/**
 * Renders every bed and effect silently and reports how loud each is, so the
 * mix can be checked without ears: `await __soundLevels()` in the console.
 */
async function levels() {
  const rate = 44100;
  const stats = (data: Float32Array) => {
    let peak = 0;
    let sum = 0;
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const v = Math.abs(data[i]);
      if (v > peak) peak = v;
      if (v > 0.002) last = i;
      sum += v * v;
    }
    return { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / data.length).toFixed(4), seconds: +(last / rate).toFixed(2) };
  };
  const out: Record<string, ReturnType<typeof stats>> = {};
  const saved = { ctx, master, noise };
  for (const bed of ['rain', 'wind', 'hum', 'night', 'tape'] as Bed[]) {
    out[`bed:${bed}`] = stats(render(new OfflineAudioContext(1, rate, rate) as unknown as AudioContext, bed).getChannelData(0));
  }
  for (const effect of Object.keys(EFFECTS) as Effect[]) {
    const offline = new OfflineAudioContext(1, rate * 6, rate);
    ctx = offline as unknown as AudioContext;
    master = offline.createGain();
    master.connect(offline.destination);
    noise = offline.createBuffer(1, rate, rate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = white();
    EFFECTS[effect](0);
    out[effect] = stats((await offline.startRendering()).getChannelData(0));
  }
  ({ ctx, master, noise } = saved);
  return out;
}
(globalThis as { __soundLevels?: typeof levels }).__soundLevels = levels;

/**
 * Renders a bed for a while, as it is heard (`shaped`) or as the bare loop, and
 * reports how it moves: the level of each second in the band a phone speaker
 * carries, the quietest and loudest of them, and how much of it is hiss.
 * `await __soundBreath('rain', 0.3)` in the console.
 */
async function breath(bed: Bed, level: number, seconds = 68, shaped = true) {
  const rate = 44100;
  const offline = new OfflineAudioContext(1, rate * seconds, rate);
  const source = offline.createBufferSource();
  source.buffer = render(offline as unknown as AudioContext, bed);
  source.loop = true;
  const gain = offline.createGain();
  gain.gain.value = level;
  source.connect(gain);
  if (shaped) {
    const chain = bedChain(offline);
    gain.connect(chain.input);
    chain.output.connect(offline.destination);
  } else gain.connect(offline.destination);
  source.start();
  const data = (await offline.startRendering()).getChannelData(0);
  // Two poles each way: what a small speaker gives back (300 Hz to 8 kHz), and the part of that which is hiss (above 2.5 kHz).
  const band = [highpass(300, rate), highpass(300, rate), lowpass(8000, rate), lowpass(8000, rate)];
  const top = [highpass(2500, rate), highpass(2500, rate)];
  const perSecond: number[] = [];
  let heard = 0;
  let hiss = 0;
  let second = 0;
  for (let i = 0; i < data.length; i++) {
    const v = band.reduce((x, f) => f(x), data[i]);
    const h = top.reduce((x, f) => f(x), v);
    heard += v * v;
    hiss += h * h;
    second += v * v;
    if ((i + 1) % rate === 0) {
      perSecond.push(+(10 * Math.log10(second / rate + 1e-12)).toFixed(1));
      second = 0;
    }
  }
  const settled = perSecond.slice(2); // the filters and the fade take a moment
  return {
    mean: +(10 * Math.log10(heard / data.length + 1e-12)).toFixed(1),
    quietest: Math.min(...settled),
    loudest: Math.max(...settled),
    hissShare: +Math.sqrt(hiss / heard).toFixed(2),
    perSecond,
  };
}
(globalThis as { __soundBreath?: typeof breath }).__soundBreath = breath;
