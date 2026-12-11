// Small shared pieces: icons, the briefing narration player and the typed report.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset, caseNumber } from './cases';
import { LiveSession } from './live/session';
import type { PublicCase } from './shared';
import { voiceLevel } from './sound';
import { useStore } from './store';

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
  zoom: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4.1-4.1M11 8v6M8 11h6',
  leave: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9',
  accuse: 'M9.5 4h5v4.5l2.5 4.5H7l2.5-4.5zM6 16.5h12M5 20h14',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  shrink: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  sound: 'M4 9.5h3l4.5-4v13L7 14.5H4zM15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11',
  soundOff: 'M4 9.5h3l4.5-4v13L7 14.5H4zM15.5 9.5l5 5M20.5 9.5l-5 5',
  portrait: 'M4 4h16v16H4zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM7.5 20a4.5 4.5 0 0 1 9 0',
};

export function Icon({ name, filled }: { name: keyof typeof PATHS; filled?: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** The game's title, as lettering: five letters in LIARS, and one of them is not like the others. */
export function Wordmark() {
  return (
    <h1 className="wordmark">
      <img src={asset('art/wordmark.webp')} alt="Five Liars" width={960} height={672} />
    </h1>
  );
}

/**
 * The face of the key that gathers the suspects: a lamp hung over a dark room, its light falling in a cone on the
 * people brought in to stand under it. `id` keeps the gradients' names apart where two of these are on a page.
 */
export function Spotlight({ id = 'spot' }: { id?: string }) {
  return (
    <svg className="spot" viewBox="0 0 60 60" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#ffd98a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f2b84f" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id={`${id}-pool`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3cc" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#f2b84f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f2b84f" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* The light: a cone from the lamp's mouth, and the pool it makes on the floor. */}
      <path d="M25.5 15.5h9L53 49H7z" fill={`url(#${id}-beam)`} />
      <ellipse cx="30" cy="48.5" rx="24" ry="6.5" fill={`url(#${id}-pool)`} />
      {/* The people under it, as shapes against the light. */}
      <g fill="#120d06">
        <path d="M19.2 38.2a2.3 2.3 0 1 1 4.6 0 2.3 2.3 0 0 1-4.6 0zM18 49.5c0-5 1.2-8 3.5-8s3.5 3 3.5 8z" />
        <path d="M27.4 35a2.6 2.6 0 1 1 5.2 0 2.6 2.6 0 0 1-5.2 0zM26 50.5c0-6.6 1.4-11.7 4-11.7s4 5.1 4 11.700z" />
        <path d="M36.2 38.200a2.3 2.3 0 1 1 4.6 0 2.3 2.3 0 0 1-4.6 0zM35 49.5c0-5 1.2-8 3.5-8s3.500 3 3.500 8z" />
      </g>
      {/* The lamp: a flex from the ceiling, a shade, and the glow at its mouth. */}
      <path d="M30 0v7" stroke="#8d949a" strokeWidth="1.6" />
      <path d="M26.500 7h7l3.300 8.200H23.200z" fill="#2a3035" stroke="#c9cdd0" strokeWidth="1.1" strokeLinejoin="round" />
      <ellipse cx="30" cy="15.400" rx="5.200" ry="1.500" fill="#fffbe8" />
    </svg>
  );
}

/**
 * A round control with its name underneath, like the buttons on a phone call.
 * Styled as a typewriter key: it sits proud of the surface and sinks when pressed.
 */
export function Key(props: {
  label: string;
  /** Full name for screen readers when the visible label is short. */
  title?: string;
  icon?: keyof typeof PATHS;
  /** oxblood: what cannot be undone. spot: the gathering, a dark room with one lamp. */
  tone?: 'oxblood' | 'spot';
  on?: boolean;
  disabled?: boolean;
  /** The name Conan knows this key by on the tour of the first case (tour.tsx). */
  tour?: string;
  onClick: () => void;
  children?: React.ReactNode;
}) {
  return (
    <span className="key-wrap" data-tour={props.tour}>
      <button
        className={`key ${props.tone ? `key-${props.tone}` : ''} ${props.on ? 'is-on' : ''}`}
        aria-label={props.title ?? props.label}
        aria-pressed={props.on}
        disabled={props.disabled}
        onClick={props.onClick}
      >
        {props.children ?? (props.icon && <Icon name={props.icon} />)}
      </button>
      <span className="key-label" aria-hidden="true">{props.label}</span>
    </span>
  );
}

// Safari on older systems still uses its own names for the full screen calls.
type FsDoc = Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };
const fsDoc = () => document as FsDoc;

/** True where the browser lets a page fill the screen. An iPhone does not: there the game is added to the Home Screen instead. */
export const canFullScreen = () => Boolean(document.fullscreenEnabled ?? fsDoc().webkitFullscreenEnabled);

/**
 * The two fixtures at the top right of every screen: sound on or off, and full
 * screen. The full screen key is absent where the browser cannot do it.
 */
/** The keys at the top right of every screen: sound and full screen, after any the screen adds of its own. */
export function Corner({ children }: { children?: React.ReactNode }) {
  const sound = useStore((s) => s.sound);
  const setSound = useStore((s) => s.setSound);
  const current = () => Boolean(document.fullscreenElement ?? fsDoc().webkitFullscreenElement);
  const [on, setOn] = useState(current);
  useEffect(() => {
    const sync = () => setOn(current());
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  const toggle = () => {
    const root = document.documentElement as FsEl;
    if (on) void (document.exitFullscreen ? document.exitFullscreen().catch(() => undefined) : fsDoc().webkitExitFullscreen?.());
    else void (root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }).catch(() => undefined) : root.webkitRequestFullscreen?.());
  };
  const label = on ? 'Leave full screen' : 'Full screen';
  const soundLabel = sound ? 'Turn sound off' : 'Turn sound on';
  return (
    <span className="corner" data-tour="corner">
      {children}
      <button className="btn btn-quiet btn-icon" aria-label={soundLabel} title={soundLabel} onClick={() => setSound(!sound)}>
        <Icon name={sound ? 'sound' : 'soundOff'} />
      </button>
      {canFullScreen() && (
        <button className="btn btn-quiet btn-icon" aria-label={label} title={label} aria-pressed={on} onClick={toggle}>
          <Icon name={on ? 'shrink' : 'expand'} />
        </button>
      )}
    </span>
  );
}

/**
 * A picture shown on its own over everything, as large as the screen allows, with a key to put it down. Escape puts
 * it down too, and only it: a sheet open underneath stays open. On an upright phone a wide picture is shown tall and
 * wider than the screen, to be dragged across, unless `fit` asks for it whole.
 */
export function Lightbox({ src, alt, fit, onClose }: { src: string; alt: string; fit?: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  // Rendered at the top of the page: a print it came from may be tilted, which would otherwise trap it inside the frame.
  return createPortal(
    <div className={`lightbox${fit ? ' lightbox-fit' : ''}`} role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      {/* A wide picture dragged across on a phone starts on its middle. */}
      <div className="lightbox-pan" ref={(el) => void (el && (el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2))}>
        <img src={src} alt={alt} onLoad={(e) => { const el = e.currentTarget.parentElement!; el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }} />
      </div>
      {!fit && <p className="lightbox-hint typed" aria-hidden="true">Drag to look around</p>}
      <button className="btn btn-quiet lightbox-close" autoFocus onClick={onClose}><Icon name="close" />Close</button>
    </div>,
    document.body,
  );
}

/** A photograph that can be picked up for a closer look. */
export function Zoomable({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="zoomable" onClick={() => setOpen(true)} aria-label={`Look closer: ${alt}`}>
        {children}
        <span className="zoom-hint" aria-hidden="true"><Icon name="zoom" /></span>
      </button>
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Reads the briefing aloud when the player asks for it; it never starts by
 * itself. If the case has a recording it is played as a file. Otherwise the
 * live voice model reads it: a session that is given no microphone, told to
 * read word for word, and closed when it reaches the end, so it behaves as a
 * reader and never as a conversation.
 */
export function Narration({ c }: { c: PublicCase }) {
  return c.narration ? <Recording src={c.narration} /> : <LiveReader c={c} />;
}

function Recording({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  const toggle = () => (audio.current?.paused ? void audio.current.play().catch(() => undefined) : audio.current?.pause());

  return (
    <div className="narration">
      <audio
        ref={audio}
        src={asset(src)}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          setTime(e.currentTarget.currentTime);
          voiceLevel(1); // the room tone makes way for the recording
        }}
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

function LiveReader({ c }: { c: PublicCase }) {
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

  // Leaving the page hangs up on the narrator.
  useEffect(() => () => stop(), []); // eslint-disable-line react-hooks/exhaustive-deps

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
export function Report({ c }: { c: PublicCase }) {
  return (
    <article className="sheet report">
      <img className="prop prop-coffee" src={asset('art/coffee.webp')} alt="" />
      <header className="report-head">
        <p className="typed-label">Incident report, {caseNumber(c.id) ? `case no. ${caseNumber(c.id)}` : 'no number'}</p>
        <h1 className="report-title">{c.title}</h1>
        <p className="typed">{c.era}</p>
      </header>
      <figure className="print report-photo">
        <img className="prop prop-tape" src={asset('art/tape.webp')} alt="" />
        <Zoomable src={asset(c.crimeScene.image)} alt={`The scene: ${c.crimeScene.location}`}>
          <img src={asset(c.crimeScene.image)} alt="" />
        </Zoomable>
      </figure>
      <dl className="form">
        <div><dt>Victim</dt><dd>{c.crimeScene.victimName}</dd></div>
        <div><dt>Time of death</dt><dd>{c.crimeScene.timeOfDeath}</dd></div>
        <div><dt>Found at</dt><dd>{c.crimeScene.location}</dd></div>
        <div><dt>Cause</dt><dd>{c.crimeScene.causeOfDeath}</dd></div>
      </dl>
      <Narration c={c} />
      <div className="report-body">
        {c.introText.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  );
}
