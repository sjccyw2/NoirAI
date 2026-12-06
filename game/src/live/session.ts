// One live voice conversation with a character.
//
// The browser talks to GPT-Live over WebRTC: microphone audio goes up on a
// media track, the character's voice comes back on another, and events
// (transcripts, state changes) arrive on a data channel. The Cloudflare Worker
// only brokers the handshake, so the OpenAI key never reaches the browser.
import { MOCK, api } from '../api';
import type { SessionRequest } from '../shared';
import { voiceLevel } from '../sound';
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

  constructor(
    private request: Omit<SessionRequest, 'sdp'>,
    private handlers: LiveHandlers,
  ) {
    this.assembler = new Assembler(handlers);
  }

  async start(): Promise<void> {
    this.handlers.onStatus('connecting');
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
    // The voice plays from an element that is part of the page, as a phone expects of anything it is to play inline.
    this.audio.setAttribute('playsinline', '');
    this.audio.hidden = true;
    document.body.appendChild(this.audio);
    this.audio.srcObject = stream;
    this.audio.autoplay = true;
    // If the browser will not start it (no touch since the page loaded, or the audio route was busy), the next
    // touch or key does, and so does the voice arriving on the line.
    const start = () =>
      void this.audio.play().then(
        () => {
          this.played = 'playing';
          this.retry?.();
        },
        (err: unknown) => {
          this.played = `refused: ${err instanceof Error ? err.name : 'unknown'}`;
          if (this.retry) return;
          const again = () => this.audio.paused && start();
          window.addEventListener('pointerdown', again, true);
          window.addEventListener('keydown', again, true);
          this.retry = () => {
            window.removeEventListener('pointerdown', again, true);
            window.removeEventListener('keydown', again, true);
            this.retry = undefined;
          };
        },
      );
    start();
    stream.getAudioTracks().forEach((track) => track.addEventListener('unmute', () => this.audio.paused && start()));

    // A phone's browser may pause the player by itself: it lost the loudspeaker to a notification sound, to
    // another tab, or to the system for a reason of its own. A voice line is not a song that can be picked up
    // later, so it is started again at once. If it is paused a second time the player is not to be relied on:
    // it is kept running without sound (which a browser has no cause to pause, and which keeps the voice coming
    // off the line) and the voice is sent to the loudspeaker through the audio context instead.
    this.startedAt = performance.now();
    const note = (what: string) => {
      this.events.push(`${what} ${((performance.now() - this.startedAt) / 1000).toFixed(1)}`);
      if (this.events.length > 7) this.events.shift();
    };
    for (const type of ['playing', 'waiting', 'stalled', 'ended', 'error', 'emptied']) this.audio.addEventListener(type, () => note(type));
    this.audio.addEventListener('pause', () => {
      if (this.gone) return; // taken down by the game
      this.pauses += 1;
      note(`PAUSE${document.hidden ? '(hidden)' : ''}`);
      if (this.pauses >= 2) this.throughContext();
      if (this.pauses <= 6) start(); // past that it is left to the slower check below, so the two cannot chase each other
    });
    // And should it be found paused all the same, it is started again.
    this.watch = setInterval(() => {
      if (!this.gone && this.audio.paused && this.audio.srcObject && !document.hidden && this.played !== 'not yet' && !this.retry) start();
    }, 700);

    // Measure loudness so the portrait can respond to the voice and the room tone can drop under it.
    try {
      this.context = new AudioContext();
      const analyser = this.context.createAnalyser();
      analyser.fftSize = 256;
      this.source = this.context.createMediaStreamSource(stream);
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

  /** Sends the voice to the loudspeaker through the audio context, with the player kept running but silent. */
  private throughContext(): void {
    if (this.byContext || this.request.mode === 'listen' || !this.source || !this.context) return;
    this.byContext = true;
    this.audio.muted = true;
    this.source.connect(this.context.destination);
    if (this.context.state !== 'running') void this.context.resume().catch(() => undefined);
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
    this.retry?.();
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
    // The meter's audio context is part of what the phone has to let go of.
    await Promise.race([this.context?.close().catch(() => undefined), wait(300)]);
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
      `paused by browser ${this.pauses}x, out via ${this.byContext ? 'CONTEXT' : 'player'}`,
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
const VERSION = 'v3';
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
// for each line spoken, so each takes a copy of this track instead of building
// (and leaking) an audio context of its own.
let quiet: { context: AudioContext; track: MediaStreamTrack } | undefined;

/** An audio stream that carries nothing. */
function silence(): MediaStream {
  if (!quiet || quiet.track.readyState === 'ended' || quiet.context.state === 'closed') {
    const context = new AudioContext();
    const destination = context.createMediaStreamDestination();
    // A connected source keeps the track alive in every browser; its volume is zero.
    const source = context.createConstantSource();
    const mute = context.createGain();
    mute.gain.value = 0;
    source.connect(mute).connect(destination);
    source.start();
    quiet = { context, track: destination.stream.getAudioTracks()[0] };
  }
  if (quiet.context.state === 'suspended') void quiet.context.resume().catch(() => undefined);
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
