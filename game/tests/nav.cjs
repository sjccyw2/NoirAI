// The map of the game, walked button by button in mock mode: no server, no microphone.
//   npm run build && node tests/nav.cjs
// Every screen has one place its back button goes, however the player arrived:
//
//   title
//   └ case files
//      └ case file ─ opening, scene walk, briefing, a suspect's room, the partner, the gathering
//      └ verdict ─ the killer's confession
//
// SHOTS=<directory> saves screenshots. DIST=<directory> serves a build made somewhere other than dist/.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4184;
const BASE = `http://localhost:${PORT}/?mock`;
const shots = process.env.SHOTS;
const cases = require('../src/generated/cases.json');
const c1 = cases.find((c) => c.id === 'case_001'); // has an opening comic and a scene to walk
const c2 = cases.find((c) => !c.opening && !c.scene); // a case with neither opens on a written briefing; every case shipped today has both, so this may be undefined

const HOME = '#/';
const FILES = '#/files';
const FILE = '#/case/case_001';
const OPEN = `${FILE}/open`;
const SCENE = `${FILE}/scene`;
const VERDICT = `${FILE}/verdict`;

const person = (id) => ({ id, name: c1.suspects.find((s) => s.id === id).name, secret: 'Placeholder secret.', reveal: 'Placeholder explanation.' });
const closed = {
  briefed: true,
  log: {},
  revealed: {},
  pressure: {},
  pins: [],
  closingSeen: true,
  result: { correct: true, killer: person('s_003'), accused: person('s_003'), suspects: c1.suspects.map((s) => person(s.id)) },
};
const opened = { briefed: true, log: {}, revealed: {}, pressure: {}, pins: [] };

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...(process.env.DIST ? ['--outDir', process.env.DIST] : [])], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const errors = [];
  let page;
  let size = '';

  const start = async (viewport, saved, hash = '') => {
    const context = await toured(await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce' }));
    await context.addInitScript((json) => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('five-liars', json);
    }, JSON.stringify({ state: { cases: {}, input: 'voice', sound: false, ...saved }, version: 0 }));
    page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    size = `${viewport.width}x${viewport.height}`;
    await page.goto(BASE + hash);
    return context;
  };
  const shot = async (name) => shots && (await page.waitForTimeout(500), page.screenshot({ path: path.join(shots, `${size}-nav-${name}.png`) }));
  /** The screen the address bar names is the screen that is showing. */
  const at = async (hash, what) => {
    try {
      await page.waitForFunction((h) => (location.hash || '#/') === h, hash, { timeout: 5000 });
    } catch {
      assert.fail(`${what}: expected ${hash}, at ${await page.evaluate(() => location.hash)}`);
    }
    const marker = { [HOME]: '.cover', [FILES]: '.dossiers', [FILE]: '.board', [OPEN]: '.comic', [SCENE]: '.walk', [VERDICT]: '.verdict' }[hash];
    if (marker) await page.locator(marker).first().waitFor({ timeout: 5000 });
  };
  const press = (name, exact = true) => page.getByRole('button', { name, exact }).first().click();
  const pressShown = (name) => page.getByRole('button', { name, exact: true }).locator('visible=true').first().click();
  const dossier = (c) => page.getByRole('button', { name: new RegExp(c.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }).click();
  const browserBack = () => page.evaluate(() => history.back());

  try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
      const phone = viewport.width < 700;
      // The case file's three actions are in the top bar on a desk and in the dock on a phone.
      const fileKey = (desk, dock) => pressShown(phone ? dock : desk);

      // ---- A new case, start to finish: the report that started this. From the scene to the case file to the case files to the title.
      {
        const context = await start(viewport);
        await at(HOME, 'the game opens on the title');
        await press('Case files', false);
        await at(FILES, 'title to case files');
        await dossier(c1);
        await at(OPEN, 'a new case opens on its comic');
        await shot('opening-first');
        // Opened by mistake: there is a way straight back.
        await press('Back to the case files');
        await at(FILES, 'the opening goes back to the case files while the case is new');
        await dossier(c1);
        await at(OPEN, 'the case is still new, so it opens on its comic again');
        await press('Skip');
        await at(SCENE, 'the opening leads on to the scene');
        await press('Back to the case file');
        await at(FILE, 'the scene goes to the case file');
        await shot('case-file');
        await press('Case files');
        await at(FILES, 'the case file goes to the case files, not back into the scene');
        await press('Title');
        await at(HOME, 'the case files go to the title');
        await context.close();
      }

      // ---- Going back over things from the case file, as often as wanted.
      {
        const context = await start(viewport, { cases: { case_001: opened } });
        await press('Continue', false);
        await at(FILE, 'Continue opens the case file');
        for (let round = 0; round < 2; round++) {
          await press('The scene');
          await at(SCENE, 'the case file opens the scene');
          await press('Back to the case file');
          await at(FILE, `the scene goes back to the case file (visit ${round + 1})`);
        }
        await press('The opening');
        await at(OPEN, 'the case file opens the comic');
        await shot('opening-again');
        await press('Back to the case file');
        await at(FILE, 'the comic, watched again, goes back to the case file');
        await press('The opening');
        await at(OPEN, 'the comic can be watched a third time');
        await press('Skip');
        await at(FILE, 'skipping a comic watched again goes back to the case file, not on to the scene');
        await press('The briefing');
        await page.getByRole('dialog', { name: 'Case briefing' }).waitFor();
        await press('Watch the opening again');
        await at(OPEN, 'the briefing still has its way to the opening');
        await press('Back to the case file');
        await at(FILE, 'and back again');
        // The photograph of the scene is a door to it as well.
        await press('Walk the scene');
        await at(SCENE, 'the photograph opens the scene');
        // The browser's own Back button agrees with the game's.
        await browserBack();
        await at(FILE, 'browser Back from the scene');
        await press('Case files');
        await at(FILES, 'after all that, the case file still goes to the case files');
        await press('Title');
        await at(HOME, 'and the case files to the title');
        await context.close();
      }

      // ---- Rooms belong to the case file.
      {
        const context = await start(viewport, { cases: { case_001: opened }, input: 'text' }, FILES);
        await at(FILES, 'a link to the case files');
        await dossier(c1);
        await at(FILE, 'an opened case goes straight to its file');
        await page.locator('.mugshot').first().click();
        await at(`${FILE}/room/${c1.suspects[0].id}`, 'a face opens that suspect\'s room');
        await pressShown('Back to the case file');
        await at(FILE, 'a room goes back to the case file');
        await fileKey(/^Ask /, /^Ask /);
        await at(`${FILE}/partner`, 'the partner');
        await browserBack();
        await at(FILE, 'browser Back from the partner');
        await fileKey('Gather the suspects', 'Gather the suspects');
        await press('Bring them in');
        await at(`${FILE}/gathering`, 'the gathering');
        await page.getByRole('button', { name: /Send (them|everyone) away/ }).locator('visible=true').first().click();
        await at(FILE, 'the gathering, sent away, goes back to the case file');
        await press('Case files');
        await at(FILES, 'the case file goes to the case files');
        await context.close();
      }

      // ---- A closed case: the verdict and the case file each have a door to the other, and both go back to the case files.
      {
        const context = await start(viewport, { cases: { case_001: closed } }, FILES);
        await dossier(c1);
        await at(VERDICT, 'a closed case opens on its verdict');
        await shot('verdict');
        await press('Case file');
        await at(FILE, 'the verdict opens the case file');
        await shot('case-file-closed');
        assert.equal(await page.getByRole('button', { name: 'Gather the suspects' }).count(), 0, 'a closed case cannot be gathered again');
        await press('Case files');
        await at(FILES, 'the closed case file goes to the case files, not back to the verdict');
        await dossier(c1);
        await at(VERDICT, 'the closed case opens on its verdict again');
        await press('Open the case file');
        await at(FILE, 'the foot of the verdict opens the case file too');
        await press('The scene');
        await at(SCENE, 'a closed case can still be walked');
        await press('Back to the case file');
        await at(FILE, 'and left');
        await fileKey('See the verdict', 'See the verdict');
        await at(VERDICT, 'the closed case file opens the verdict');
        await press('Hear the confession');
        await at(`${FILE}/confession/s_003`, 'the confession');
        await pressShown('Back to the verdict');
        await at(VERDICT, 'the confession goes back to the verdict');
        await press('Case files');
        await at(FILES, 'the verdict goes to the case files');
        await press('Title');
        await at(HOME, 'and the case files to the title');
        await context.close();
      }

      // ---- A case with a written briefing in place of a comic, if there is one.
      if (c2) {
        const context = await start(viewport, undefined, FILES);
        await dossier(c2);
        await at(`#/case/${c2.id}/brief`, 'a new case without a comic opens on its briefing');
        await press('Case files');
        await at(FILES, 'the briefing goes back to the case files');
        await dossier(c2);
        await press('Open the case file');
        await at(`#/case/${c2.id}`, 'the briefing leads on to the case file');
        assert.equal(await page.locator('.revisit-item').count(), 1, 'a case with no comic and no scene offers only its briefing to go back over');
        await press('Case files');
        await at(FILES, 'the case file goes to the case files, not back to the briefing');
        await context.close();
      }

      // ---- Arriving by a link or a reload, with no history behind the screen.
      {
        const context = await start(viewport, { cases: { case_001: opened } }, SCENE);
        await at(SCENE, 'a link to the scene');
        await page.reload();
        await at(SCENE, 'a reload stays on the scene');
        await press('Back to the case file');
        await at(FILE, 'the scene still goes to the case file');
        await press('Case files');
        await at(FILES, 'the case file to the case files');
        await press('Title');
        await at(HOME, 'the case files to the title');
        await context.close();
      }
      console.log(`  ${size} ok`);
    }
    assert.deepEqual(errors, [], 'no errors on the page');
    console.log('nav: all paths lead where they say');
  } catch (e) {
    if (shots && page) await page.screenshot({ path: path.join(shots, `${size}-nav-failed.png`) }).catch(() => undefined);
    console.error(e);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.kill();
  }
})();
