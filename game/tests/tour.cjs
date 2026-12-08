// Conan's tour of the first case, for someone who has never played. Mock mode, except for the microphone check,
// which is given a made-up microphone.
//   npm run build && node tests/tour.cjs
//
// What is checked: a first visit is shown where to start; Conan settles voice or typing before the case opens;
// he stops the detective once at the scene, the case file, a suspect's room and his own desk, with the lamp on
// the thing he is talking about and the slip of paper on the screen; the place keeps its own voice line down
// until he has finished, so there is one voice at a time; and it is given once, can be skipped, and can be asked
// for again.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');

const PORT = 4183;
const BASE = `http://localhost:${PORT}/`;
const shots = process.env.SHOTS; // directory to save screenshots into, optional
const cases = require('../src/generated/cases.json');
const RECORDING = require('./toured.cjs').recording;
const c1 = cases[0];
const other = cases[1];
const suspect = c1.suspects[0];

// What Conan lights at each stop, in order: the name the screen gives the thing, and a few of his words.
// `null` is a line about no one thing. The fourth step at the scene differs between a speaker and a typist.
const SCENE = (typing) => [
  [null, 'Drag to look around'],
  ['count', 'The count is up here'],
  ['where', 'Press Where'],
  typing ? ['say', 'Type it here'] : ['mute', 'unless you press Mute'],
  ['input file', typing ? 'Speak swaps the keyboard' : 'Type swaps your voice'],
];
const FILE = [
  ['suspects', 'Five people, five stories'],
  ['exhibits', 'Everything from the scene'],
  ['notes', 'Your notes'],
  ['conan', "I'm right here"],
  ['gather', 'One accusation a case'],
];
const ROOM = (typing) => [
  [null, typing ? 'you type your question' : 'In there you just talk'],
  ['evidence', 'Evidence puts an exhibit on the table'],
  ['transcript', 'Transcript is every word'],
  ['leave', typing ? 'Type my name first' : 'Start with my name'],
];
const DESK = [
  [null, 'My desk'],
  [null, "That's the tour, boss"],
];
const EVERYTHING = 1 + SCENE().length + FILE.length + ROOM().length + DESK.length;

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const server = spawn(process.execPath, [path.join(__dirname, '../node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort', ...(process.env.DIST ? ['--outDir', process.env.DIST] : [])], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch();
  const errors = [];
  let page;
  let size = '';

  /** A browser profile at a given size. `saved` is what the game has stored already; without it, nobody has played here. */
  const open = async (viewport, { saved, hash = '', search = '?mock', ...options } = {}) => {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, ...options });
    if (saved) {
      await context.addInitScript((json) => {
        if (sessionStorage.getItem('seeded')) return;
        sessionStorage.setItem('seeded', '1');
        localStorage.setItem('five-liars', json);
      }, JSON.stringify({ state: { cases: {}, input: 'voice', sound: true, ...saved }, version: 0 }));
    }
    page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    size = `${viewport.width}x${viewport.height}`;
    await page.goto(`${BASE}${search}${hash}`);
    return context;
  };
  const DESKTOP = { width: 1280, height: 800 };
  const PHONE = { width: 390, height: 780 };
  const shot = async (name) => shots && (await page.waitForTimeout(500), page.screenshot({ path: path.join(shots, `${size}-tour-${name}.png`) }));
  const press = (name) => page.getByRole('button', { name, exact: true }).click();
  const tour = () => page.evaluate(() => JSON.parse(localStorage.getItem('five-liars.tour')).state);
  const game = () => page.evaluate(() => JSON.parse(localStorage.getItem('five-liars')).state);
  const coach = () => page.getByRole('dialog', { name: 'Conan shows you round' });
  /**
   * How many of Conan's lines are being said aloud right now, and whether the place has its own line up. A line of
   * his is a recording where it has one, and a reader's session where it has not: either way it is his one voice.
   */
  const voices = () => page.evaluate(() => ({ readers: ((window.__mockReaders ?? 0) + (window.__recorded ?? 0)), line: Boolean(window.__mockEar) }));
  const fits = async (what) => {
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(wide <= 0, `${what}: nothing runs off the side of the screen (${wide}px)`);
  };
  /** Conan's words in the room he does the setup in. */
  const says = (text) => page.locator('.setup .subtitle').filter({ hasText: text }).first().waitFor({ timeout: 5000 });

  /**
   * One line of Conan's at a stop: the right words, the lamp round the thing he means, the slip on the screen and
   * off the thing where there is room, and the screen behind out of reach. Then on to the next.
   */
  const step = async (stop, [names, words], i, of, speaking) => {
    const what = `${size} ${stop} ${i + 1}`;
    await coach().waitFor({ timeout: 8000 });
    await page.locator('.tour-slip.is-placed').waitFor();
    await page.locator('.tour-line').filter({ hasText: words }).waitFor({ timeout: 5000 });
    assert.equal((await page.locator('.tour-count').innerText()).trim(), `${i + 1} of ${of}`, `${what}: he says how far through he is`);
    assert.equal(await page.evaluate(() => document.getElementById('root').inert), true, `${what}: the screen behind cannot be pressed`);
    await page.waitForTimeout(250); // the lamp follows the page; let it come to rest
    const seen = await page.evaluate((names) => {
      const box = (el) => (({ left, top, right, bottom }) => ({ left, top, right, bottom }))(el.getBoundingClientRect());
      const lamp = document.querySelector('.tour-lamp');
      const things = names
        ? names.split(' ').flatMap((n) => [...document.querySelectorAll(`[data-tour~="${n}"]`)]).filter((el) => el.getClientRects().length)
        : [];
      return { lamp: lamp && box(lamp), slip: box(document.querySelector('.tour-slip')), things: things.map(box), vw: window.innerWidth, vh: window.innerHeight, dim: Boolean(document.querySelector('.tour-shade.is-dim')) };
    }, names);
    const { slip, lamp, vw, vh } = seen;
    assert.ok(slip.left >= 0 && slip.top >= 0 && slip.right <= vw && slip.bottom <= vh, `${what}: the slip is on the screen: ${JSON.stringify(slip)}`);
    if (names) {
      assert.ok(seen.things.length, `${what}: the thing he means ("${names}") is on the screen`);
      assert.ok(lamp, `${what}: the lamp is lit`);
      for (const t of seen.things) {
        // The lamp stops at the edge of the screen; so does the part of the thing that has to be inside it.
        const inside = lamp.left <= Math.max(t.left, 4) + 1 && lamp.top <= Math.max(t.top, 4) + 1 && lamp.right >= Math.min(t.right, vw - 4) - 1 && lamp.bottom >= Math.min(t.bottom, vh - 4) - 1;
        assert.ok(inside, `${what}: the lamp is round "${names}": lamp ${JSON.stringify(lamp)}, thing ${JSON.stringify(t)}`);
      }
      // Where the thing leaves room beside it, the slip is beside it and not over it.
      const room = Math.max(lamp.top, vh - lamp.bottom) >= slip.bottom - slip.top + 28 || Math.max(lamp.left, vw - lamp.right) >= slip.right - slip.left + 28;
      const over = slip.left < lamp.right && slip.right > lamp.left && slip.top < lamp.bottom && slip.bottom > lamp.top;
      if (room) assert.ok(!over, `${what}: the slip does not cover "${names}": slip ${JSON.stringify(slip)}, lamp ${JSON.stringify(lamp)}`);
    } else {
      assert.ok(!lamp && seen.dim, `${what}: with no one thing to light, the whole screen dims`);
    }
    await fits(what);
    // One voice: his, read aloud where the detective plays by voice, and never the place's own line under it.
    if (speaking) await page.waitForFunction(() => ((window.__mockReaders ?? 0) + (window.__recorded ?? 0)) === 1, null, { timeout: 5000 }).catch(() => assert.fail(`${what}: he says the line aloud`));
    const v = await voices();
    assert.ok(v.readers <= 1 && (speaking || v.readers === 0), `${what}: ${speaking ? 'one reader at most' : 'nothing is read aloud to a typist'}: ${v.readers}`);
    assert.equal(v.line, false, `${what}: the place's own line waits for him`);
    await shot(`${stop}-${i + 1}`);
    await page.locator('.tour-foot .btn').click();
  };
  const stopAt = async (stop, steps, speaking) => {
    for (let i = 0; i < steps.length; i++) await step(stop, steps[i], i, steps.length, speaking);
    await coach().waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => document.getElementById('root').inert), false, `${size} ${stop}: the screen is the detective's again`);
    // His last line is hung up, and then the place puts its own line up.
    await page.waitForFunction(() => Boolean(window.__mockEar) && !((window.__mockReaders ?? 0) + (window.__recorded ?? 0)), null, { timeout: 8000 }).catch(() => assert.fail(`${size} ${stop}: the place's own line goes up once he has finished`));
  };

  try {
    // ---------- A first visit, by voice, on a desk: the whole tour ----------
    {
      const context = await open(DESKTOP);
      // The cover shows a newcomer where to begin, and so do the case files.
      const start = page.getByRole('button', { name: /Start here/ });
      await start.waitFor();
      assert.match(await start.innerText(), /The Midnight Whistle[\s\S]*Conan shows you round/);
      assert.deepEqual(await tour(), { on: true, seen: [] }, 'a first visit is written down as one');
      await shot('cover');
      await page.getByRole('button', { name: /Case files/ }).click();
      const first = page.locator('.dossier').first();
      assert.equal((await first.locator('.stamp').innerText()).trim().toLowerCase(), 'start here', 'the first case is stamped as the place to start');
      assert.equal(await page.locator('.dossier .stamp').count(), 1, 'and only the first');
      await first.click();

      // Conan first, before the case's comic: nothing of the case is on the screen or on the line yet.
      await page.locator('.setup').waitFor();
      assert.ok(page.url().endsWith(`#/case/${c1.id}/open`), 'the address is the case opening');
      assert.equal(await page.locator('.comic').count(), 0, 'the comic waits');
      await says('Conan Christie, your partner');
      await page.getByText('He is saying this aloud').waitFor();
      await page.waitForFunction(() => ((window.__mockReaders ?? 0) + (window.__recorded ?? 0)) === 1, null, { timeout: 5000 });
      await shot('setup-hello');
      await press('Next');
      await says('Which will it be?');
      await press('By voice');
      await says('may use the microphone');
      await press('Allow the microphone');
      await says('Loud and clear');
      await press('Next');
      // The two keys at the top right, with the lamp on them.
      await says('Two keys up here');
      await page.locator('.tour-lamp').waitFor();
      await page.waitForTimeout(250);
      const keys = await page.evaluate(() => {
        const box = (el) => (({ left, top, right, bottom }) => ({ left, top, right, bottom }))(el.getBoundingClientRect());
        return { lamp: box(document.querySelector('.tour-lamp')), corner: box(document.querySelector('.setup .corner')) };
      });
      assert.ok(keys.lamp.left <= keys.corner.left && keys.lamp.top <= keys.corner.top && keys.lamp.right >= keys.corner.right && keys.lamp.bottom >= keys.corner.bottom, `the lamp is round the keys: ${JSON.stringify(keys)}`);
      // They are still keys: the lamp does not get in the way of pressing one.
      await press('Turn sound off');
      await page.getByRole('button', { name: 'Turn sound on' }).waitFor();
      await page.waitForFunction(() => !((window.__mockReaders ?? 0) + (window.__recorded ?? 0)), null, { timeout: 5000 }); // with the sound off he stops talking
      await press('Turn sound on');
      await shot('setup-keys');
      await press('Next');
      await says('It plays by itself');
      assert.ok((await voices()).readers <= 1, 'one voice at a time through the setup');
      assert.deepEqual((await tour()).seen, [], 'nothing is ticked off until the setup is finished');
      await press('Roll it');
      await page.locator('.comic').waitFor();
      assert.deepEqual(await tour(), { on: true, seen: ['setup'] });
      assert.equal((await game()).input, 'voice');
      await press('Skip');
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });

      await stopAt('scene', SCENE(false), true);
      // Left half way through a stop, he picks up where he left off, not from the top.
      await page.getByRole('button', { name: 'Open the case file' }).click();
      await step('file', FILE[0], 0, FILE.length, true);
      await step('file', FILE[1], 1, FILE.length, true);
      await page.reload();
      for (let i = 2; i < FILE.length; i++) await step('file', FILE[i], i, FILE.length, true);
      await coach().waitFor({ state: 'detached' });

      // A suspect's room: Conan talks outside the door. The suspect is not on the line and hears none of it.
      await page.getByRole('button', { name: new RegExp(suspect.name) }).first().click();
      await coach().waitFor();
      await page.getByText('Not recording yet').waitFor();
      await stopAt('room', ROOM(false), true);
      assert.equal(await page.getByText('Not recording yet').count(), 0, 'the room is live once he has finished');

      // His own desk, the last stop.
      await press('Back to the case file');
      await page.getByRole('button', { name: 'Ask Conan' }).locator('visible=true').first().click();
      await stopAt('desk', DESK, true);
      const done = await tour();
      assert.equal(done.on, false, 'the tour is over once he has said everything');
      assert.equal(done.seen.length, EVERYTHING, `every line was given once: ${done.seen}`);

      // It is given once: nothing of it comes back, at any of the stops or on the cover.
      for (const hash of ['scene', '', `room/${suspect.id}`, 'partner']) {
        await page.goto(`${BASE}?mock#/case/${c1.id}${hash && `/${hash}`}`);
        await page.reload();
        await page.waitForFunction(() => Boolean(window.__mockEar) || location.hash.split('/').length === 3, null, { timeout: 15000 });
        assert.equal(await coach().count(), 0, `no tour the second time at "${hash || 'the case file'}"`);
      }
      await page.goto(`${BASE}?mock`);
      await page.getByRole('button', { name: /Case files/ }).waitFor();
      assert.equal(await page.getByRole('button', { name: /Start here/ }).count(), 0, 'the cover no longer says where to start');
      await context.close();
    }

    // ---------- His lines recorded: they are played, at once, and no reader is called up ----------
    {
      const context = await open(DESKTOP);
      const keys = await page.evaluate(() => window.__tourKeys());
      const asked = [];
      await context.route('**/audio/tour/index.json', (route) => route.fulfill({ json: keys }));
      await context.route('**/audio/tour/*.mp3', (route) => (asked.push(route.request().url().split('/').pop()), route.fulfill({ contentType: 'audio/wav', body: RECORDING })));
      await page.reload();
      await page.getByRole('button', { name: /Start here/ }).click();
      await page.locator('.setup').waitFor();
      const voice = () => page.evaluate(() => ({ recorded: window.__recorded ?? 0, readers: window.__mockReaders ?? 0 }));
      // His first words are heard within a moment of being read: nothing has to be connected first.
      await page.waitForFunction(() => window.__recorded === 1, null, { timeout: 1500 }).catch(() => assert.fail('the recording of his first line plays at once'));
      assert.ok(asked.length >= 9, `everything he may say during the setup is fetched ahead of time: ${asked.length}`);
      await press('Next');
      await page.waitForTimeout(500);
      assert.deepEqual(await voice(), { recorded: 1, readers: 0 }, 'the next line cuts the last one off: one voice, and it is the recording');
      await press('By voice');
      await press('Allow the microphone');
      await press('Next');
      await press('Next');
      await press('Roll it');
      await page.locator('.comic').waitFor();
      assert.equal((await voice()).recorded, 0, 'he stops when the comic begins');
      await press('Skip');
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      await coach().waitFor();
      await page.waitForFunction(() => window.__recorded === 1, null, { timeout: 2000 });
      assert.equal((await voice()).readers, 0, 'no reader is called up for a line that is recorded');
      // A line with no recording (reworded since, say) is still said, by a reader as before.
      await context.unroute('**/audio/tour/*.mp3');
      await context.route('**/audio/tour/*.mp3', (route) => route.fulfill({ status: 404, body: 'not found' }));
      await page.reload();
      await coach().waitFor();
      await page.waitForFunction(() => window.__mockReaders === 1 && !window.__recorded, null, { timeout: 5000 }).catch(() => assert.fail('a line whose recording cannot be had is said live'));
      await context.close();
    }

    // ---------- A first visit, by typing, on a phone ----------
    {
      const context = await open(PHONE, { hasTouch: true, isMobile: true });
      await page.getByRole('button', { name: /Start here/ }).click();
      await page.locator('.setup').waitFor();
      await fits('the setup on a phone');
      await press('Next');
      await press('By typing');
      // A typist is not asked for the microphone, and Conan says nothing aloud from here on.
      await says('up here');
      assert.equal((await game()).input, 'text', 'the choice is kept');
      await page.waitForFunction(() => !((window.__mockReaders ?? 0) + (window.__recorded ?? 0)), null, { timeout: 5000 });
      await fits('the keys on a phone');
      await shot('setup-keys');
      await press('Next');
      await press('Roll it');
      await page.locator('.comic').waitFor();
      await press('Skip');
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      const typist = async (stop, steps) => {
        for (let i = 0; i < steps.length; i++) await step(stop, steps[i], i, steps.length, false);
        await coach().waitFor({ state: 'detached' });
      };
      await typist('scene', SCENE(true));
      await page.getByRole('button', { name: 'Open the case file' }).click();
      const before = await page.evaluate(() => window.scrollY);
      await typist('file', FILE);
      assert.equal(await page.evaluate(() => window.scrollY), before, 'the case file is put back where it was when he has finished');
      await page.getByRole('button', { name: new RegExp(suspect.name) }).first().click();
      await typist('room', ROOM(true));
      await page.getByLabel(/Say|Type|question/i).first().waitFor();
      await press('Back to the case file');
      await page.getByRole('button', { name: 'Ask Conan' }).locator('visible=true').first().click();
      await typist('desk', DESK);
      assert.equal((await tour()).on, false);
      await context.close();
    }

    // ---------- "Skip the tour", during the setup: straight on with the case, and no more of it ----------
    {
      const context = await open(DESKTOP, { hash: '#/files' });
      await page.locator('.dossier').first().click();
      await page.locator('.setup').waitFor();
      await press('Skip the tour');
      await page.locator('.comic').waitFor();
      assert.equal((await tour()).on, false);
      await press('Skip');
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      await page.waitForFunction(() => Boolean(window.__mockEar), null, { timeout: 8000 });
      assert.equal(await coach().count(), 0, 'no tour at the scene after skipping');
      await context.close();
    }

    // ---------- "Skip the tour", at a stop: the place carries on at once ----------
    {
      const context = await open(DESKTOP, { hash: `#/case/${c1.id}/scene` });
      // Arriving in the middle of the case still starts with Conan; the setup has no comic to hand over to.
      await page.locator('.setup').waitFor();
      await press('Next');
      await press('By typing');
      await press('Next');
      await says("That's all you need");
      await press("Let's go");
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      await coach().waitFor();
      // Enter goes on, because the way on has the focus.
      await page.locator('.tour-line').filter({ hasText: 'Drag to look around' }).waitFor();
      await page.keyboard.press('Enter');
      await page.locator('.tour-line').filter({ hasText: 'The count is up here' }).waitFor();
      await coach().getByRole('button', { name: 'Skip the tour' }).click();
      await coach().waitFor({ state: 'detached' });
      assert.equal((await tour()).on, false);
      assert.equal(await page.evaluate(() => document.getElementById('root').inert), false);
      await page.getByLabel('Ask Conan', { exact: true }).waitFor(); // the typist's box at the scene, in reach again
      await context.close();
    }

    // ---------- Backing out of the setup leaves the tour for next time ----------
    {
      const context = await open(DESKTOP, { hash: '#/files' });
      await page.locator('.dossier').first().click();
      await page.locator('.setup').waitFor();
      await page.locator('.setup-back').click();
      await page.getByRole('heading', { name: 'Case files' }).waitFor();
      assert.deepEqual(await tour(), { on: true, seen: [] });
      // Another case first: no Conan in the doorway, and the first case still has its tour afterwards.
      await page.goto(`${BASE}?mock#/case/${other.id}/${other.opening ? 'open' : 'brief'}`);
      await page.reload();
      await page.locator(other.opening ? '.comic' : '.sheet').first().waitFor();
      assert.equal(await page.locator('.setup').count(), 0, 'the setup belongs to the first case');
      await page.goto(`${BASE}?mock#/case/${other.id}`);
      await page.reload();
      await page.locator('.lineup').waitFor();
      await page.waitForTimeout(600);
      assert.equal(await coach().count(), 0, 'and so does the tour');
      await page.goto(`${BASE}?mock#/files`);
      await page.reload();
      await page.locator('.dossier').first().click();
      await page.locator('.setup').waitFor();
      await context.close();
    }

    // ---------- Someone who was already playing is not stopped, but can ask for the tour ----------
    {
      const briefed = { briefed: true, log: {}, revealed: {}, pressure: {}, pins: [] };
      const context = await open(DESKTOP, { saved: { cases: { [c1.id]: briefed } } });
      await page.getByRole('button', { name: /Case files/ }).waitFor();
      assert.equal((await tour()).on, false, 'a visit with cases on the books is not a first visit');
      assert.equal(await page.getByRole('button', { name: /Start here/ }).count(), 0);
      await page.goto(`${BASE}?mock#/case/${c1.id}`);
      await page.reload();
      await page.locator('.lineup').waitFor();
      await page.waitForTimeout(600);
      assert.equal(await page.locator('.setup').count(), 0);
      assert.equal(await coach().count(), 0, 'no tour for a player who knows the way');
      // From "How to play" on the cover.
      await page.goto(`${BASE}?mock`);
      await page.reload();
      await press('How to play');
      await press('Have Conan show you round');
      await page.locator('.setup').waitFor();
      assert.ok(page.url().endsWith(`#/case/${c1.id}`), 'an open case is picked up at its file, not started again');
      assert.deepEqual(await tour(), { on: true, seen: [] });
      await press('Next');
      await press('By voice');
      await press('Allow the microphone');
      await press('Next');
      await press('Next');
      await press("Let's go");
      await step('file', FILE[0], 0, FILE.length, true);
      assert.equal((await game()).cases[c1.id].briefed, true, 'the case is as it was left');
      await context.close();
    }

    // ---------- The microphone check, outside mock mode: a microphone that hears a voice, one in a silent room, one refused ----------
    {
      const withMic = async (mic, sound = false) => {
        const context = await open(PHONE, { search: '', hash: `#/case/${c1.id}/open`, saved: { sound } });
        // No game server here: the door is answered by hand, and nothing else is asked of it during the setup.
        await context.route(/\/api\/health$/, (route) => route.fulfill({ json: { ok: true, keyConfigured: true, locked: false } }));
        await context.addInitScript((mic) => {
          const T = (window.__t = { tracks: [], stuck: null });
          // The sound engine's clock, which the test can stop: a phone's stands still while it hands its speaker
          // over from a call to music, just after the microphone has been given back.
          const clock = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime').get;
          Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get() { return T.stuck ?? clock.call(this); } });
          navigator.mediaDevices.getUserMedia = async () => {
            if (mic === 'refused') throw new DOMException('Permission denied', 'NotAllowedError');
            const ctx = (T.ctx ??= new AudioContext());
            const voice = ctx.createOscillator();
            const out = ctx.createMediaStreamDestination();
            voice.connect(out);
            voice.start();
            const [track] = out.stream.getAudioTracks();
            track.enabled = mic !== 'silent';
            T.tracks.push(track);
            return out.stream;
          };
        }, mic);
        await page.reload();
        await page.locator('.setup').waitFor({ timeout: 15000 });
        await page.getByText(sound ? 'He is saying this aloud' : 'The sound is off, so he is not saying this aloud').waitFor();
        await press('Next');
        await press('By voice');
        await says('may use the microphone');
        assert.equal(await page.evaluate(() => window.__t.tracks.length), 0, 'the microphone is not asked for before he has said why');
        return context;
      };
      const tracks = () => page.evaluate(() => window.__t.tracks.map((t) => t.readyState));

      // Something is heard: on he goes, and the microphone is given back.
      {
        const context = await withMic('heard');
        await press('Allow the microphone');
        await says('Loud and clear');
        assert.deepEqual(await tracks(), ['ended'], 'the microphone is given back once he has heard the detective');
        await press('Next');
        await says('up here');
        await context.close();
      }
      // Nothing is heard, and the detective would rather not wait: Carry on, and again it is given back.
      {
        const context = await withMic('silent');
        await press('Allow the microphone');
        await says('Now say something');
        await page.getByRole('status').filter({ hasText: 'Listening' }).waitFor();
        await shot('setup-listening');
        await page.waitForTimeout(1500);
        assert.equal(await page.locator('.setup .subtitle').filter({ hasText: 'Loud and clear' }).count(), 0, 'silence is not taken for a voice');
        assert.deepEqual(await tracks(), ['live']);
        await press('Carry on');
        await says('up here');
        assert.deepEqual(await tracks(), ['ended'], 'the microphone is given back on the way out');
        assert.equal((await game()).input, 'voice');
        await context.close();
      }
      // Refused: he says how to put it right, and typing is offered.
      {
        const context = await withMic('refused');
        await press('Allow the microphone');
        await says("It's blocked, boss");
        await page.getByRole('button', { name: 'Try again' }).waitFor();
        await shot('setup-blocked');
        await press('Type instead');
        await says('up here');
        assert.equal((await game()).input, 'text');
        await context.close();
      }

    // ---------- Just after the microphone is given back, his words wait for his voice ----------
    // A phone takes about a second to hand its speaker back from a call, and what he says next is heard that much
    // late. His words are held until the sound is really on its way, and never for long.
    {
      const context = await withMic('heard', true);
      const words = (text) => page.locator('.setup .subtitle').filter({ hasText: text });
      const held = (text) => words(text).evaluate((el) => el.classList.contains('is-held') && getComputedStyle(el).visibility === 'hidden');
      const stick = (on) => page.evaluate((on) => (window.__t.stuck = on ? 1e6 : null), on);

      // The speaker is busy: he has been started, and his words are not up yet.
      await stick(true);
      await press('Allow the microphone');
      await words('Loud and clear').waitFor({ state: 'attached' });
      await page.waitForFunction(() => window.__recorded === 1, null, { timeout: 3000 });
      await page.waitForTimeout(400);
      assert.ok(await held('Loud and clear'), 'his words wait while the speaker is not yet his');
      // The speaker comes back: the words come with the voice.
      await stick(false);
      await says('Loud and clear');
      assert.ok(!(await held('Loud and clear')));

      // Pressing on at once: the next line waits in the same way, and if the sound never comes it is shown all the same.
      await stick(true);
      await press('Next');
      await words('up here').waitFor({ state: 'attached' });
      await page.waitForTimeout(900);
      assert.ok(await held('up here'), 'the line after waits too, while the phone is still settling');
      await page.waitForFunction(() => !document.querySelector('.setup .subtitle.is-held'), null, { timeout: 2600 }).catch(() => assert.fail('words are not held for more than a couple of seconds'));
      await stick(false);

      // Later on nothing waits: the words are there at once, as everywhere else.
      await page.waitForTimeout(3200);
      await stick(true);
      await press('Next');
      await page.waitForTimeout(150);
      assert.equal(await page.locator('.setup .subtitle.is-held').count(), 0, 'words wait only just after the microphone was given back');
      await stick(false);
      await context.close();
    }
    }

    assert.deepEqual(errors, [], `no errors on the page: ${errors.join('\n')}`);
    console.log('tour: all passed');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
