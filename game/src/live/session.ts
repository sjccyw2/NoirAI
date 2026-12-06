// One live voice conversation with a character.
//
// The browser talks to GPT-Live over WebRTC: microphone audio goes up on a
// media track, the character's voice comes back on another, and events
// (transcripts, state changes) arrive on a data channel. The Cloudflare Worker
// only brokers the handshake, so the OpenAI key never reaches the browser.
import { MOCK, api } from '../api';
import type { SessionRequest } from '../shared';
import { rouseSound, soundContext, voiceLevel } from '../sound';
import { keepAwake } from '../awake';
import { MockTransport } from './mock';

export type LiveStatus = 'connecting' | 'live' | 'standby' | 'closed' | 'error';
export type Speaker = 'user' | 'assistant';

export interface LiveHandlers {
  onStatus: (status: LiveStatus, detail?: string) => void;
  /** The line currently being spoken, growing as it is heard. Empty text clears it. */
  onCaption: (speaker: Speaker, text: string) => void;
  /** A finished utterance. */
  onTurn: (speaker: Speaker, text: string) => void;
  /** True while the character is consulting the director. */
  onThinking: (thinking: boolean) => void;
  /** Loudness of the character's voice, 0 to 1, about 30 times a second. */
  onLevel: (level: number) => void;
}

// GPT-Live sends transcript fragments with no end-of-turn marker, so a line is
// treated as finished after this much silence from that speaker.
const QUIET_MS = { user: 1100, assistant: 1500 };

class Assembler {
  private text: Record<Speaker, string> = { user: '', assistant: '' };
  private timers: Partial<Record<Speaker, ReturnType<typeof setTimeout>>> = {};
  constructor(private handlers: Pick<LiveHandlers, 'onCaption' | 'onTurn'>) {}

  delta(speaker: Speaker, fragment: string): void {
    this.text[speaker] += fragment;
    this.handlers.onCaption(speaker, this.text[speaker].trim());
    clearTimeout(this.timers[speaker]);
    this.timers[speaker] = setTimeout(() => this.flush(speaker), QUIET_MS[speaker]);
  }

  flush(speaker: Speaker): void {
    clearTimeout(this.timers[speaker]);
    const text = this.text[speaker].replace(/\s+/g, ' ').trim();
    this.text[speaker] = '';
    if (text) this.handlers.onTurn(speaker, text);
  }

  flushAll(): void {
    this.flush('user');
    this.flush('assistant');
  }
}

/** A conversation with a character, whether spoken (LiveSession) or typed (TextSession). */
export interface Conversation {
  start(): Promise<void>;
  /** Typed input. Spoken conversations ignore it, except in mock mode. */
  say(text: string): void;
  present(text: string, source: string): void;
  setMuted(muted: boolean): void;
  close(reason?: string): Promise<void>;
}

export interface Transport {
  send(event: Record<string, unknown>): void;
  setMuted(muted: boolean): void;
  close(): Promise<void>;
}

export class LiveSession implements Conversation {
  private transport?: Transport;
  private assembler: Assembler;
  private closed = false;
  private cap?: ReturnType<typeof setTimeout>;
  /** The line being put up, until it is up (or has failed). */
  private opening?: Promise<void>;
  /** A conversation by voice is held without touching the phone, so it keeps the screen on while it lasts. */
  private awake?: () => void;

  constructor(
    private request: Omit<SessionRequest, 'sdp'>,
    private handlers: LiveHandlers,
  ) {
    this.assembler = new Assembler(handlers);
  }

  async start(): Promise<void> {
    this.handlers.onStatus('connecting');
    if (!this.closed) this.awake = keepAwake();
    // A transport that reports an error is finished: release the microphone and the connection.
    const handlers: LiveHandlers = {
      ...this.handlers,
      onStatus: (status, detail) => (status === 'error' ? void this.fail(detail) : this.handlers.onStatus(status, detail)),
    };
    try {
      if (MOCK) this.transport = new MockTransport(this.request, (e) => this.onEvent(e), handlers);
      else {
        const opening = RtcTransport.open(this.request, (e) => this.onEvent(e), handlers, () => this.closed);
        this.opening = opening.then(
          () => undefined,
          () => undefined,
        );
        this.transport = await opening;
      }
      if (this.closed) {
        await this.transport.close();
        return;
      }
      // A forgotten open tab should not keep a paid session alive indefinitely.
      this.cap = setTimeout(() => void this.close('This conversation ran for 20 minutes and was ended. Start it again to continue.'), 20 * 60_000);
    } catch (err) {
      await this.fail(err instanceof Error ? err.message : 'Could not start the conversation.');
    }
  }

  private async fail(detail?: string): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    this.awake?.();
    clearTimeout(this.cap);
    this.assembler.flushAll();
    await this.transport?.close().catch(() => undefined);
    this.handlers.onStatus('error', detail);
  }

  private onEvent(event: any): void {
    switch (event?.type) {
      case 'session.input_transcript.delta':
        if (typeof event.delta === 'string') this.assembler.delta('user', event.delta);
        break;
      case 'session.output_transcript.delta':
        if (typeof event.delta === 'string') {
          this.handlers.onThinking(false);
          this.assembler.delta('assistant', event.delta);
        }
        break;
      case 'session.delegation.created':
        this.handlers.onThinking(true);
        break;
      case 'session.paused':
        this.handlers.onStatus('standby');
        break;
      case 'session.resumed':
      case 'session.started':
        this.handlers.onStatus('live');
        break;
      case 'session.closed':
        void this.close();
        break;
      case 'error':
        console.warn('[live] error event', event.error ?? event);
        break;
    }
  }

  /** Put something in front of the character: the detective slides evidence across the table. */
  present(text: string, source: string): void {
    this.transport?.send({
      type: 'session.instructions.append',
      delegation_id: null,
      content: `The detective has just put this in front of you without a word (${source}): "${text.slice(0, 900)}". React to it now, in character, in one or two sentences. Consult the backend about it before you say anything about the facts.`,
    });
  }

  /**
   * Give the character a stage direction mid-conversation. To have a line
   * spoken word for word, wrap it: `Say exactly: <say>…</say>`.
   */
  direct(content: string): void {
    this.transport?.send({ type: 'session.instructions.append', delegation_id: null, content });
  }

  setMuted(muted: boolean): void {
    this.transport?.setMuted(muted);
  }

  say(text: string): void {
    // Speech is the input here; only the mock transport accepts typed lines.
    if (MOCK) window.__mockEar?.say(text);
  }

  async close(reason?: string): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    this.awake?.();
    clearTimeout(this.cap);
    this.assembler.flushAll();
    // Closed while still being put up: it is taken down as soon as it is up, and the next line waits for that too.
    if (!this.transport && this.opening) letGo(this.opening, !isReader(this.request));
    await this.transport?.close();
    this.handlers.onStatus('closed', reason);
  }
}

// ---- One line at a time ----
//
// A phone has one microphone and one audio route, and takes a moment to hand
// them from one use to the next. A line that is put up while the last one is
// still being taken down (Conan at the scene straight after the narrator, or
// Conan called over in the middle of an interrogation) can come up connected
// and talking, with its words on the screen, and make no sound. So a new line
// waits until the one before has let go, and a beat longer.

const SETTLE_MS = 250;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** A reader (the narrator, or an actor given one line) has no microphone. */
const isReader = (request: Pick<SessionRequest, 'mode'>) => request.mode === 'narration' || request.mode === 'line';

// The microphone is not given back the moment a line comes down. It is kept for a few seconds, and a line that
// goes up in that time takes it over: turning from a suspect to Conan and back is one stretch of listening, not
// a microphone switched off and on again, which a phone answers by moving the sound to another route.
const KEEP_MIC_MS = 4000;
let kept: { mic: MediaStream; timer: ReturnType<typeof setTimeout> } | undefined;

function dropMic(): void {
  if (!kept) return;
  clearTimeout(kept.timer);
  kept.mic.getTracks().forEach((t) => t.stop());
  kept = undefined;
}

function keepMic(mic: MediaStream): void {
  dropMic();
  if (!mic.getAudioTracks().some((t) => t.readyState === 'live')) return void mic.getTracks().forEach((t) => t.stop());
  mic.getAudioTracks().forEach((t) => (t.enabled = false)); // held, not listened to
  kept = { mic, timer: setTimeout(dropMic, KEEP_MIC_MS) };
}

/** The microphone the last line left behind, if it is still good. */
function takeMic(): MediaStream | undefined {
  const mic = kept?.mic;
  if (!kept || !mic) return undefined;
  clearTimeout(kept.timer);
  kept = undefined;
  const track = mic.getAudioTracks()[0];
  if (track && track.readyState === 'live' && !track.muted) {
    track.enabled = true;
    return mic;
  }
  mic.getTracks().forEach((t) => t.stop());
  return undefined;
}

// A page that is put away gives the microphone back at once.
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', dropMic);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && dropMic());
}

/** Resolves when every line taken down so far has let go; the second counts only lines that held the microphone. */
let released = { all: Promise.resolve(), mic: Promise.resolve() };

function letGo(done: Promise<unknown>, heldMic: boolean): void {
  const settled = done.then(
    () => wait(SETTLE_MS),
    () => wait(SETTLE_MS),
  );
  const after = (earlier: Promise<void>) => Promise.all([earlier, settled]).then(() => undefined);
  released = { all: after(released.all), mic: heldMic ? after(released.mic) : released.mic };
}

/**
 * Waits for the lines before this one to let go. One reader may follow another
 * without waiting (the gathering's lines come one straight after the next);
 * anything involving a microphone waits its turn. It never waits long: a line
 * that will not come down must not stop the next from going up.
 */
async function turn(reader: boolean): Promise<number> {
  const began = performance.now();
  const limit = wait(2000);
  for (;;) {
    const now = reader ? released.mic : released.all;
    await Promise.race([now, limit]);
    if (now === (reader ? released.mic : released.all) || performance.now() - began >= 2000) break;
  }
  return Math.round(performance.now() - began);
}

class RtcTransport implements Transport {
  private audio = new Audio();
  private stream?: MediaStream;
  /** The game's one audio context, where the voice is metered. */
  private context?: AudioContext;
  private raf = 0;
  private gone?: Promise<void>;
  /** How playing the voice went: for the retry, and for the voice check. */
  private played = 'not yet';
  private retry?: () => void;
  private waited = 0;
  private check?: () => void;
  /** The voice as the meter hears it, and the same again sent to the loudspeaker when the player cannot be relied on. */
  private source?: MediaStreamAudioSourceNode;
  private byContext = false;
  private level = 0;
  /** Times the browser paused the player by itself, and what the player has reported lately. */
  private pauses = 0;
  private events: string[] = [];
  private startedAt = 0;
  private watch?: ReturnType<typeof setInterval>;
  private arrived = { packets: 0, at: 0, rate: 0 };
  /** Times the player was refused a way out and made afresh, and the next try if one is waiting. */
  private remakes = 0;
  private remaking?: ReturnType<typeof setTimeout>;
  /** The page is put away: the player rests and gives its audio output back. */
  private resting = false;
  private rest?: () => void;
  /** Takes down the notice that the browser has no audio output to give, if this line put it up. */
  private hinted?: () => void;

  private constructor(
    private pc: RTCPeerConnection,
    private channel: RTCDataChannel,
    private mic: MediaStream,
    private request: Omit<SessionRequest, 'sdp'>,
  ) {}

  static async open(
    request: Omit<SessionRequest, 'sdp'>,
    onEvent: (event: unknown) => void,
    handlers: LiveHandlers,
    cancelled: () => boolean,
  ): Promise<RtcTransport> {
    let mic: MediaStream;
    const reader = isReader(request);
    // The line before this one lets go of the microphone and the loudspeaker first.
    const waited = await turn(reader);
    if (cancelled()) throw new Error('cancelled');
    if (reader) {
      // A reader (the narrator, or an actor given one line) must not hear anyone,
      // or it would stop reading and start talking. It is sent a silent track:
      // no microphone, no permission prompt.
      mic = silence();
    } else {
      const left = takeMic();
      if (left) mic = left;
      else {
        try {
          mic = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          });
        } catch {
          throw new Error('The microphone is blocked. Allow microphone access for this site, then try again.');
        }
      }
    }

    const pc = new RTCPeerConnection();
    const channel = pc.createDataChannel('oai-events');
    const transport = new RtcTransport(pc, channel, mic, request);
    transport.waited = waited;
    // The listener at the gathering only writes down what the detective says; it is never heard.
    transport.audio.muted = request.mode === 'listen';
    transport.check = voiceCheck?.watch(() => transport.vitals());

    pc.addEventListener('track', (e) => transport.play(new MediaStream([e.track]), handlers));
    mic.getAudioTracks().forEach((track) => pc.addTrack(track, mic));

    // Suspects wait for the detective to speak; the partner (first visit) and a confessing killer speak first.
    const waits = request.mode === 'interrogation' || request.mode === 'listen' || (request.mode === 'partner' && Boolean(request.history?.length));
    channel.addEventListener('open', () => {
      if (reader) transport.send({ type: 'session.input_audio.mute' });
      handlers.onStatus(waits ? 'standby' : 'live');
    });
    channel.addEventListener('message', (e) => {
      try {
        onEvent(JSON.parse(String(e.data)));
      } catch {
        /* ignore malformed events */
      }
    });
    pc.addEventListener('connectionstatechange', () => {
      // "disconnected" can recover by itself; only "failed" is final.
      if (pc.connectionState === 'failed') {
        handlers.onStatus('error', 'The voice connection could not be made or was lost. Check your network, then start the conversation again.');
      }
    });

    try {
      await pc.setLocalDescription(await pc.createOffer());
      await gathered(pc);
      if (cancelled()) throw new Error('cancelled');
      const answer = await api.session({ ...request, sdp: pc.localDescription?.sdp ?? '' });
      await pc.setRemoteDescription({ type: 'answer', sdp: answer.sdp });
    } catch (err) {
      await transport.close();
      throw err;
    }
    return transport;
  }

  private play(stream: MediaStream, handlers: LiveHandlers): void {
    this.stream = stream;
    this.startedAt = performance.now();
    this.mount();
    stream.getAudioTracks().forEach((track) => track.addEventListener('unmute', () => this.audio.paused && !this.resting && this.start()));
    // Should the player be found paused all the same, it is started again.
    let beat = 0;
    this.watch = setInterval(() => {
      if (this.gone || this.resting) return;
      if (!this.remaking && this.audio.paused && this.audio.srcObject && this.played !== 'not yet' && !this.retry) this.start();
      // A player that has run for a few seconds since it was last made has its output: the notice can go.
      if (this.hinted && !this.remaking && !this.audio.paused && this.audio.currentTime > 2.5) this.hinted = void this.hinted();
      // The audio context may have been refused an output too, when it was made.
      if (beat++ % 3 === 2) rouseSound();
    }, 700);
    // A page that is put away stops playing and gives its audio output back; it picks up when it is brought back.
    const rest = () => {
      this.resting = document.hidden;
      if (this.resting) this.audio.pause();
      else if (!this.remaking) this.start();
    };
    document.addEventListener('visibilitychange', rest);
    this.rest = () => document.removeEventListener('visibilitychange', rest);

    // Measure loudness so the portrait can respond to the voice and the room tone can drop under it. The meter
    // lives in the game's one audio context: a context of its own would take an audio output the voice needs.
    try {
      const context = soundContext();
      if (!context) return;
      this.context = context;
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      this.source = context.createMediaStreamSource(stream);
      this.source.connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let frame = 0;
      const tick = () => {
        this.raf = requestAnimationFrame(tick);
        if (frame++ % 2) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) sum += (v - 128) * (v - 128);
        const level = Math.min(1, Math.sqrt(sum / data.length) / 40);
        this.level = level;
        voiceLevel(level); // the room tone makes way for the voice
        handlers.onLevel(level);
      };
      tick();
    } catch {
      /* without the meter the portrait stays still and the room tone stays at its (low) set level */
    }
  }

  private note(what: string): void {
    this.events.push(`${what} ${((performance.now() - this.startedAt) / 1000).toFixed(1)}`);
    if (this.events.length > 8) this.events.shift();
  }

  /** Starts the player. If the browser will not (no touch since the page loaded), the next touch or key does. */
  private start(): void {
    const el = this.audio;
    void el.play().then(
      () => {
        if (el !== this.audio) return;
        this.played = 'playing';
        this.retry?.();
      },
      (err: unknown) => {
        if (el !== this.audio) return;
        this.played = `refused: ${err instanceof Error ? err.name : 'unknown'}`;
        if (this.retry) return;
        const again = () => this.audio.paused && !this.resting && this.start();
        window.addEventListener('pointerdown', again, true);
        window.addEventListener('keydown', again, true);
        this.retry = () => {
          window.removeEventListener('pointerdown', again, true);
          window.removeEventListener('keydown', again, true);
          this.retry = undefined;
        };
      },
    );
  }

  /** Puts the player in the page and the voice in the player. */
  private mount(): void {
    const el = this.audio;
    // The voice plays from an element that is part of the page, as a phone expects of anything it is to play inline.
    el.setAttribute('playsinline', '');
    el.hidden = true;
    document.body.appendChild(el);
    el.srcObject = this.stream ?? null;
    el.autoplay = !this.resting;
    const mine = () => el === this.audio && !this.gone;
    for (const type of ['playing', 'waiting', 'stalled', 'ended', 'emptied']) el.addEventListener(type, () => mine() && this.note(type));
    // The browser could not give the player an audio output: it has only so many, across all its tabs, and holds
    // on to the last line's for some seconds. A player that has failed stays failed, whatever it reports, so a
    // new one is made, a little later each time, until an output has come free.
    el.addEventListener('error', () => {
      if (!mine()) return;
      this.note(`ERROR${el.error ? `(${el.error.code})` : ''}`);
      this.remake();
    });
    // The browser may also pause the player by itself, when something else takes the loudspeaker. A voice line
    // is not a song that can be picked up later, so it is started again at once. Paused a second time, the
    // player is kept running without sound (which keeps the voice coming off the line) and the voice is sent
    // to the loudspeaker through the audio context instead.
    el.addEventListener('pause', () => {
      if (!mine() || this.resting || this.remaking) return;
      this.pauses += 1;
      this.note('PAUSE');
      if (this.pauses >= 2) this.throughContext();
      if (this.pauses <= 6) this.start(); // past that it is left to the slower check, so the two cannot chase each other
    });
    if (!this.resting) this.start();
  }

  private remake(): void {
    if (this.remaking || this.remakes >= REMAKE_TRIES) return;
    if (this.remakes >= HINT_AFTER) this.hinted = noOutputHint.show();
    this.remaking = setTimeout(() => {
      this.remaking = undefined;
      if (this.gone) return;
      const old = this.audio;
      const fresh = new Audio();
      fresh.muted = old.muted;
      this.audio = fresh; // from here the old one's reports are ignored
      old.pause();
      old.srcObject = null;
      old.remove();
      this.note('REMADE');
      this.mount();
    }, REMAKE_AFTER_MS[Math.min(this.remakes++, REMAKE_AFTER_MS.length - 1)]);
  }

  /** Sends the voice to the loudspeaker through the audio context, with the player kept running but silent. */
  private throughContext(): void {
    if (this.byContext || this.request.mode === 'listen' || !this.source || !this.context) return;
    this.byContext = true;
    this.audio.muted = true;
    this.source.connect(this.context.destination);
    rouseSound();
  }

  send(event: Record<string, unknown>): void {
    if (this.channel.readyState === 'open') {
      this.channel.send(JSON.stringify({ event_id: `evt_${Date.now().toString(36)}`, ...event }));
    }
  }

  setMuted(muted: boolean): void {
    this.mic.getAudioTracks().forEach((t) => (t.enabled = !muted));
  }

  close(): Promise<void> {
    // The next line waits for this one to be down (see "One line at a time").
    if (!this.gone) letGo((this.gone = this.takeDown()), !isReader(this.request));
    return this.gone;
  }

  private async takeDown(): Promise<void> {
    cancelAnimationFrame(this.raf);
    clearInterval(this.watch);
    clearTimeout(this.remaking);
    this.hinted?.();
    this.retry?.();
    this.rest?.();
    this.check?.();
    this.send({ type: 'session.close' });
    // Give the close request a moment to leave before tearing the connection down.
    await wait(250);
    this.channel.close();
    this.pc.close();
    // A reader's silent track is stopped; a real microphone is kept a few seconds for the line that follows.
    if (isReader(this.request)) this.mic.getTracks().forEach((t) => t.stop());
    else keepMic(this.mic);
    this.audio.pause();
    this.audio.srcObject = null;
    this.audio.remove();
    // The meter comes out of the shared audio context, which stays.
    try {
      this.source?.disconnect();
    } catch {
      /* already out */
    }
  }

  /** What the line is doing, for the voice check: is the voice arriving, and is it being played? */
  private async vitals(): Promise<string[]> {
    const mic = this.mic.getAudioTracks()[0];
    let arriving = 'no figures';
    try {
      for (const r of (await this.pc.getStats()).values()) {
        if (r.type !== 'inbound-rtp' || r.kind !== 'audio') continue;
        const packets = Number(r.packetsReceived ?? 0);
        const now = performance.now();
        if (this.arrived.at) this.arrived.rate = Math.round(((packets - this.arrived.packets) * 1000) / Math.max(1, now - this.arrived.at));
        this.arrived = { ...this.arrived, packets, at: now };
        arriving = `${packets} packets (${this.arrived.rate}/s), energy ${Number(r.totalAudioEnergy ?? 0).toFixed(3)}`;
      }
    } catch {
      /* some browsers have no figures to give */
    }
    const heard = this.audio.srcObject instanceof MediaStream ? this.audio.srcObject.getAudioTracks()[0] : undefined;
    const session = (navigator as { mediaSession?: { playbackState?: string } }).mediaSession?.playbackState ?? '-';
    return [
      `${this.request.characterId} / ${this.request.mode}  ${VERSION}`,
      `line ${this.pc.connectionState}, waited ${this.waited} ms`,
      `mic ${isReader(this.request) ? 'none (reader)' : mic ? `${mic.readyState}${mic.muted ? ' MUTED' : ''}${mic.enabled ? '' : ' off'}` : 'missing'}`,
      `arriving ${arriving}`,
      `track ${heard ? `${heard.readyState}${heard.muted ? ' MUTED' : ''}` : 'none'}`,
      `player ${this.played}${this.audio.paused ? ' PAUSED' : ''}${this.audio.muted ? ' muted' : ''} at ${this.audio.currentTime.toFixed(1)} s, vol ${this.audio.volume}`,
      `paused by browser ${this.pauses}x, remade ${this.remakes}x, out via ${this.byContext ? 'CONTEXT' : 'player'}`,
      `meter ${this.context?.state ?? 'none'}, level ${this.level.toFixed(2)}`,
      `page ${document.visibilityState}, session ${session}, ${browser()}`,
      `log ${this.events.join(', ') || '-'}`,
    ];
  }
}

// ---- The voice check ----
//
// With ?voicecheck in the address, a small readout in the corner says what the
// open voice line is doing: whether the voice is arriving from OpenAI and
// whether the phone is playing it. It is for telling a silent server from a
// silent phone on a device nobody can attach a debugger to.

/** Which build of the voice line this is, so a readout can be matched to the code that made it. */
const VERSION = 'v4';
/** How long after each refusal a new player is tried. An output the last line held comes free within about five seconds. */
const REMAKE_AFTER_MS = [500, 1200, 2000, 3000, 4500, 6000];
/** After the last of those it goes on at that pace, for about a minute and a half in all. */
const REMAKE_TRIES = 18;
/** Refused this many times running, the player is told why there may be no voice. */
const HINT_AFTER = 3;

// A notice for when the browser has no audio output to give the voice. The words still arrive, so the game goes
// on; this says why it is silent and what frees an output. Lines share it: it stays while any of them needs it.
const noOutputHint = (() => {
  let box: HTMLDivElement | undefined;
  let wanted = 0;
  return {
    show(): () => void {
      wanted += 1;
      if (!box) {
        box = document.createElement('div');
        box.id = 'voicehint';
        box.setAttribute('role', 'status');
        box.textContent = 'The voice cannot be played just now: this browser has no sound output free. Closing other tabs that play sound, older tabs of this game among them, brings it back.';
        box.style.cssText =
          'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom, 0px) + 96px);z-index:98;width:max-content;max-width:min(92vw,420px);padding:8px 12px;font:13px/1.4 system-ui,sans-serif;color:#f4ead8;background:rgba(20,16,12,.92);border:1px solid rgba(244,234,216,.25);border-radius:8px;pointer-events:none;text-align:center';
        document.body.appendChild(box);
      }
      let done = false;
      return () => {
        if (done) return;
        done = true;
        wanted -= 1;
        if (!wanted) {
          box?.remove();
          box = undefined;
        }
      };
    },
  };
})();
const browser = () => {
  const ua = navigator.userAgent;
  return `${/Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : 'desktop'} ${ua.match(/(?:Chrome|CriOS|Version)\/(\d+)/)?.[0] ?? ''}`;
};

const voiceCheck = (() => {
  const KEY = 'five-liars.voicecheck';
  try {
    // Anywhere in the address will do, including run onto the end of another setting ("?api=…?voicecheck").
    if (/[?&#]voice(check|test)\b/i.test(location.href)) sessionStorage.setItem(KEY, '1');
    if (!sessionStorage.getItem(KEY)) return undefined;
  } catch {
    return undefined;
  }
  const watched = new Set<() => Promise<string[]>>();
  let box: HTMLPreElement | undefined;
  let last: string[] = ['no voice line open yet'];
  const draw = async () => {
    if (!box) {
      box = document.createElement('pre');
      box.id = 'voicecheck';
      box.style.cssText =
        'position:fixed;left:6px;top:6px;z-index:99;margin:0;padding:6px 8px;max-width:calc(100vw - 12px);font:11px/1.35 ui-monospace,Menlo,monospace;color:#d8ffd0;background:rgba(0,0,0,.82);border-radius:6px;pointer-events:none;white-space:pre-wrap';
      document.body.appendChild(box);
    }
    if (watched.size) last = (await Promise.all([...watched].map((read) => read()))).map((lines) => lines.join('\n'));
    box.textContent = `VOICE CHECK${watched.size ? '' : ' (line closed; last reading)'}\n${last.join('\n--\n')}`;
  };
  setInterval(() => void draw(), 1000);
  return {
    watch(read: () => Promise<string[]>): () => void {
      watched.add(read);
      return () => void watched.delete(read);
    },
  };
})();

// One silent source serves every reader. The gathering opens a short session
// for each line spoken, so each takes a copy of this track. The source lives in
// the game's one audio context: a context of its own would take, and keep, one
// of the browser's few audio outputs.
let quiet: { context: AudioContext; track: MediaStreamTrack } | undefined;

/** An audio stream that carries nothing. */
function silence(): MediaStream {
  const context = soundContext() ?? quiet?.context ?? new AudioContext();
  if (!quiet || quiet.track.readyState === 'ended' || quiet.context !== context || context.state === 'closed') {
    const destination = context.createMediaStreamDestination();
    // A connected source keeps the track alive in every browser; its volume is zero.
    const source = context.createConstantSource();
    const mute = context.createGain();
    mute.gain.value = 0;
    source.connect(mute).connect(destination);
    source.start();
    quiet = { context, track: destination.stream.getAudioTracks()[0] };
  }
  rouseSound();
  // Closing a session stops its copy; the source carries on for the next reader.
  return new MediaStream([quiet.track.clone()]);
}

function gathered(pc: RTCPeerConnection): Promise<void> {
  if (pc.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      pc.removeEventListener('icegatheringstatechange', check);
      resolve();
    };
    const check = () => pc.iceGatheringState === 'complete' && done();
    pc.addEventListener('icegatheringstatechange', check);
    setTimeout(done, 4000);
  });
}
