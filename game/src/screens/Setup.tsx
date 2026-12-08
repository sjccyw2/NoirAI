import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MOCK } from '../api';
import { PARTNER_NAME, PARTNER_ROLE, asset, partnerPortrait } from '../cases';
import { rouseSound, soundContext } from '../sound';
import { useStore } from '../store';
import { SETUP_LINES, TOUR_CASE, Words, finishSetup, readyVoice, useConanVoice, useSpot, useTour } from '../tour';
import { canFullScreen, Corner, Icon } from '../ui';

/** Where the two of them have got to. */
type At = 'hello' | 'how' | 'mic' | 'keys' | 'go';
/**
 * The microphone: not asked for yet, being asked for, open and waiting for a word, open and still waiting after a
 * while, heard, or refused.
 */
type Mic = 'ask' | 'asking' | 'listening' | 'quiet' | 'heard' | 'blocked';

/** How long the microphone is given to hear a word before Conan says he cannot hear one. */
const QUIET_MS = 8000;
/**
 * How loud counts as someone speaking, and for how many readings (about a sixth of a second of voice).
 * A quieter reading takes one away instead of starting the count again: speech has gaps in it.
 */
const SPEECH = 0.08;
const SPEECH_READINGS = 10;

/**
 * A phone that has just given the microphone back takes about a second to hand its speaker over from a call to
 * music, and what Conan says next is heard that much late. For this long after the microphone is given back, his
 * words wait for his voice, so the two arrive together; and they never wait longer than HELD_MOST.
 */
const SETTLING_MS = 4000;
const HELD_MOST_MS = 2500;

/** Opens the microphone and reports how loud it is, many times a second, until the function it returns is called. */
async function listen(onLevel: (level: number) => void): Promise<() => void> {
  const mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  let frame = 0;
  let source: MediaStreamAudioSourceNode | undefined;
  // The meter lives in the game's one audio context, like the voice line's.
  const context = soundContext();
  if (context) {
    rouseSound();
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    source = context.createMediaStreamSource(mic);
    source.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const read = () => {
      frame = requestAnimationFrame(read);
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) sum += (v - 128) * (v - 128);
      onLevel(Math.min(1, Math.sqrt(sum / data.length) / 40));
    };
    read();
  }
  return () => {
    cancelAnimationFrame(frame);
    try {
      source?.disconnect();
    } catch {
      /* already out */
    }
    mic.getTracks().forEach((t) => t.stop());
  };
}

/**
 * Before the first case: Conan introduces himself and settles how the detective will play. It is the one place
 * the game asks for the microphone with a word of explanation first, and checks that it can hear. It looks like
 * his own room, because that is what it is: his face, and his words as subtitles.
 *
 * `opening` is true when the case's comic comes next. `exit` is the way out without going on.
 */
export function Setup({ opening, exit }: { opening: boolean; exit: { label: string; go: () => void } }) {
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const sound = useStore((s) => s.sound);
  const end = useTour((s) => s.end);
  const [at, setAt] = useState<At>('hello');
  const [mic, setMic] = useState<Mic>('ask');
  const stage = useRef<HTMLElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const hangUp = useRef<() => void>(undefined);
  /** When the microphone was last given back. */
  const released = useRef(-Infinity);
  /** His words are being held back until his voice is heard. */
  const [held, setHeld] = useState(false);
  const closeMic = () => {
    if (hangUp.current) released.current = performance.now();
    hangUp.current?.();
    hangUp.current = undefined;
  };

  const L = SETUP_LINES;
  const line = at === 'hello' ? L.hello : at === 'how' ? L.how : at === 'mic' ? L.mic[mic] : at === 'keys' ? (canFullScreen() ? L.keys : L.keysOne) : opening ? L.roll : L.ready;
  // While the microphone is open he keeps quiet, or it would be him it heard.
  const open = at === 'mic' && (mic === 'asking' || mic === 'listening' || mic === 'quiet');
  const speaking = sound && input === 'voice';
  // Just after the microphone has been given back, the words of what he says next wait for his voice.
  useLayoutEffect(() => {
    if (!speaking || open || performance.now() - released.current > SETTLING_MS) return setHeld(false);
    setHeld(true);
    const t = setTimeout(() => setHeld(false), HELD_MOST_MS);
    return () => clearTimeout(t);
  }, [line, speaking, open]);
  useConanVoice(open ? '' : line, stage, () => setHeld(false));
  useEffect(() => readyVoice('setup'), []);

  const spot = useSpot(at, at === 'keys' ? 'corner' : undefined);

  async function allow() {
    setMic('asking');
    // Mock mode has no microphone to ask for.
    if (MOCK) return setMic('heard');
    const began = performance.now();
    let loud = 0;
    try {
      const stop = await listen((level) => {
        meter.current?.style.setProperty('--level', Math.min(1, level * 2.2).toFixed(3));
        // The first moments are not counted: the tail of his own voice may still be in the room.
        if (performance.now() - began < 400) return;
        loud = level > SPEECH ? loud + 1 : Math.max(0, loud - 1);
        if (loud < SPEECH_READINGS || !hangUp.current) return;
        closeMic();
        setMic('heard');
      });
      hangUp.current = stop;
      // With nothing to measure loudness with, having the microphone at all is taken as enough.
      if (!soundContext()) return on();
      setMic('listening');
    } catch {
      setMic('blocked');
    }
  }

  // Nothing heard after a while: he says so, and goes on listening.
  useEffect(() => {
    if (at !== 'mic' || mic !== 'listening') return;
    const t = setTimeout(() => setMic('quiet'), QUIET_MS);
    return () => clearTimeout(t);
  }, [at, mic]);

  // The microphone is given back when this is left, by any road.
  useEffect(() => closeMic, []);

  const type = () => {
    closeMic();
    setInput('text');
    setAt('keys');
  };
  const speak = () => {
    setInput('voice');
    setMic('ask');
    setAt('mic');
  };
  const on = () => {
    closeMic();
    setAt('keys');
  };

  const note =
    at === 'hello'
      ? speaking
        ? 'He is saying this aloud. If you hear nothing, turn the volume up.'
        : input === 'voice'
          ? 'The sound is off, so he is not saying this aloud. The key at the top right turns it on.'
          : ''
      : at === 'how'
        ? 'You can change your mind at any time: every room has a key for it.'
        : at === 'mic' && mic === 'quiet'
          ? 'You can carry on either way, and switch to typing whenever you like.'
          : '';

  return (
    <main className="room setup" ref={stage}>
      <img className="room-backdrop" src={asset(partnerPortrait(TOUR_CASE))} alt="" />
      <div className="room-shade" />

      <header className="room-head">
        <button className="btn btn-quiet setup-back" onClick={exit.go}><Icon name="back" />{exit.label}</button>
        <Corner />
      </header>

      <div className="nameplate">
        <p className="nameplate-role">{PARTNER_ROLE}</p>
        <p className="nameplate-name">{PARTNER_NAME}</p>
      </div>

      <div className="subtitles" aria-live="polite">
        <p className={`subtitle${held ? ' is-held' : ''}`}><Words text={line} /></p>
        {note && <p className="subtitle subtitle-hint">{note}</p>}
      </div>

      <footer className="room-foot setup-foot">
        {open && mic !== 'asking' && (
          <p className="setup-meter typed" role="status">
            <span>Listening</span>
            <span className="setup-level" ref={meter} aria-hidden="true" />
          </p>
        )}
        <div className="setup-actions">
          {at === 'hello' && <button className="btn btn-lamp btn-large" autoFocus onClick={() => setAt('how')}>Next</button>}
          {at === 'how' && (
            <>
              <button className={`btn btn-large ${input === 'voice' ? 'btn-lamp' : ''}`} onClick={speak}><Icon name="mic" />By voice</button>
              <button className={`btn btn-large ${input === 'text' ? 'btn-lamp' : ''}`} onClick={type}><Icon name="keys" />By typing</button>
            </>
          )}
          {at === 'mic' && (mic === 'ask' || mic === 'asking') && (
            <>
              <button className="btn btn-lamp btn-large" disabled={mic === 'asking'} onClick={() => void allow()}><Icon name="mic" />Allow the microphone</button>
              <button className="btn" onClick={type}>Type instead</button>
            </>
          )}
          {at === 'mic' && (mic === 'listening' || mic === 'quiet') && <button className="btn" onClick={on}>Carry on</button>}
          {at === 'mic' && mic === 'heard' && <button className="btn btn-lamp btn-large" onClick={on}>Next</button>}
          {at === 'mic' && mic === 'blocked' && (
            <>
              <button className="btn btn-lamp btn-large" onClick={() => void allow()}>Try again</button>
              <button className="btn btn-large" onClick={type}>Type instead</button>
            </>
          )}
          {at === 'keys' && <button className="btn btn-lamp btn-large" onClick={() => setAt('go')}>Next</button>}
          {at === 'go' && <button className="btn btn-lamp btn-large" onClick={finishSetup}>{opening ? 'Roll it' : "Let's go"}</button>}
        </div>
        <button className="link link-light setup-skip" onClick={end}>Skip the tour</button>
      </footer>

      {/* The lamp on the keys he is pointing at. Nothing is dimmed here: his words are the screen. */}
      {spot?.lamp && (
        <div className="tour tour-bare" aria-hidden="true">
          <div className="tour-lamp" style={spot.lamp} />
        </div>
      )}
    </main>
  );
}
