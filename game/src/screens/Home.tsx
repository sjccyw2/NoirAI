import { useEffect, useState } from 'react';
import { CASES, PARTNER_FIRST, asset, caseNumber } from '../cases';
import { useStore } from '../store';
import { TOUR_CASE, useTour } from '../tour';
import { canFullScreen, Corner, Icon, Wordmark } from '../ui';

/** The cover: a title screen with a menu, as a game has. The case files are a place you go to. */
export function Home() {
  const go = useStore((s) => s.go);
  const cases = useStore((s) => s.cases);
  const input = useStore((s) => s.input);
  const setInput = useStore((s) => s.setInput);
  const [leaving, setLeaving] = useState(false);
  const [help, setHelp] = useState(false);
  const touring = useTour((s) => s.on);
  const restartTour = useTour((s) => s.restart);
  const first = CASES[0];
  /** The first case, from its beginning. */
  const firstCase = { name: first.opening ? 'open' : 'brief', caseId: TOUR_CASE } as const;
  // Someone who has not opened the first case yet, with the tour still to come, is shown where to begin.
  const begin = touring && !cases[TOUR_CASE]?.briefed;

  // The most recently opened case that is still unsolved.
  const open = [...CASES].reverse().find((c) => cases[c.id]?.briefed && !cases[c.id]?.result);

  // Opening the files is a moment: the camera pushes in on the desk, then the folders are dealt out.
  const enter = (to: Parameters<typeof go>[0]) => {
    if (leaving) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go(to);
    setLeaving(true);
    setTimeout(() => go(to), 620);
  };

  useEffect(() => {
    if (!help) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setHelp(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [help]);

  return (
    <main className={`cover ${leaving ? 'is-leaving' : ''}`}>
      <div className="cover-art" style={{ backgroundImage: `url("${asset('art/hero.webp')}")` }} />
      <div className="cover-rain" aria-hidden="true" />
      <div className="cover-shade" />

      <div className="cover-corner"><Corner /></div>

      <div className="cover-body">
        <Wordmark />
        <p className="cover-line">Question the suspects. Find the truth.</p>

        <nav className="menu" aria-label="Main menu">
          {begin && (
            <button className="menu-item menu-item-first" onClick={() => enter(firstCase)}>
              <span className="menu-label">Start here</span>
              <span className="menu-note">Case {caseNumber(TOUR_CASE)}, {first.title}. {PARTNER_FIRST} shows you round.</span>
            </button>
          )}
          {open && (
            <button className="menu-item" onClick={() => enter({ name: 'board', caseId: open.id })}>
              <span className="menu-label">Continue</span>
              <span className="menu-note">Case {caseNumber(open.id)}, {open.title}</span>
            </button>
          )}
          <button className="menu-item" onClick={() => enter({ name: 'files' })}>
            <span className="menu-label">Case files</span>
            <span className="menu-note">{CASES.filter((c) => cases[c.id]?.result?.correct).length} of {CASES.length} closed</span>
          </button>
          <button className="menu-item" onClick={() => setHelp(true)}>
            <span className="menu-label">How to play</span>
          </button>
        </nav>

        <div className="cover-setting" role="group" aria-label="How you talk to suspects">
          <span>Play by</span>
          <button className={input === 'voice' ? 'is-on' : ''} aria-pressed={input === 'voice'} onClick={() => setInput('voice')}><Icon name="mic" />Voice</button>
          <button className={input === 'text' ? 'is-on' : ''} aria-pressed={input === 'text'} onClick={() => setInput('text')}><Icon name="keys" />Typing</button>
        </div>
      </div>

      {help && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="h-help" onClick={(e) => e.target === e.currentTarget && setHelp(false)}>
          <div className="sheet howto">
            <p className="typed-label">Standing orders</p>
            <h2 id="h-help" className="report-title">How to play</h2>
            <ol className="howto-steps typed">
              <li><strong>Read the briefing.</strong> Each case opens with the incident report: who died, where, and what was found.</li>
              <li><strong>Question the suspects.</strong> Sit across from each one and ask your questions aloud, or type them. Everyone has a story, and most of the stories have a hole in them.</li>
              <li><strong>Press where it hurts.</strong> Put evidence in front of them, or quote what someone else said. A vague guess gets you nothing; a specific, backed-up claim makes people crack.</li>
              <li><strong>Think it through with {PARTNER_FIRST}.</strong> Your partner knows only what you know, but he is good at spotting what does not add up. You can also tell him what to do: "{PARTNER_FIRST}, bring me the doctor."</li>
              <li><strong>Gather the suspects.</strong> When you know, say "{PARTNER_FIRST}, let's bring the suspects in". Name the killer to their face: the right name closes the case. {PARTNER_FIRST} then asks you how it was done and why, and each one you can show is a star on the verdict, as is bringing out what the others were hiding. You get one accusation per case.</li>
            </ol>
            {/* A phone browser that cannot fill the screen can still run the game without its bars, from the Home Screen. */}
            {!canFullScreen() && !matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches && (
              <p className="howto-tip typed">To play full screen on an iPhone, tap Share, then "Add to Home Screen", and open the game from there.</p>
            )}
            <div className="howto-tour">
              <button className="btn btn-ink" onClick={() => setHelp(false)}>Close</button>
              {/* The tour of the first case, for anyone who skipped it or would like it again. A closed case keeps its verdict; the tour is in its file. */}
              <button
                className="btn btn-ink"
                onClick={() => {
                  restartTour();
                  setHelp(false);
                  enter(cases[TOUR_CASE]?.briefed ? { name: 'board', caseId: TOUR_CASE } : firstCase);
                }}
              >
                Have {PARTNER_FIRST} show you round
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
