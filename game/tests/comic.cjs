// The motion comic and the verdict that follows it, in mock mode: no server, no microphone.
//   npm run build && node tests/comic.cjs
// SHOTS=<directory> saves screenshots. DIST=<directory> serves a build made somewhere other than dist/.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4182;
const BASE = `http://localhost:${PORT}/?mock`;
const shots = process.env.SHOTS;
const cases = require('../src/generated/cases.json');
const c1 = cases.find((c) => c.id === 'case_001');
const NAMES = c1.suspects.map((s) => s.name);
const PANELS = c1.opening.panels;
const LINEUP = PANELS.findIndex((p) => p.image === 'lineup') + 1; // panels are counted from one on screen
const LAST = PANELS.length;

// What the Worker sends back after an accusation in a case with a closing comic.
const verdict = (accusedId) => {
  const person = (id) => ({ id, name: c1.suspects.find((s) => s.id === id).name, secret: 'Placeholder secret.', reveal: 'Placeholder explanation.' });
  return {
    correct: accusedId === 's_003',
    killer: person('s_003'),
    accused: person(accusedId),
    suspects: c1.suspects.map((s) => person(s.id)),
    finale: { panels: PANELS.filter((p) => p.image !== 'lineup').slice(0, 3) },
  };
};
// How the gathering went: whose secrets came out, whether the method and motive were shown, and how it ended.
const room = (accused, cleared, how, why, outcome) => ({ cleared, accused, how, why, outcome });
const fileOf = (result, summation) => ({ briefed: true, log: {}, revealed: {}, pressure: {}, pins: [], result, ...(summation ? { summation } : {}) });

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...(process.env.DIST ? ['--outDir', process.env.DIST] : [])], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const errors = [];
  let page;
  let size = '';

  /**
   * A fresh browser profile at a given size. `saved` is what is already in the game's storage: cases, input, sound.
   * The comics' recordings are set aside, so that the live narrator reads, unless `recordings` is asked for.
   */
  const open = async (viewport, saved, { recordings = false, ...options } = {}) => {
    const context = await toured(await browser.newContext({ viewport, deviceScaleFactor: 1, ...options }));
    if (!recordings) await context.addInitScript(() => (window.__noRecordings = true));
    if (saved) {
      // Seeded once, so that a reload keeps whatever the game has saved since.
      await context.addInitScript((json) => {
        if (sessionStorage.getItem('seeded')) return;
        sessionStorage.setItem('seeded', '1');
        localStorage.setItem('five-liars', json);
      }, JSON.stringify({ state: { cases: {}, input: 'voice', sound: true, ...saved }, version: 0 }));
    }
    await context.addInitScript(() => {
      // The screen lock a phone offers, counted: how many are held at once, and how often one was asked for.
      const W = (window.__wake = { held: 0, asked: 0 });
      const request = async () => {
        W.asked += 1;
        W.held += 1;
        const lock = new EventTarget();
        lock.release = async () => {
          W.held -= 1;
          lock.dispatchEvent(new Event('release'));
        };
        return lock;
      };
      Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request } });
    });
    page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    size = `${viewport.width}x${viewport.height}`;
    return context;
  };
  // A screenshot waits out the fade between pictures. The wait is kept without SHOTS, so the run is the same either way.
  const shot = async (name) => (await page.waitForTimeout(700), shots && page.screenshot({ path: path.join(shots, `${size}-${name}.png`) }));
  const comic = () => page.locator('.comic');
  const panel = async () => Number(await comic().getAttribute('data-panel'));
  const pace = () => comic().getAttribute('data-pace');
  const atPanel = (n, timeout = 15000) => page.waitForFunction((want) => document.querySelector('.comic')?.dataset.panel === String(want), n, { timeout });
  const atPace = (want, timeout = 5000) => page.waitForFunction((p) => document.querySelector('.comic')?.dataset.pace === p, want, { timeout });
  const tapNext = () => page.mouse.click(page.viewportSize().width * 0.8, page.viewportSize().height * 0.45);
  const tapBack = () => page.mouse.click(page.viewportSize().width * 0.12, page.viewportSize().height * 0.45);
  const dealt = () => page.locator('.comic-shot-lineup').last().locator('.comic-place.is-shown');
  const pips = () => page.locator('.comic-pips span').evaluateAll((els) => els.map((el) => new DOMMatrix(getComputedStyle(el).transform).a));
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem('five-liars')).state);
  const hash = () => new URL(page.url()).hash;

  try {
    // ---------- The cold open, with the (mock) narrator, on a phone and on a desktop ----------
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
      const phone = viewport.width < 600;
      const context = await open(viewport);
      // An unopened case with a cold open starts with it.
      await page.goto(`${BASE}#/files`);
      await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
      await comic().waitFor();
      assert.equal(hash(), '#/case/case_001/open', 'the cold open has its own address');

      // Panel one is up at once, filling the screen, with its lettered line and the narrator's words.
      assert.equal(await panel(), 1, 'the comic starts on its first panel without waiting for anyone');
      const box = await comic().boundingBox();
      assert.deepEqual([box.x, box.y, box.width, box.height], [0, 0, viewport.width, viewport.height], 'the comic fills the screen');
      await page.getByText(PANELS[0].caption, { exact: true }).waitFor(); // typed out, a key at a time
      assert.equal((await page.locator('.comic-say').innerText()).replace(/\s+/g, ' ').trim(), PANELS[0].say, 'the narrator\'s line is there to read');
      assert.equal(await page.locator('.comic-pips li').count(), LAST, 'one pip for each panel');

      // The picture: full height. On a phone its sides run off the screen; on a wide window it stands in the middle over a blurred copy of itself.
      const art = await page.locator('.comic-art').last().evaluate((el) => {
        const frame = el.parentElement.getBoundingClientRect();
        const style = getComputedStyle(el);
        return { frameX: frame.x, frameW: frame.width, h: el.offsetHeight, w: el.offsetWidth, fit: style.objectFit, move: style.animationName, fill: getComputedStyle(document.querySelector('.comic-fill')).display };
      });
      assert.equal(art.h, viewport.height, 'the picture is shown at the full height of the screen');
      assert.equal(art.fit, 'cover');
      assert.equal(art.move, 'comic-move', 'the picture has a camera move');
      if (phone) {
        assert.ok(art.frameW === viewport.width && art.w > viewport.width && art.fill === 'none', `on a phone the picture is full-bleed: ${JSON.stringify(art)}`);
      } else {
        assert.ok(Math.abs(art.frameW - 600) <= 1 && Math.abs(art.frameX - 420) <= 1 && art.fill === 'block', `on a wide window the upright picture is centred over a blurred copy: ${JSON.stringify(art)}`);
      }

      // The narrator reads, and the pictures follow him.
      await atPace('live');
      assert.ok(await page.evaluate(() => Boolean(window.__mockReaders)), 'a narrator session is open');
      await shot('1-panel');
      await atPanel(2);
      assert.equal(await pace(), 'live', 'the second panel came up by following the narrator');
      await page.getByText(PANELS[1].caption, { exact: true }).waitFor();
      const filled = await pips();
      assert.ok(filled[0] === 1 && filled[1] > 0 && filled[1] < 1 && filled[2] === 0, `pips fill as the panels play: ${filled.map((n) => n.toFixed(2))}`);
      const moves = await page.locator('.comic-art').last().evaluate((el) => el.className);
      assert.ok(/comic-move-1/.test(moves), 'each panel has its own camera move');
      await shot('2-panel');

      // The line-up: five prints dealt onto the desk one at a time as they are named.
      await atPanel(LINEUP, 30000);
      assert.equal(await pace(), 'live');
      assert.ok((await dealt().count()) < 5, 'the suspects are not all there at the start of the panel');
      await page.waitForFunction(() => document.querySelectorAll('.comic-shot-lineup:last-child .comic-place.is-shown').length >= 2);
      assert.ok((await dealt().count()) < 5, 'they arrive one at a time');
      await page.waitForFunction(() => document.querySelectorAll('.comic-shot-lineup:last-child .comic-place.is-shown').length === 5);
      assert.deepEqual(await dealt().locator('.placard-name').allTextContents(), NAMES, 'the line-up shows the five suspects by name, in order');
      await shot('4-lineup');
      const words = await page.locator('.comic-words').boundingBox();
      const prints = await dealt().evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), bottom: Math.round(r.bottom), right: Math.round(r.right) })));
      assert.ok(prints.every((r) => r.w >= 100 && r.x >= 0 && r.right <= viewport.width && r.y > 60 && r.bottom <= words.y + 8), `every print is a proper size, on screen and clear of the words: ${JSON.stringify(prints)}`);
      if (!phone) assert.ok(prints.every((r) => Math.abs(r.y - prints[0].y) < 24), 'on a wide window the five stand in one row');

      // Moving by hand: the right of the picture goes on, the left third goes back. A live reading cannot be moved,
      // so the narrator is hung up on and called again to read from the panel the player has turned to.
      const reading = () => page.evaluate(() => window.__mockScript);
      const fromPanel = (n) => PANELS.slice(n - 1).map((p) => p.say).join(' ');
      await tapNext();
      await atPanel(LINEUP + 1, 2000);
      await atPace('live', 4000);
      assert.equal(await reading(), fromPanel(LINEUP + 1), 'the narrator reads on from the panel turned to');
      assert.equal(await page.evaluate(() => window.__mockReaders), 1, 'one narrator: the one before was hung up on');
      await page.waitForFunction(() => document.querySelectorAll('.comic-say .is-said').length > 2, null, { timeout: 5000 }); // and the words light as he says them
      await tapBack();
      await atPanel(LINEUP, 2000);
      // The keyboard does the same. Turning several pictures quickly calls him once, for the one the player stops on.
      await page.keyboard.press('ArrowRight');
      await atPanel(LINEUP + 1, 2000);
      await page.keyboard.press('ArrowLeft');
      await atPanel(LINEUP, 2000);
      await page.keyboard.press('Space');
      await atPanel(LINEUP + 1, 2000);
      await tapBack(); // a touch again, so the keyboard is not what is in use when the comic ends
      assert.equal(await page.evaluate(() => window.__mockReaders ?? 0), 0, 'nobody is called while the pictures are still being turned');
      await atPace('live', 4000);
      assert.equal(await reading(), fromPanel(LINEUP), 'he is called for the panel the player stopped on');
      assert.equal(await page.evaluate(() => window.__mockReaders), 1);
      assert.ok((await dealt().count()) < 5, 'read again, the line-up deals the suspects out again');

      // Pause holds the panel; play lets it go, and the narrator starts the panel again.
      // A comic that is playing keeps the phone's screen on (nobody is touching it); a paused one lets it dim.
      assert.equal(await page.evaluate(() => window.__wake.held), 1, 'the screen is kept on while the comic plays, by one lock');
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.waitForFunction(() => !window.__mockReaders);
      const held = [await pips(), await page.waitForTimeout(900), await pips()];
      assert.deepEqual(held[0], held[2], 'a paused comic does not move');
      await page.waitForFunction(() => window.__wake.held === 0, null, { timeout: 5000 });
      await page.getByRole('button', { name: 'Play' }).click();
      await page.waitForFunction(() => window.__wake.held === 1, null, { timeout: 5000 });
      await atPace('live', 4000);
      assert.equal(await reading(), fromPanel(LINEUP), 'let go, he reads the panel that was held from its top');
      await page.waitForFunction((was) => {
        const now = [...document.querySelectorAll('.comic-pips span')].map((el) => new DOMMatrix(getComputedStyle(el).transform).a);
        return now[was.at] > 0.05;
      }, { at: LINEUP - 1 }, { timeout: 5000 }); // and the comic plays on

      // The last panel does not go anywhere by itself: when it has played out, the way on appears.
      for (let n = LINEUP + 1; n <= LAST; n++) {
        await tapNext();
        await atPanel(n, 2000);
      }
      const walk = page.getByRole('button', { name: 'Walk the scene' });
      assert.equal(await walk.isVisible(), false, 'the way on is not offered while the last panel is playing');
      assert.equal(await dealt().count(), 5, 'a later line-up shows all five at once');
      await walk.waitFor({ timeout: 15000 });
      assert.equal(await panel(), LAST, 'the last panel stays up');
      await shot('6-last');
      const button = await walk.boundingBox();
      assert.ok(button.height >= 44 && button.y + button.height <= viewport.height, `the way on is a proper button, on screen: ${JSON.stringify(button)}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'nothing scrolls sideways');
      await walk.click();
      await comic().waitFor({ state: 'detached' });
      assert.equal(hash(), '#/case/case_001/scene', 'the comic leads to the scene');
      assert.equal((await stored()).cases.case_001.briefed, true, 'the case is open from then on');

      // The comic is over: the scene took its place, so the browser's Back goes to the case files, not into the comic again.
      await page.goBack();
      await page.waitForFunction(() => location.hash === '#/files');
      // It can be watched again from the case file. Leaving by the browser's Back hangs up on the narrator.
      await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
      await page.getByRole('button', { name: 'The opening' }).click();
      await comic().waitFor();
      await atPace('live');
      await page.goBack();
      await comic().waitFor({ state: 'detached' });
      await page.waitForFunction(() => !window.__mockReaders);
      assert.equal(hash(), '#/case/case_001', 'Back from the comic, watched again, is the case file');
      // Watched again, Skip goes back to the case file it was opened from.
      await page.goForward();
      await comic().waitFor();
      await page.getByRole('button', { name: 'Skip' }).click();
      await comic().waitFor({ state: 'detached' });
      assert.equal(hash(), '#/case/case_001', 'Skip, the second time, leads back to the case file');
      await context.close();
    }

    // ---------- Swiping, as in a phone's stories: left for the next picture, right for the one before ----------
    {
      const viewport = { width: 390, height: 844 };
      const context = await open(viewport, { input: 'text' }, { hasTouch: true, isMobile: true });
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.comic')).touchAction), 'pinch-zoom', 'a drag, and a finger held down, are left to the comic');
      // Real touches, sent the way a finger sends them: down, a run of moves, up.
      const touch = await context.newCDPSession(page);
      const drag = async (from, to, steps = 8) => {
        const at = (k) => [{ x: Math.round(from.x + ((to.x - from.x) * k) / steps), y: Math.round(from.y + ((to.y - from.y) * k) / steps) }];
        await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
        for (let k = 1; k <= steps; k++) {
          await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(k) });
          await page.waitForTimeout(12);
        }
        await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      };
      const mid = viewport.height * 0.45;
      const still = async (n, why) => (await page.waitForTimeout(350), assert.equal(await panel(), n, why));

      await drag({ x: 300, y: mid }, { x: 110, y: mid });
      await atPanel(2, 2000);
      await still(2, 'a swipe turns one picture, not two');
      await drag({ x: 330, y: mid }, { x: 240, y: mid + 20 }); // a short one, and not quite level
      await atPanel(3, 2000);
      await drag({ x: 90, y: mid }, { x: 290, y: mid });
      await atPanel(2, 2000);
      // It goes by the direction of the swipe, not by where on the picture it is made.
      await drag({ x: 130, y: mid }, { x: 20, y: mid }); // leftwards, inside the third that a tap would go back from
      await atPanel(3, 2000);
      await drag({ x: 250, y: mid }, { x: 370, y: mid }); // rightwards, where a tap would go on
      await atPanel(2, 2000);
      // It can start on the words as well as on the picture.
      const words = await page.locator('.comic-words').boundingBox();
      await drag({ x: 300, y: words.y + words.height / 2 }, { x: 120, y: words.y + words.height / 2 });
      await atPanel(3, 2000);
      // A drag up or down is not a swipe, and neither is a nudge.
      await drag({ x: 200, y: 600 }, { x: 215, y: 300 });
      await still(3, 'a drag up the screen turns nothing');
      await drag({ x: 200, y: 300 }, { x: 260, y: 520 });
      await still(3, 'nor does a slanting one');
      await drag({ x: 200, y: mid }, { x: 176, y: mid }, 3);
      await still(3, 'nor does a nudge');
      // A swipe that starts on a control is left to the control.
      const pause = await page.getByRole('button', { name: 'Pause' }).boundingBox();
      await drag({ x: pause.x + pause.width / 2, y: pause.y + pause.height / 2 }, { x: pause.x + pause.width / 2 - 120, y: pause.y + pause.height / 2 });
      await still(3, 'a drag off a button turns nothing');
      // Taps go on working beside it.
      await page.touchscreen.tap(viewport.width * 0.8, mid);
      await atPanel(4, 2000);
      await page.touchscreen.tap(viewport.width * 0.12, mid);
      await atPanel(3, 2000);
      // Back from the first picture there is nowhere to go.
      await drag({ x: 90, y: mid }, { x: 290, y: mid });
      await atPanel(2, 2000);
      await drag({ x: 90, y: mid }, { x: 290, y: mid });
      await atPanel(1, 2000);
      await drag({ x: 90, y: mid }, { x: 290, y: mid });
      await still(1, 'a swipe back from the first picture stays on it');
      // To the end: a swipe past the last picture brings up the way on, and one more takes it.
      for (let n = 2; n <= LAST; n++) {
        await drag({ x: 300, y: mid }, { x: 110, y: mid });
        await atPanel(n, 2000);
      }
      const walk = page.getByRole('button', { name: 'Walk the scene' });
      assert.equal(await walk.isVisible(), false);
      await drag({ x: 300, y: mid }, { x: 110, y: mid });
      await walk.waitFor({ timeout: 2000 });
      assert.equal(await panel(), LAST);
      await drag({ x: 90, y: mid }, { x: 290, y: mid });
      await atPanel(LAST - 1, 2000); // and back is still back
      await drag({ x: 300, y: mid }, { x: 110, y: mid });
      await atPanel(LAST, 2000);
      await drag({ x: 300, y: mid }, { x: 110, y: mid });
      await walk.waitFor({ timeout: 2000 });
      await drag({ x: 300, y: mid }, { x: 110, y: mid });
      await comic().waitFor({ state: 'detached' });
      assert.equal(hash(), '#/case/case_001/scene', 'a swipe on from a comic that has played out leads to the scene');
      await context.close();
    }

    // ---------- A drag with the mouse is a swipe too, and the click that ends it is not also a tap ----------
    {
      const context = await open({ width: 1440, height: 900 }, { input: 'text' });
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      const pull = async (fromX, toX) => {
        await page.mouse.move(fromX, 400);
        await page.mouse.down();
        await page.mouse.move((fromX + toX) / 2, 402, { steps: 4 });
        await page.mouse.move(toX, 404, { steps: 4 });
        await page.mouse.up();
      };
      await pull(1100, 900); // down and up over the same part of the picture: the browser sends a click after it
      await atPanel(2, 2000);
      await page.waitForTimeout(350);
      assert.equal(await panel(), 2, 'a drag with the mouse turns one picture, not two');
      await pull(200, 420);
      await atPanel(1, 2000);
      await page.waitForTimeout(450);
      await tapNext(); // an ordinary click, soon after, is still a click
      await atPanel(2, 2000);
      await context.close();
    }

    // ---------- Held down, the comic runs at twice its speed until it is let go ----------
    {
      // On its timer, with a mouse.
      let context = await open({ width: 1440, height: 900 }, { input: 'text' });
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      const isFast = (want, timeout = 2000) => page.waitForFunction((fast) => document.querySelector('.comic')?.classList.contains('is-fast') === fast, want, { timeout });
      const over = async (read, ms) => {
        const from = await read();
        await page.waitForTimeout(ms);
        return (await read()) - from;
      };
      const firstPip = async () => (await pips())[0];
      const plain = await over(firstPip, 800);
      await page.mouse.move(1100, 400);
      await page.mouse.down();
      await page.waitForTimeout(250);
      assert.equal(await comic().evaluate((el) => el.classList.contains('is-fast')), false, 'a press is not a hold until it has lasted a moment');
      await isFast(true);
      await page.locator('.comic-fast').getByText('2×').waitFor();
      const fast = await over(firstPip, 800);
      assert.ok(fast > 1.6 * plain && fast < 2.4 * plain, `held down, the timer runs twice as fast: ${plain.toFixed(3)} then ${fast.toFixed(3)}`);
      await shot('fast');
      await page.mouse.up();
      await isFast(false);
      assert.equal(await page.locator('.comic-fast').count(), 0);
      await page.waitForTimeout(450);
      assert.equal(await panel(), 1, 'letting go ends the hold and is not also a tap: the picture is not turned');
      const again = await over(firstPip, 800);
      assert.ok(again > 0.7 * plain && again < 1.3 * plain, `let go, it runs at its own speed again: ${again.toFixed(3)}`);
      await tapNext(); // an ordinary tap still turns the picture
      await atPanel(2, 2000);
      // A press that moves is a drag, however long it lasts: it does not hurry the comic.
      await page.mouse.move(1100, 400);
      await page.mouse.down();
      await page.mouse.move(1070, 402, { steps: 3 });
      await page.waitForTimeout(700);
      assert.equal(await comic().evaluate((el) => el.classList.contains('is-fast')), false, 'a drag is not a hold');
      await page.mouse.move(900, 404, { steps: 4 });
      await page.mouse.up();
      await atPanel(3, 2000);
      // Paused, there is nothing to hurry.
      await page.waitForTimeout(450); // the click that ends a drag is not a tap; this one is its own
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Play' }).waitFor();
      await page.mouse.move(700, 400);
      await page.mouse.down();
      await page.waitForTimeout(700);
      assert.equal(await comic().evaluate((el) => el.classList.contains('is-fast')), false, 'a paused comic is not hurried');
      await page.mouse.up();
      await context.close();

      // On a recording, with a finger: the recording itself is played faster, and the pictures keep to its clock.
      context = await open({ width: 390, height: 844 }, undefined, { recordings: true, hasTouch: true, isMobile: true });
      await context.addInitScript(() => {
        const Real = window.Audio;
        window.__tracks = [];
        window.Audio = function Audio(...args) {
          const track = new Real(...args);
          window.__tracks.push(track);
          return track;
        };
        window.Audio.prototype = Real.prototype;
      });
      await page.goto(`${BASE}#/files`);
      await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
      await comic().waitFor();
      await atPace('audio');
      const track = (what) => page.evaluate((key) => window.__tracks.at(-1)[key], what);
      const clock = () => track('currentTime');
      await page.waitForFunction(() => window.__tracks.at(-1).currentTime > 0.3, null, { timeout: 8000 });
      assert.equal(await page.evaluate(() => Boolean(window.__mockReaders)), false, 'a comic with a recording calls no narrator');
      const cdp = await context.newCDPSession(page);
      const finger = (type, points = [{ x: 300, y: 420 }]) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : points });
      await finger('touchStart');
      await isFast(true);
      assert.equal(await track('playbackRate'), 2, 'the recording is played at twice its speed');
      const hurried = await over(clock, 1000);
      assert.ok(hurried > 1.5 && hurried < 2.5, `a second of holding is two of the recording: ${hurried.toFixed(2)}`);
      assert.equal(await pace(), 'audio', 'and the pictures still follow it');
      await page.locator('.comic-fast').getByText('2×').waitFor();
      await shot('fast-finger');
      await finger('touchEnd');
      await isFast(false);
      assert.equal(await track('playbackRate'), 1, 'let go, the recording is played as it was made');
      await page.waitForTimeout(450);
      assert.equal(await panel(), 1, 'lifting the finger does not turn the picture');
      // Held through the end of a picture, the next one comes up by the recording's clock, twice as soon.
      await finger('touchStart');
      await isFast(true);
      await atPanel(2, 6000);
      assert.equal(await comic().evaluate((el) => el.classList.contains('is-fast')), true, 'the hold lasts across pictures');
      await finger('touchEnd');
      await isFast(false);
      await context.close();
    }

    // ---------- Quiet mode: no narrator, the comic runs on its timer ----------
    {
      const context = await open({ width: 390, height: 844 });
      await page.goto(`${BASE}#/`);
      await page.getByRole('button', { name: 'Typing' }).click();
      assert.equal((await stored()).input, 'text');
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      const began = Date.now();
      assert.equal(await pace(), 'timer', 'in quiet mode the comic runs on a timer from the start');
      await page.waitForTimeout(1500);
      assert.equal(await page.evaluate(() => Boolean(window.__mockReaders)), false, 'no narrator session is opened in quiet mode');
      assert.equal(await panel(), 1);
      assert.equal((await page.locator('.comic-say').innerText()).replace(/\s+/g, ' ').trim(), PANELS[0].say, 'the subtitle carries the story');
      await atPanel(2, 14000);
      const took = Date.now() - began;
      assert.ok(took > 5000 && took < 13000, `the first panel stays up for its reading time: ${took} ms`);
      assert.equal(await pace(), 'timer');
      await shot('quiet-2-panel');
      // Turning the sound off does the same for a comic that is being read aloud.
      await context.close();
      await open({ width: 390, height: 844 });
      await page.goto(`${BASE}#/case/case_001/open`);
      await atPace('live');
      await page.getByRole('button', { name: 'Turn sound off' }).click();
      await atPace('timer', 2000);
      await page.waitForFunction(() => !window.__mockReaders);
      // Turned on again, he reads the panel that is up, wherever the comic has got to.
      await tapNext();
      await atPanel(2, 2000);
      await page.waitForTimeout(700);
      assert.equal(await page.evaluate(() => window.__mockReaders ?? 0), 0, 'with the sound off, turning a picture calls nobody');
      await page.getByRole('button', { name: 'Turn sound on' }).click();
      await atPace('live', 4000);
      assert.equal(await page.evaluate(() => window.__mockScript), PANELS.slice(1).map((p) => p.say).join(' '), 'the narrator picks up at the panel that is up');
      await context.close();
    }

    // ---------- Less motion: no camera moves, no typing ----------
    {
      const context = await open({ width: 390, height: 844 }, { input: 'text' }, { reducedMotion: 'reduce' });
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      assert.equal(await page.locator('.comic-art').last().evaluate((el) => getComputedStyle(el).animationName), 'none', 'no camera move when less motion is asked for');
      assert.equal(await page.locator('.comic-untyped').innerText(), '', 'and the caption is there whole');
      await context.close();
    }

    // ---------- A panel whose picture is missing still plays ----------
    {
      const context = await open({ width: 390, height: 844 }, { input: 'text' });
      await page.route(/open-01-.*\.webp/, (route) => route.abort());
      await page.goto(`${BASE}#/case/case_001/open`);
      await comic().waitFor();
      await page.locator('.comic-frame .comic-desk').waitFor(); // the desk stands in for the picture
      await page.getByText(PANELS[0].caption, { exact: true }).waitFor();
      await tapNext();
      await atPanel(2, 2000);
      await context.close();
    }

    // ---------- The verdict: the stamp, the closing comic, then the case made in front of the room ----------
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
      const context = await open(viewport, { cases: { case_001: fileOf(verdict('s_003'), room('s_003', ['s_004'], true, true, 'broken')) } });
      await page.goto(`${BASE}#/case/case_001/verdict`);
      // The beat: the stamp and the one line, for about two seconds.
      await page.locator('.verdict-beat').waitFor();
      const began = Date.now();
      await page.getByRole('heading', { name: 'Case closed' }).waitFor();
      await page.getByText('You named Dr. Silas Vane, and you were right.').waitFor();
      assert.equal(await comic().count(), 0, 'the comic waits for the stamp');
      await shot('7-verdict-beat');
      // Then the closing comic, read by the narrator.
      await comic().waitFor({ timeout: 4000 });
      const beat = Date.now() - began;
      assert.ok(beat > 1400 && beat < 3800, `the beat lasts about two seconds: ${beat} ms`);
      assert.equal(await page.locator('.verdict-beat').count(), 0);
      assert.equal(await page.locator('.comic-pips li').count(), 3, 'the closing comic has the panels the verdict came with');
      await atPace('live');
      await shot('8-closing-comic');
      await atPanel(2);
      await tapNext();
      await atPanel(3, 2000);
      await tapNext(); // past the end: the way on is offered at once
      await page.getByRole('button', { name: 'See the verdict' }).click();
      await comic().waitFor({ state: 'detached' });

      // The sheet: everything the verdict had, and near the top, the case the detective made in the room.
      await page.getByRole('heading', { name: 'Case closed' }).waitFor();
      await page.getByRole('heading', { name: 'Your case in front of the room' }).waitFor();
      const section = page.locator('.summation');
      assert.equal(await section.locator('.summation-points li').count(), 5, 'five stars to earn');
      assert.equal(await section.locator('.summation-points li.is-made').count(), 3, 'the name, the method and the motive are starred; too few of the other secrets came out');
      await section.getByRole('img', { name: '3 of 5 stars' }).waitFor();
      await section.getByText('Solid', { exact: true }).waitFor(); // the killer broke, with secrets still kept
      await section.getByText("Only 1 of the others' secrets came out in front of the room.").waitFor();
      const order = await page.evaluate(() => {
        const top = (sel) => document.querySelector(sel).getBoundingClientRect().top;
        return [top('.verdict-head'), top('.summation'), top('.verdict-killer'), top('.secrets')];
      });
      assert.ok(order[0] < order[1] && order[1] < order[2] && order[2] < order[3], `the case section sits near the top, above what happened: ${order.map(Math.round)}`);
      await page.getByRole('heading', { name: 'What happened' }).waitFor();
      await page.getByRole('button', { name: 'Hear the confession' }).waitFor();
      await page.getByRole('heading', { name: /Secrets: you uncovered 0 of 5/ }).waitFor();
      await page.getByRole('button', { name: 'Start this case over' }).waitFor();
      await section.scrollIntoViewIfNeeded();
      await shot('9-verdict-case'); // by now the stamp has come down
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'the verdict does not scroll sideways');
      assert.equal((await stored()).cases.case_001.closingSeen, true, 'the closing comic is marked as seen');

      // Seen once: a reload opens the sheet directly.
      await page.reload();
      await page.getByRole('heading', { name: 'Your case in front of the room' }).waitFor();
      await page.waitForTimeout(600);
      assert.equal((await page.locator('.verdict-beat').count()) + (await comic().count()), 0, 'no beat and no comic the second time');

      // It can be watched again from the sheet.
      await page.getByRole('button', { name: 'Watch what happened again' }).click();
      await comic().waitFor();
      assert.equal(await panel(), 1);
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.getByRole('heading', { name: 'Your case in front of the room' }).waitFor();
      assert.equal(await comic().count(), 0);
      await page.waitForFunction(() => !window.__mockReaders);
      await context.close();
    }

    // ---------- The grades, a wrong accusation, and a case with no closing comic ----------
    {
      const others = c1.suspects.filter((x) => x.id !== 's_003').map((x) => x.id);
      // Every secret out and a confession; the right name with the method but not the motive; the right name alone.
      // The right name closes the case every time: the stars say how much of it was shown.
      for (const [summation, word, stars] of [
        [room('s_003', others, true, true, 'broken'), 'Airtight', 5],
        [room('s_003', others.slice(0, 2), true, true, 'broken'), 'Sound', 4],
        [room('s_003', [], true, false, 'unproven'), 'Thin', 2],
        [room('s_003', [], false, false, 'unproven'), 'On instinct', 1],
      ]) {
        const context = await open({ width: 390, height: 844 }, { cases: { case_001: { ...fileOf(verdict('s_003'), summation), closingSeen: true } } });
        await page.goto(`${BASE}#/case/case_001/verdict`);
        await page.getByRole('heading', { name: 'Case closed' }).waitFor();
        assert.ok(await page.locator('.verdict-stamp.is-ok').count(), 'a case closed on the right name is stamped in green');
        await page.locator('.summation-grade').getByText(word, { exact: true }).waitFor();
        await page.locator('.summation-grade').getByRole('img', { name: `${stars} of 5 stars` }).waitFor();
        if (word === 'Thin') {
          await page.getByText('You did not show the room why.').waitFor();
          await page.locator('.summation').scrollIntoViewIfNeeded().then(() => shot('9b-verdict-unproven'));
        }
        await context.close();
      }

      // The right name with nothing shown still closes the case: its beat and its comic, under the same stamp.
      let context = await open({ width: 390, height: 844 }, { cases: { case_001: fileOf(verdict('s_003'), room('s_003', [], false, false, 'unproven')) } });
      await page.goto(`${BASE}#/case/case_001/verdict`);
      await page.locator('.verdict-beat').getByRole('heading', { name: 'Case closed' }).waitFor();
      await page.getByText('You named Dr. Silas Vane, and you were right. They admitted nothing, but the case is closed.').waitFor();
      await context.close();

      // The wrong suspect: a tap moves the beat on, and the sheet says the case collapsed.
      context = await open({ width: 390, height: 844 }, { cases: { case_001: fileOf(verdict('s_001'), room('s_001', [], false, false, 'wrong')) } });
      await page.goto(`${BASE}#/case/case_001/verdict`);
      await page.getByRole('heading', { name: 'Wrong suspect' }).waitFor();
      await page.getByText('You named Lady Eleanor Blackwood. The killer was Dr. Silas Vane.').waitFor();
      await shot('7b-verdict-beat-wrong');
      await page.locator('.verdict-beat').click();
      await comic().waitFor({ timeout: 1000 });
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.locator('.summation-grade').getByText('Collapsed', { exact: true }).waitFor();
      await page.locator('.summation-grade').getByRole('img', { name: '0 of 5 stars' }).waitFor();
      await page.getByRole('heading', { name: 'Why Lady Eleanor Blackwood is innocent' }).waitFor();
      assert.equal(await page.getByRole('button', { name: 'Hear the confession' }).count(), 0);
      await page.getByRole('button', { name: 'Watch what happened again' }).waitFor();
      await page.locator('.summation').scrollIntoViewIfNeeded();
      await shot('9c-verdict-wrong');
      await context.close();

      // A case with no closing comic looks as it always did: the sheet at once, nothing to watch.
      const plain = verdict('s_003');
      delete plain.finale;
      context = await open({ width: 390, height: 844 }, { cases: { case_001: fileOf(plain) } });
      await page.goto(`${BASE}#/case/case_001/verdict`);
      await page.getByRole('heading', { name: 'Case closed' }).waitFor();
      await page.getByRole('button', { name: 'Hear the confession' }).waitFor();
      assert.equal((await page.locator('.verdict-beat').count()) + (await comic().count()), 0, 'no beat and no comic without a closing comic');
      assert.equal(await page.getByRole('button', { name: 'Watch what happened again' }).count(), 0);
      await context.close();
    }

    assert.deepEqual(errors, [], 'no uncaught page errors');
    console.log('Comic tests passed.');
  } catch (err) {
    await shot('failure').catch(() => undefined);
    console.error('Comic tests FAILED:', err.message, errors);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.kill();
  }
})();
