// A fresh start, asked for from developer mode ("Clear memory" in dev.ts).
//
// The forgetting is done here, at the very start of the next load, before
// anything has read what was saved: a screen that is being left may write its
// last lines down on the way out, and that must not bring the old game back.
// The server's address and the access code are kept, and so is developer mode's playtester key
// (autoplay.ts). They are how the game is
// reached, not something the player did.

/** Set (for this tab) to ask for everything the game remembers to be forgotten on the next load. */
export const WIPE = 'five-liars.wipe';

try {
  if (sessionStorage.getItem(WIPE)) {
    sessionStorage.removeItem(WIPE);
    // The old name's keys go too, or legacy.ts would carry a saved game straight back over.
    for (const key of Object.keys(localStorage)) {
      if (/^(five-liars|noir)/.test(key) && !/\.(api|code|key)$/.test(key)) localStorage.removeItem(key);
    }
  }
} catch {
  /* storage is unavailable (private browsing): there is nothing to forget */
}
