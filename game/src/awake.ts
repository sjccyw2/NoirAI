// Keeps the screen on while the game is playing something to watch or listen to.
//
// A phone dims its screen and then switches it off when it has not been touched for a while. A comic that plays
// by itself and a conversation held by voice are both long stretches with no touch, so without this the screen
// went dark in the middle of them (and a page whose screen is off is a page put away: its voice stops).
//
// Whoever needs the screen calls keepAwake() and calls what it returns when done. The browser's lock is held
// while anyone needs it. The browser takes the lock away whenever the page is hidden, so it is asked for again
// when the page comes back, and on the next touch if the browser said no (a phone saving battery may).

type Sentinel = { release(): Promise<void>; addEventListener(type: 'release', listener: () => void): void };
type WakeLock = { request(type: 'screen'): Promise<Sentinel> };

const LINGER_MS = 2000;

let holders = 0;
let lock: Sentinel | undefined;
let asking = false;
let installed = false;

const wakeLock = (): WakeLock | undefined => (typeof navigator === 'undefined' ? undefined : (navigator as { wakeLock?: WakeLock }).wakeLock);

async function settle(): Promise<void> {
  if (holders > 0) {
    if (lock || asking || document.hidden) return;
    asking = true;
    try {
      const got = await wakeLock()?.request('screen');
      got?.addEventListener('release', () => {
        if (lock === got) lock = undefined;
      });
      lock = got;
    } catch {
      /* refused: asked for again on the next touch or when the page comes back */
    }
    asking = false;
    if (!holders) void settle(); // everyone left while it was being asked for
  } else if (lock) {
    const held = lock;
    lock = undefined;
    await held.release().catch(() => undefined);
  }
}

/** Keeps the screen on until the function it returns is called. */
export function keepAwake(): () => void {
  if (!wakeLock()) return () => undefined;
  if (!installed) {
    installed = true;
    document.addEventListener('visibilitychange', () => void settle());
    window.addEventListener('pointerdown', () => void settle(), true);
  }
  holders += 1;
  void settle();
  let done = false;
  return () => {
    if (done) return;
    done = true;
    // Held a moment longer, so that one voice line following another (the gathering is a run of them) is one stretch.
    setTimeout(() => {
      holders -= 1;
      void settle();
    }, LINGER_MS);
  };
}
