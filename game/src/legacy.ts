// The game was called Noir AI before it was Five Liars. This file is the only
// place in the game where the old name survives. It carries a player's saved
// progress and access code over to the new names, once, so that nobody loses a
// case in progress; and it remembers the header the server used to read the
// access code from, for the short time a server may not have been updated yet.
const MOVED: [from: string, to: string][] = [
  ['noir-ai-v2', 'five-liars'],
  ['noir.api', 'five-liars.api'],
  ['noir.code', 'five-liars.code'],
];

try {
  for (const [from, to] of MOVED) {
    const old = localStorage.getItem(from);
    if (old === null) continue;
    if (localStorage.getItem(to) === null) localStorage.setItem(to, old);
    localStorage.removeItem(from);
  }
} catch {
  /* storage is unavailable (private browsing); there is nothing to carry over */
}

/** Where the access code was sent before the rename. Used only if the server refuses the new header. */
export const LEGACY_KEY_HEADER = 'X-Noir-Key';
