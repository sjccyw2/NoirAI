// Whether developer mode is on: `?dev` in the address switches it on, and it stays on until the tab is closed.
// Its panel is dev.ts. It is told apart here, on its own, because the trial of the arc across cases (arc.ts) is
// shown only in developer mode and the panel in turn draws on the arc.
const KEY = 'five-liars.dev';

export const DEV_MODE = (() => {
  try {
    // Anywhere in the address will do, including run onto the end of another setting ("?api=…?voicecheck").
    if (/[?&#](dev|voice(check|test))\b/i.test(location.href)) sessionStorage.setItem(KEY, '1');
    return Boolean(sessionStorage.getItem(KEY));
  } catch {
    return false;
  }
})();
