// Walks a case that has more than one place, in mock mode: no server, no microphone.
//   npm run build && node tests/places.cjs
// Set SHOTS to a directory to save screenshots there.
//
// The places, their names and their exhibits come from the case data; nothing
// here depends on what the panoramas look like.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4186;
const shots = process.env.SHOTS;
const cases = require('../src/generated/cases.json');
const c = cases.find((x) => x.scenes && x.scenes.length > 1);
if (!c) {
  console.log('No case has more than one place to walk: nothing to check.');
  process.exit(0);
}
const places = c.scenes;
const lower = (name) => name[0].toLowerCase() + name.slice(1);

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const server = spawn(process.execPath, [path.join(__dirname, '..', 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    if (await fetch(`http://localhost:${PORT}/`).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch();
  const base = `http://localhost:${PORT}/`;
  const step = (name) => console.log(`- ${name}`);
  const shot = async (page, name) => shots && page.screenshot({ path: path.join(shots, `${name}.png`) });
  const store = (page) => page.evaluate((id) => JSON.parse(localStorage.getItem('five-liars')).state.cases[id] ?? {}, c.id);
  const keys = (page) => page.locator('.walk-place').evaluateAll((els) => els.map((el) => ({ text: el.textContent, current: el.getAttribute('aria-current') === 'true' })));
  /** Presses a marker the way a tap does, wherever the camera happens to be looking. */
  const find = (page, clue) => page.evaluate((n) => document.querySelector(`.mark[data-clue="${n}"]`).click(), clue);

  try {
    for (const [what, viewport] of [['a phone held upright', { width: 390, height: 844 }], ['a desktop', { width: 1280, height: 800 }]]) {
      step(`Two places, on ${what}`);
      const context = await toured(await browser.newContext({ viewport, deviceScaleFactor: 1 }));
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(`${base}?mock#/case/${c.id}/scene`);
      await page.locator('.walk.is-ready').waitFor();

      // The first place: a key for each place, this one lit, nothing found anywhere.
      let row = await keys(page);
      assert.equal(row.length, places.length, 'a key for each place');
      assert.deepEqual(row.map((k) => k.current), places.map((_, i) => i === 0), 'the first place is the one we are in');
      for (const [i, place] of places.entries()) assert.ok(row[i].text.includes(place.name) && row[i].text.includes(`0/${place.hotspots.length}`), `key ${i + 1} names its place and its count: ${row[i].text}`);
      assert.equal(await page.locator('.mark').count(), places[0].hotspots.length, 'only this place has its markers here');
      assert.ok((await page.locator('.walk-count').textContent()).includes(`0 of ${places[0].hotspots.length}`));
      // The keys fit on the screen.
      const box = await page.locator('.walk-places').boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= viewport.width, 'the row of places fits across the screen');
      await shot(page, `places-${viewport.width}-1-arrive`);

      // Everything in the first place: the way on is to the next place, not to the case file.
      for (const h of places[0].hotspots) await find(page, h.clue);
      const on = page.locator('.walk-on');
      await on.waitFor();
      assert.equal(await on.textContent(), `Go to ${lower(places[1].name)}`);
      await page.locator('.walk-card-close').click();
      await page.waitForFunction((want) => document.querySelector('.walk-line')?.textContent.includes(want), `On to ${lower(places[1].name)}.`);
      assert.deepEqual((await store(page)).found, places[0].hotspots.map((h) => h.clue).sort((a, b) => a - b));
      assert.ok(await page.locator('.walk-dock').getByText('Case file').count(), 'the case file can still be opened from here');
      await shot(page, `places-${viewport.width}-2-first-done`);

      // On to the second place: its own address, its own markers, its own count.
      await on.click();
      await page.waitForFunction((id) => location.hash === `#/case/${id}/scene/2`, c.id);
      await page.locator('.walk.is-ready').waitFor();
      row = await keys(page);
      assert.deepEqual(row.map((k) => k.current), places.map((_, i) => i === 1));
      assert.ok(row[0].text.includes(`${places[0].hotspots.length}/${places[0].hotspots.length}`), 'the first place shows as done');
      assert.equal(await page.locator('.mark').count(), places[1].hotspots.length);
      assert.ok((await page.locator('.walk-count').textContent()).includes(`0 of ${places[1].hotspots.length}`));
      assert.equal(await page.locator('.walk-on').count(), 0, 'nothing is finished here yet');
      await shot(page, `places-${viewport.width}-3-second`);

      for (const h of places[1].hotspots) await find(page, h.clue);
      await page.locator('.walk-on').waitFor();
      assert.equal(await page.locator('.walk-on').textContent(), 'Open the case file');
      const all = places.flatMap((p) => p.hotspots.map((h) => h.clue)).sort((a, b) => a - b);
      assert.deepEqual((await store(page)).found, all);
      // The exhibit keeps its number in the whole case, whichever room it is in.
      const last = places[1].hotspots.at(-1);
      assert.ok((await page.locator('.walk-card .typed-label').textContent()).includes(`Exhibit ${last.clue + 1}`));
      await shot(page, `places-${viewport.width}-4-all-done`);

      // Back to the first place by its key: everything there is still found, and the way on is the case file.
      await page.locator('.walk-card-close').click();
      await page.locator('.walk-place').first().click();
      await page.waitForFunction((id) => location.hash === `#/case/${id}/scene`, c.id);
      await page.locator('.walk.is-ready').waitFor();
      assert.equal(await page.locator('.mark.is-found').count(), places[0].hotspots.length);
      assert.equal(await page.locator('.walk-on').textContent(), 'Open the case file');

      // The case file: a photograph of each place, each leading to its own walk.
      await page.locator('.walk-on').click();
      await page.waitForFunction((id) => location.hash === `#/case/${id}`, c.id);
      const walks = page.locator('.scene-walk');
      assert.equal(await walks.count(), places.length, 'a photograph for each place');
      for (const [i, place] of places.entries()) assert.ok((await walks.nth(i).textContent()).includes(`Walk ${lower(place.name)}`));
      assert.ok((await page.locator('.exhibits-note').textContent()).includes('every one of these'));
      await shot(page, `places-${viewport.width}-5-file`);
      await walks.nth(1).click();
      await page.waitForFunction((id) => location.hash === `#/case/${id}/scene/2`, c.id);
      await page.locator('.walk.is-ready').waitFor();
      // Back from a walk is the case file, whichever place it was.
      await page.locator('.walk-back').click();
      await page.waitForFunction((id) => location.hash === `#/case/${id}`, c.id);

      // A place the case does not have is its first.
      await page.goto(`${base}?mock#/case/${c.id}/scene/9`);
      await page.waitForFunction((id) => location.hash === `#/case/${id}/scene`, c.id);
      assert.deepEqual(errors, [], 'no page errors');
      await context.close();
    }

    step('A question is answered from the room it is asked in');
    {
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 } }));
      const page = await context.newPage();
      // Quiet mode: the walk is typed, and the mock server finds an exhibit by a word of its name.
      await context.addInitScript(() => localStorage.setItem('five-liars', JSON.stringify({ state: { input: 'text', cases: {} }, version: 0 })));
      await page.goto(`${base}?mock#/case/${c.id}/scene/2`);
      await page.locator('.walk.is-ready').waitFor();
      const word = (label) => label.toLowerCase().split(/\s+/).find((w) => w.length > 3);
      const here = places[1].hotspots.find((h) => word(h.label));
      const there = places[0].hotspots.find((h) => word(h.label) && !places[1].hotspots.some((o) => o.label.toLowerCase().includes(word(h.label))));
      if (here && there) {
        await page.locator('.walk-say input').fill(`What about the ${word(there.label)}?`);
        await page.locator('.walk-say button').click();
        await page.waitForFunction(() => document.querySelector('.walk-line')?.textContent.includes('Nothing there'));
        assert.deepEqual((await store(page)).found ?? [], [], 'a thing in the other place is not found from here');
        await page.locator('.walk-say input').fill(`What about the ${word(here.label)}?`);
        await page.locator('.walk-say button').click();
        await page.locator('.walk-card').waitFor();
        assert.deepEqual((await store(page)).found, [here.clue]);
        // The talk in this room is kept apart from the talk in the first.
        const state = await store(page);
        assert.ok(!state.sceneLog || state.sceneLog.length === 0, 'nothing is added to the first place\'s record');
        assert.equal(state.sceneLogs[1].length, 4);
      }
      await context.close();
    }

    step('A case with one place has no row of places');
    {
      const single = cases.find((x) => x.scene && !x.scenes);
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 } }));
      const page = await context.newPage();
      await page.goto(`${base}?mock#/case/${single.id}/scene`);
      await page.locator('.walk.is-ready').waitFor();
      assert.equal(await page.locator('.walk-places').count(), 0);
      await page.goto(`${base}?mock#/case/${single.id}/scene/2`);
      await page.waitForFunction((id) => location.hash === `#/case/${id}/scene`, single.id);
      await context.close();
    }

    console.log('Places passed.');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
