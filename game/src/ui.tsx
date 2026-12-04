// Small shared pieces: icons, the briefing narration player and the typed report.
import { useEffect, useRef, useState } from 'react';
import { asset, caseNumber } from './cases';
import { LiveSession } from './live/session';
import { useStore } from './store';
import type { PublicCase } from './shared';

const PATHS: Record<string, string> = {
  back: 'M15 5l-7 7 7 7',
  play: 'M7 4.5v15l12-7.5z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',
  micOff: 'M4 4l16 16M9 9v3a3 3 0 0 0 5 2.2M15 11V6a3 3 0 0 0-5.7-1.3M6 11a6 6 0 0 0 9.5 4.9M18 11a6 6 0 0 1-.5 2.4M12 17v4M9 21h6',
  folder: 'M3 7a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  file: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  close: 'M6 6l12 12M18 6L6 18',
  pin: 'M12 17v4M8 4h8l-1 6 3 3v2H6v-2l3-3z',
  keys: 'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8',
  help: 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
};

export function Icon({ name, filled }: { name: keyof typeof PATHS; filled?: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Reads the briefing aloud. If the case has a recording it is played as a file.
 * Otherwise the live voice model reads it: a session that is given no
 * microphone, told to read word for word, and closed when it reaches the end,
 * so it behaves as a reader and never as a conversation.
 */
export function Narration({ c, autoPlay }: { c: PublicCase; autoPlay?: boolean }) {
  const quiet = useStore((s) => s.input) === 'text';
  const play = autoPlay && !quiet;
  return c.narration ? <Recording src={c.narration} autoPlay={play} /> : <LiveReader c={c} autoPlay={play} />;
}

function Recording({ src, autoPlay }: { src: string; autoPlay?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  useEffect(() => {
    // Browsers may refuse to start sound without a tap; the play button then does it.
    if (autoPlay) void audio.current?.play().catch(() => undefined);
  }, [autoPlay]);

  const toggle = () => (audio.current?.paused ? void audio.current.play().catch(() => undefined) : audio.current?.pause());

  return (
    <div className="narration">
      <audio
        ref={audio}
        src={asset(src)}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
      />
      <button className="narration-toggle" onClick={toggle} aria-label={playing ? 'Pause the narration' : 'Play the narration'}>
        <Icon name={playing ? 'pause' : 'play'} filled />
      </button>
      <input
        className="narration-bar"
        type="range"
        min={0}
        max={length || 1}
        step={0.1}
        value={time}
        aria-label="Narration position"
        style={{ '--played': `${length ? (time / length) * 100 : 0}%` } as React.CSSProperties}
        onChange={(e) => audio.current && (audio.current.currentTime = Number(e.target.value))}
      />
      <span className="narration-time">{clock(time)} / {length ? clock(length) : '-:--'}</span>
    </div>
  );
}

type ReaderState = 'idle' | 'connecting' | 'reading' | 'done' | 'error';

function LiveReader({ c, autoPlay }: { c: PublicCase; autoPlay?: boolean }) {
  const [state, setState] = useState<ReaderState>('idle');
  const [detail, setDetail] = useState('');
  const [progress, setProgress] = useState(0);
  const session = useRef<LiveSession | null>(null);
  const watch = useRef<ReturnType<typeof setInterval>>(undefined);

  const stop = (next: ReaderState = 'idle') => {
    clearInterval(watch.current);
    void session.current?.close();
    session.current = null;
    setState(next);
  };

  const start = () => {
    if (session.current) return;
    // How much has been read, judged from the transcript against the text's length.
    const total = c.introText.replace(/\s+/g, ' ').length;
    let spoken = 0; // characters in finished lines
    let current = 0; // characters in the line being spoken
    let lastHeard = Date.now();
    setProgress(0);
    setDetail('');
    setState('connecting');

    const live = new LiveSession(
      { caseId: c.id, characterId: 'narrator', mode: 'narration' },
      {
        onStatus: (status, d) => {
          if (status === 'live') setState('reading');
          if (status === 'error') {
            setDetail(d ?? 'The narrator could not be reached.');
            stop('error');
          }
        },
        onCaption: (speaker, text) => {
          if (speaker !== 'assistant') return;
          current = text.length;
          lastHeard = Date.now();
          setProgress(Math.min(1, (spoken + current) / total));
        },
        onTurn: (speaker, text) => {
          if (speaker !== 'assistant') return;
          spoken += text.length + 1;
          current = 0;
        },
        onThinking: () => undefined,
        onLevel: () => undefined,
      },
    );
    session.current = live;
    void live.start();

    // There is no "finished speaking" signal, so the reading is over when the
    // narrator has covered nearly all the text and gone quiet, or has simply
    // been silent for a long while. Then the session is closed: it is never
    // left open to be talked to.
    watch.current = setInterval(() => {
      const quiet = Date.now() - lastHeard;
      const covered = (spoken + current) / total;
      if ((covered > 0.85 && quiet > 3000) || (covered > 0 && quiet > 9000) || quiet > 30000) stop(covered > 0.5 ? 'done' : 'idle');
    }, 500);
  };

  useEffect(() => {
    if (autoPlay) start();
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const busy = state === 'connecting' || state === 'reading';
  const label =
    state === 'connecting' ? 'Fetching the narrator' : state === 'reading' ? 'Reading the report aloud' : state === 'done' ? 'End of report' : state === 'error' ? detail : 'Have the report read to you';

  return (
    <div className="narration" role="group" aria-label="Narration">
      <button className="narration-toggle" onClick={() => (busy ? stop() : start())} aria-label={busy ? 'Stop the narration' : 'Read the report aloud'}>
        <Icon name={busy ? 'pause' : 'play'} filled />
      </button>
      <div className="narration-live">
        <span className="narration-label" role="status">{label}</span>
        <span className="narration-track" aria-hidden="true"><span style={{ width: `${Math.round(progress * 100)}%` }} /></span>
      </div>
      <span className="narration-time">{busy ? `${Math.round(progress * 100)}%` : ''}</span>
    </div>
  );
}

/** The typed incident report: the whole briefing, shown at once. */
export function Report({ c, autoPlay }: { c: PublicCase; autoPlay?: boolean }) {
  return (
    <article className="sheet report">
      <img className="prop prop-coffee" src={asset('art/coffee.webp')} alt="" />
      <header className="report-head">
        <p className="typed-label">Incident report, case no. {caseNumber(c.id)}</p>
        <h1 className="report-title">{c.title}</h1>
        <p className="typed">{c.era}</p>
      </header>
      <figure className="print report-photo">
        <img className="prop prop-tape" src={asset('art/tape.webp')} alt="" />
        <img src={asset(c.crimeScene.image)} alt={`The scene: ${c.crimeScene.location}`} />
      </figure>
      <dl className="form">
        <div><dt>Victim</dt><dd>{c.crimeScene.victimName}</dd></div>
        <div><dt>Time of death</dt><dd>{c.crimeScene.timeOfDeath}</dd></div>
        <div><dt>Found at</dt><dd>{c.crimeScene.location}</dd></div>
        <div><dt>Cause</dt><dd>{c.crimeScene.causeOfDeath}</dd></div>
      </dl>
      <Narration c={c} autoPlay={autoPlay} />
      <div className="report-body">
        {c.introText.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  );
}
