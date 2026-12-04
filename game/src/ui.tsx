// Small shared pieces: icons, the briefing narration player and the typed report.
import { useEffect, useRef, useState } from 'react';
import { asset, caseNumber } from './cases';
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
};

export function Icon({ name, filled }: { name: keyof typeof PATHS; filled?: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Plays the recorded briefing. Renders nothing for a case that has no recording. */
export function Narration({ src, autoPlay }: { src: string | null; autoPlay?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  useEffect(() => {
    // Browsers may refuse to start sound without a tap; the play button then does it.
    if (autoPlay) void audio.current?.play().catch(() => undefined);
  }, [autoPlay]);

  if (!src) return null;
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
      <Narration src={c.narration} autoPlay={autoPlay} />
      <div className="report-body">
        {c.introText.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  );
}
