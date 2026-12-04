// The feel of the keys. Every control that looks like a typewriter key behaves
// like one: it goes down under the finger with a clack, stays down while held,
// and springs back with a small overshoot and a lighter click when let go.
// Typing in a text box sounds like typing, and Enter rings the bell.
//
// The press is driven from here rather than from CSS :active, because a quick
// tap on a phone is over before :active can be seen; a key always stays down
// long enough to register.
import { play } from './sound';

/** Everything styled as a typewriter key. */
const KEYS = '.btn:not(.btn-ink), .key, .narration-toggle, .cover-setting button';
/** Other things that can be pressed: photographs, folders, links, boxes drawn in ink. */
const PRESSABLE = 'button, a, [role="button"], summary';

const MIN_DOWN = 75; // ms a key stays down, however quick the tap
const SPRING = 200; // ms the return takes; matches the key-up animation in styles.css

let held: { el: Element; at: number } | null = null;

function down(el: Element, touch: boolean) {
  if (el.matches(':disabled')) return;
  if (!el.matches(KEYS)) return void play('tap');
  if (held?.el === el) return; // a key held on the keyboard repeats; a typewriter key does not
  el.classList.remove('is-up');
  el.classList.add('is-down');
  held = { el, at: performance.now() };
  // The ivory key is the one that moves the game on; it gets the heavier strike.
  play(el.matches('.btn-lamp') ? 'keyHeavy' : 'key');
  // A short buzz under the thumb, where the phone allows it.
  if (touch) navigator.vibrate?.(8);
}

function up() {
  if (!held) return;
  const { el, at } = held;
  held = null;
  setTimeout(() => {
    el.classList.remove('is-down');
    el.classList.add('is-up');
    play('keyUp');
    setTimeout(() => el.classList.remove('is-up'), SPRING);
  }, Math.max(0, MIN_DOWN - (performance.now() - at)));
}

/** Called once by the app. Returns a function that removes the listeners. */
export function installKeys(): () => void {
  const target = (e: Event) => (e.target as Element | null)?.closest?.(PRESSABLE) ?? null;
  const onPointerDown = (e: PointerEvent) => {
    const el = target(e);
    if (el) down(el, e.pointerType === 'touch');
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const el = e.target as Element | null;
    // Typing a question: each character is a keystroke, and Enter rings the bell at the end of the line.
    if (el?.matches?.('input:not([type="range"]), textarea')) {
      if (e.key === 'Enter') play('bell');
      else if (e.key === ' ') play('space');
      else if (e.key.length === 1 || e.key === 'Backspace') play('type');
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const key = target(e);
    if (key) down(key, false);
  };
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointerup', up, true);
  window.addEventListener('pointercancel', up, true);
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', up, true);
  window.addEventListener('blur', up);
  return () => {
    window.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('pointerup', up, true);
    window.removeEventListener('pointercancel', up, true);
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', up, true);
    window.removeEventListener('blur', up);
  };
}
