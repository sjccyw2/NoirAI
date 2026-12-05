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
      this.transport = MOCK
        ? new MockTransport(this.request, (e) => this.onEvent(e), handlers)
        : await RtcTransport.open(this.request, (e) => this.onEvent(e), handlers, () => this.closed);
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
    await this.transport?.close();
    this.handlers.onStatus('closed', reason);
  }
}

class RtcTransport implements Transport {
  private audio = new Audio();
  private context?: AudioContext;
  private raf = 0;

  private constructor(
    private pc: RTCPeerConnection,
    private channel: RTCDataChannel,
    private mic: MediaStream,
  ) {}

  static async open(
    request: Omit<SessionRequest, 'sdp'>,
    onEvent: (event: unknown) => void,
    handlers: LiveHandlers,
    cancelled: () => boolean,
  ): Promise<RtcTransport> {
    let mic: MediaStream;
    const reader = request.mode === 'narration' || request.mode === 'line';
    if (reader) {
      // A reader (the narrator, or an actor given one line) must not hear anyone,
      // or it would stop reading and start talking. It is sent a silent track:
      // no microphone, no permission prompt.
      mic = silence();
    } else {
      try {
        mic = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      } catch {
        throw new Error('The microphone is blocked. Allow microphone access for this site, then try again.');
      }
    }

    const pc = new RTCPeerConnection();
    const channel = pc.createDataChannel('oai-events');
    const transport = new RtcTransport(pc, channel, mic);
    // The listener at the gathering only writes down what the detective says; it is never heard.
    transport.audio.muted = request.mode === 'listen';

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
    this.audio.srcObject = stream;
    this.audio.autoplay = true;
    void this.audio.play().catch(() => undefined);
    // Measure loudness so the portrait can respond to the voice and the room tone can drop under it.
    try {
      this.context = new AudioContext();
      const analyser = this.context.createAnalyser();
      analyser.fftSize = 256;
      this.context.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let frame = 0;
      const tick = () => {
        this.raf = requestAnimationFrame(tick);
        if (frame++ % 2) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) sum += (v - 128) * (v - 128);
        const level = Math.min(1, Math.sqrt(sum / data.length) / 40);
        voiceLevel(level); // the room tone makes way for the voice
        handlers.onLevel(level);
      };
      tick();
    } catch {
      /* without the meter the portrait stays still and the room tone stays at its (low) set level */
    }
  }

  send(event: Record<string, unknown>): void {
    if (this.channel.readyState === 'open') {
      this.channel.send(JSON.stringify({ event_id: `evt_${Date.now().toString(36)}`, ...event }));
    }
  }

  setMuted(muted: boolean): void {
    this.mic.getAudioTracks().forEach((t) => (t.enabled = !muted));
  }

  async close(): Promise<void> {
    cancelAnimationFrame(this.raf);
    this.send({ type: 'session.close' });
    // Give the close request a moment to leave before tearing the connection down.
    await new Promise((r) => setTimeout(r, 250));
    this.mic.getTracks().forEach((t) => t.stop());
    this.channel.close();
    this.pc.close();
    this.audio.srcObject = null;
    void this.context?.close().catch(() => undefined);
  }
}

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
