// Developer mode (?dev): clearing the browser's memory of the game, and skipping to the gathering and the ending.
//   npm run build && node tests/dev.cjs
// The panel's voice readout is covered by tests/voice.cjs, which needs a real voice line to read.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');

const PORT = 4184;
const BASE = `http://localhost:${PORT}/`;
const shots = process.env.SHOTS; // directory to save screenshots into, optional
const cases = require('../src/generated/cases.json');
const [c1, c2] = cases;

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

  /** A browser profile. `stored` is what is in its storage before the game first loads, key by key. */
  const open = async (address, stored = {}, viewport = { width: 390, height: 780 }) => {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
    await context.addInitScript((stored) => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      for (const [key, value] of Object.entries(stored)) localStorage.setItem(key, value);
    }, stored);
    page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(BASE + address);
    return context;
  };
  const shot = async (name) => shots && (await page.waitForTimeout(500), page.screenshot({ path: path.join(shots, `dev-${name}.png`) }));
  const saved = (key) => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null')?.state ?? null, key);
  const dev = (name) => page.locator('#dev').getByRole('button', { name });
  const folded = async () => JSON.stringify(await page.locator('#dev button:visible').allInnerTexts()) === '["DEV"]';
  /** Presses one of the panel's keys, unfolding the panel first if it is folded away. */
  const use = async (name) => {
    await page.locator('#dev-fold').waitFor();
    if (await folded()) await dev('DEV').click();
    await dev(name).click();
  };
  const game = (state) => JSON.stringify({ state: { cases: {}, input: 'voice', sound: true, ...state }, version: 0 });
  const tour = (on, seen = []) => JSON.stringify({ state: { on, seen }, version: 0 });
  const played = { briefed: true, log: {}, revealed: {}, pressure: {}, pins: [{ id: 'p1', sourceId: 'partner', source: 'Conan', text: 'A line worth keeping.' }] };

  try {
    // ---------- Off unless asked for ----------
    {
      const context = await open('?mock');
      await page.getByRole('button', { name: /Case files/ }).waitFor();
      assert.equal(await page.locator('#dev').count(), 0, 'no panel without ?dev');
      await context.close();
    }

    // ---------- Clear memory: someone who has played is a first visit again ----------
    {
      const context = await open(`?mock&dev#/case/${c1.id}`, {
        'five-liars': game({ cases: { [c1.id]: played }, input: 'text', sound: false }),
        'five-liars.tour': tour(false, ['setup']),
        'five-liars.api': 'http://stand-in.invalid',
        'five-liars.code': 'open-sesame',
        'noir-ai-v2': game({ cases: { [c2.id]: played } }), // a game saved under the old name, which would otherwise be carried over
      });
      await page.locator('.lineup').waitFor();
      await page.locator('#dev').waitFor();
      assert.match(await page.locator('#voicecheck').textContent(), /VOICE CHECK/, 'the voice check is part of the panel');
      // The keys that record his lines and the comics are there, and are not offered without the real voice (tests/voice.cjs runs them).
      assert.deepEqual(await page.locator('#dev-rec button:visible').evaluateAll((keys) => keys.map((k) => `${k.textContent}${k.disabled ? ' (off)' : ''}`)), ['Rec tour (off)', 'Rec Back line (off)', 'Rec comics 01 (off)', 'Rec all comics (off)']);
      assert.equal(await page.locator('.setup').count(), 0, 'this player has had the tour');
      await shot('panel');
      // A screen that writes its last lines down as it is left must not bring the old game back.
      await page.evaluate(() => {
        const old = localStorage.getItem('five-liars');
        window.addEventListener('pagehide', () => localStorage.setItem('five-liars', old));
      });
      await use('Clear memory');
      await page.getByRole('button', { name: /Start here/ }).waitFor();
      assert.ok(/[?&]mock&dev$/.test(page.url()), `back at the cover, with the address's settings kept: ${page.url()}`);
      assert.deepEqual(await saved('five-liars.tour'), { on: true, seen: [] }, 'the tour is to come again');
      const fresh = await saved('five-liars');
      assert.ok(!fresh || (Object.keys(fresh.cases).length === 0 && fresh.input === 'voice' && fresh.sound === true), `no cases, and the settings a newcomer starts with: ${JSON.stringify(fresh)}`);
      assert.equal(await page.evaluate(() => localStorage.getItem('noir-ai-v2')), null, 'nothing is left under the old name either');
      assert.equal(await page.evaluate(() => localStorage.getItem('five-liars.api')), 'http://stand-in.invalid', 'the server address is kept');
      assert.equal(await page.evaluate(() => localStorage.getItem('five-liars.code')), 'open-sesame', 'and the access code');
      // Developer mode is still on, folded down to its tab so the first visit is seen as a newcomer sees it.
      await page.locator('#dev-fold').waitFor();
      assert.equal(await folded(), true, 'the panel folds itself away when one of its keys is used');
      // And the first visit plays as one: Conan in the doorway of the first case.
      await page.getByRole('button', { name: /Start here/ }).click();
      await page.locator('.setup').waitFor();
      await page.getByRole('button', { name: 'Next', exact: true }).click();
      await page.getByRole('button', { name: 'By typing' }).click();
      await page.getByRole('button', { name: 'Next', exact: true }).click();
      await page.getByRole('button', { name: 'Roll it' }).click();
      await page.locator('.comic').waitFor();
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.getByRole('dialog', { name: 'Conan shows you round' }).waitFor({ timeout: 20000 });
      // While Conan has the floor the game behind cannot be pressed. The panel can: cleared again from the middle of the tour.
      assert.equal(await page.evaluate(() => document.getElementById('root').inert), true);
      await use('Clear memory');
      await page.getByRole('button', { name: /Start here/ }).waitFor();
      assert.deepEqual(await saved('five-liars.tour'), { on: true, seen: [] });
      // A reload after that forgets nothing more: it is asked for once.
      await page.getByRole('button', { name: /Case files/ }).click();
      await page.locator('.dossier').nth(1).click();
      await page.locator('.comic').waitFor();
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      await page.reload();
      await page.locator('.walk.is-ready').waitFor({ timeout: 20000 });
      assert.ok((await saved('five-liars')).cases[c2.id], 'what is played after clearing is kept as usual');
      await context.close();
    }

    // ---------- Skipping: to the gathering, and to the ending ----------
    {
      const context = await open('?mock&dev', { 'five-liars.tour': tour(false) });
      await page.getByRole('button', { name: /Case files/ }).waitFor();
      // With no case on screen the skips go to the first case, and say so.
      await dev('Gathering 01').waitFor();
      await use('Ending 01');
      await page.locator('.verdict-beat').waitFor();
      assert.ok(page.url().endsWith(`#/case/${c1.id}/verdict`));
      let state = (await saved('five-liars')).cases[c1.id];
      assert.equal(state.result.correct, true, 'the case is closed on the right name');
      assert.deepEqual({ ...state.summation, cleared: state.summation.cleared.length }, { cleared: c1.suspects.length - 1, accused: state.result.killer.id, how: true, why: true, outcome: 'broken' }, 'as if the gathering had gone as well as it can');
      // The ending plays as it does for a player: the stamp, the closing comic, then the sheet.
      await page.locator('.comic').waitFor({ timeout: 10000 });
      await shot('ending');
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.getByRole('button', { name: 'Hear the confession' }).waitFor();
      assert.equal(await page.locator('.summation .stamp').innerText().then((t) => t.trim().toLowerCase()), 'airtight');
      // Asked for again from the verdict sheet itself, it plays again from the stamp.
      await use('Ending 01');
      await page.locator('.verdict-beat').waitFor();
      await page.locator('.comic').waitFor({ timeout: 10000 });
      // Back goes to the case files, as it does from any verdict.
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.getByRole('button', { name: 'Case files' }).click();
      await page.getByRole('heading', { name: 'Case files' }).waitFor();

      // The gathering of a closed case: it is opened again, and what was gathered is kept.
      await page.evaluate((id) => (location.hash = `#/case/${id}/verdict`), c1.id);
      await page.getByRole('button', { name: 'Hear the confession' }).waitFor();
      await use('Gathering 01');
      await page.locator('.gathering').waitFor();
      assert.ok(page.url().endsWith(`#/case/${c1.id}/gathering`));
      await page.getByText('Everyone is here, boss').first().waitFor({ timeout: 10000 });
      state = (await saved('five-liars')).cases[c1.id];
      assert.ok(state.briefed && !state.result && !state.summation, 'the case is open again');

      // With another case on screen, the skips act on that one.
      await page.evaluate((id) => (location.hash = `#/case/${id}/brief`), c2.id);
      await dev('DEV').click();
      await dev('Gathering 02').waitFor();
      await use('Ending 02');
      await page.locator('.verdict-beat').waitFor();
      assert.ok(page.url().endsWith(`#/case/${c2.id}/verdict`));
      assert.equal((await saved('five-liars')).cases[c2.id].result.correct, true);

      // Folded away it is one small tab at the edge, and it stays folded over a reload.
      assert.deepEqual(await page.locator('#dev button:visible').allInnerTexts(), ['DEV']);
      assert.equal(await page.locator('#voicecheck').isVisible(), false);
      const tab = await page.locator('#dev-fold').boundingBox();
      assert.ok(tab.x === 0 && tab.width < 48 && tab.y > 200 && tab.y < 500, `out of the way of the game's own keys: ${JSON.stringify(tab)}`);
      await shot('folded');
      await page.reload();
      await page.locator('#dev-fold').waitFor();
      assert.deepEqual(await page.locator('#dev button:visible').allInnerTexts(), ['DEV']);
      await dev('DEV').click();
      await dev('Clear memory').waitFor();
      await context.close();
    }

    // ---------- ?voicecheck, the panel's old name, still switches it on ----------
    {
      const context = await open('?mock&voicecheck');
      await page.locator('#dev').waitFor();
      await dev('Clear memory').waitFor();
      assert.match(await page.locator('#voicecheck').textContent(), /no voice line open yet/);
      await context.close();
    }

    assert.deepEqual(errors, [], `no errors on the page: ${errors.join('\n')}`);
    console.log('dev: all passed');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
