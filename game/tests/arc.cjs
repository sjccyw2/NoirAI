// The arc across cases (a trial; src/arc.ts), walked in mock mode: no server, no microphone.
//   npm run build && node tests/arc.cjs
// What Conan is hiding stays on the server, so mock mode has stand-ins for his admissions; this checks the desk
// itself: that it is not there for players, what is on it at each stage, picking things up, the grey file, and
// both desks after their last cases.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4181;

(async () => {
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const errors = [];
  const open = async (query, hash = '', dev = false) => {
    const context = await toured(await browser.newContext({ viewport: { width: 1440, height: 900 } }));
    if (dev) await toured.dev(context);
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}/?mock${query}${hash}`);
    return page;
  };
  /** In developer mode, its panel folded: the arc across cases is shown only there. */
  const openDev = (query, hash = '') => open(query, hash, true);
  // The microphone is closed while he speaks, and so is the box that stands in for it: a line waits for him to finish.
  const say = async (page, text) => {
    await page.locator('.recorder', { hasText: /Waiting for you|Listening/ }).waitFor();
    await page.getByLabel('Say (mock mode)').fill(text);
    await page.keyboard.press('Enter');
  };
  const props = (page) => page.locator('.deskprop').evaluateAll((els) => els.map((el) => el.getAttribute('aria-label')));
  const arc = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('five-liars.arc')).state);
  const force = (page, stage) =>
    page.evaluate((stage) => {
      const saved = JSON.parse(localStorage.getItem('five-liars.arc'));
      saved.state.force = stage;
      localStorage.setItem('five-liars.arc', JSON.stringify(saved));
    }, stage);
  try {
    // With no arc chosen the game is as players have it: no desk, no grey file, and the desk's address is the case files.
    let page = await open('', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(await page.locator('.dossier').count(), 23, 'twenty-three case files and nothing else');
    assert.equal(await page.getByRole('button', { name: /^Conan's desk/ }).count(), 0, 'no way to a desk');
    await page.close();
    page = await open('', '#/desk');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await page.close();
    // Nor is there anything of it outside developer mode, whatever the address asks for and whatever was chosen
    // the last time developer mode was on. The choice itself is kept for the next time.
    page = await open('&arc=1', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(await page.locator('.dossier').count(), 23, 'the address alone switches no arc on');
    await page.evaluate(() => {
      const empty = () => ({ seen: [], out: 0, greeted: -1, log: [] });
      localStorage.setItem('five-liars.arc', JSON.stringify({ state: { arc: '8', force: 4, judged: false, closed: [], wrongAt: null, desks: { 1: empty(), 8: empty() }, proof: {} }, version: 0 }));
    });
    await page.goto(`http://localhost:${PORT}/?mock#/desk`);
    await page.reload();
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(await page.locator('.dossier').count(), 23, 'an arc chosen in developer mode is not shown outside it');
    assert.equal(await page.getByRole('button', { name: /^Conan's desk/ }).count(), 0, 'and there is no way to a desk');
    assert.equal((await arc(page)).arc, '8', 'the choice is kept');
    await page.goto(`http://localhost:${PORT}/?mock&dev#/files`);
    await page.reload();
    await page.locator('.dossier-grey').waitFor();
    await page.close();

    for (const [id, start, later] of [
      ['1', ['The coffee tin', 'The grey file'], ['The coffee tin', 'The cutting', 'The wallet', 'The letters', 'The grey file']],
      ['8', ['The letter', 'The grey file'], ['The letter', 'The coins', 'The card', 'His list', 'The grey file']],
    ]) {
      // ?arc= switches it on, and it is remembered.
      page = await openDev(`&arc=${id}`, '#/files');
      await page.getByRole('heading', { name: 'Case files' }).waitFor();
      assert.equal(await page.locator('.dossier').count(), 24, `arc ${id}: the grey file is listed after the cases`);
      // Before the first visit the key is marked: there is something to see.
      assert.equal(await page.locator('.files-desk-new').count(), 1, `arc ${id}: the key is marked before the first visit`);
      await page.getByRole('button', { name: /^Conan's desk/ }).click();
      await page.locator('.deskroom').waitFor();
      assert.deepEqual(await props(page), start, `arc ${id}: the desk at the start`);
      // He greets the boss, and the greeting is written down.
      await page.locator('.subtitle', { hasText: 'Boss!' }).waitFor();
      // Picking a thing up shows it close, has him say his piece about it, and marks it as looked at.
      await page.getByRole('button', { name: start[0], exact: true }).click();
      await page.getByRole('dialog', { name: start[0] }).waitFor();
      await page.locator('.closeup-says').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'detached' });
      assert.deepEqual((await arc(page)).desks[id].seen, [start[0] === 'The coffee tin' ? 'tin' : 'letter'], `arc ${id}: what has been looked at is kept`);
      // The grey file cannot be opened.
      await page.getByRole('button', { name: 'The grey file', exact: true }).click();
      await page.getByRole('dialog', { name: 'The grey file' }).waitFor();
      await page.locator('.closeup-says', { hasText: 'Not that one' }).waitFor();
      assert.equal(await page.getByRole('button', { name: 'Open the file' }).count(), 0, `arc ${id}: the file stays shut`);
      await page.keyboard.press('Escape');
      // A typed line is answered (mock mode stands in for the microphone with the box).
      await say(page, 'How did we get here?');
      await page.locator('.subtitle', { hasText: 'The usual way' }).waitFor();
      // Back goes to the case files.
      await page.getByRole('button', { name: 'Back to the case files' }).click();
      await page.getByRole('heading', { name: 'Case files' }).waitFor();
      assert.equal(await page.locator('.files-desk-new').count(), 0, `arc ${id}: the mark goes once the boss has been`);

      // A later stage: everything is out, the card's last line can be read, and a deduction is admitted.
      await force(page, 3);
      await page.reload();
      assert.equal(await page.locator('.files-desk-new').count(), 1, `arc ${id}: the mark comes back when something new arrives`);
      await page.getByRole('button', { name: /^Conan's desk/ }).click();
      await page.locator('.deskroom').waitFor();
      assert.deepEqual(await props(page), later, `arc ${id}: the desk at stage 3`);
      if (id === '8') {
        await page.getByRole('button', { name: 'The card', exact: true }).click();
        assert.equal(await page.locator('.terms-lens').count(), 0, 'the sixth line cannot be read without the glass');
        await page.getByRole('button', { name: 'Look through the glass' }).click();
        await page.locator('.terms-lens').waitFor();
        await page.keyboard.press('Escape');
        assert.ok((await arc(page)).desks[id].seen.includes('sixth'), 'reading the sixth line is kept');
      }
      await say(page, 'You were a detective once.');
      await page.locator('.toast', { hasText: 'something true' }).waitFor();
      assert.equal((await arc(page)).desks[id].out, 1, `arc ${id}: an admission is kept`);

      // The last stage: reaching for the grey file from the case files goes to the desk, and he hands it over.
      await page.getByRole('button', { name: 'Back to the case files' }).click();
      await force(page, 4);
      await page.reload();
      await page.locator('.dossier-grey').click();
      await page.getByRole('dialog', { name: 'The grey file' }).waitFor();
      await page.getByRole('button', { name: 'Open the file' }).click();
      // Both last cases have been written: the file opens on its case (tests/last.cjs walks arc 1's).
      await page.waitForURL(new RegExp(`#/case/last_${id}/`));
      assert.ok((await arc(page)).desks[id].last, `arc ${id}: the file is handed over`);
      // Back at his desk, his cup is off the file.
      await page.goto(`http://localhost:${PORT}/?mock#/desk`);
      await page.locator('.deskroom').waitFor();
      assert.equal(await page.locator('.deskprop.is-handed').count(), 1, `arc ${id}: his cup is off the file`);
      await page.close();
    }

    // After the last case (arc 1's is written): the bundle and the file are gone, an answered letter and the ring
    // the file left are there, the key is marked again, and the things he lied about he now tells the truth of.
    page = await openDev('&arc=1', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await force(page, 5);
    await page.reload();
    assert.equal(await page.locator('.files-desk-new').count(), 1, 'after: the key is marked');
    await page.getByRole('button', { name: /^Conan's desk/ }).click();
    await page.locator('.deskroom').waitFor();
    assert.deepEqual(await props(page), ['The coffee tin', 'The cutting', 'The wallet', 'The answered letter', 'The ring'], 'after: what is on the desk');
    await page.locator('.subtitle', { hasText: 'Nothing under my cup now' }).waitFor();
    await page.getByRole('button', { name: 'The answered letter', exact: true }).click();
    await page.getByRole('dialog', { name: 'The answered letter' }).getByText('Come on Sunday. Bring the boss.').waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'The coffee tin', exact: true }).click();
    await page.locator('.closeup-says', { hasText: 'She meant Gennaro' }).waitFor();
    await page.close();

    // Arc 8 after its last case: the file gone and his cup on bare leather, the fifth line of the card struck in
    // pencil, a seventh line under the sixth that the glass reads even when the sixth was read long before, one
    // more row in his list, and a euro in the heap.
    page = await openDev('&arc=8', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await force(page, 3);
    await page.reload();
    await page.getByRole('button', { name: /^Conan's desk/ }).click();
    await page.getByRole('button', { name: 'The card', exact: true }).click();
    assert.equal(await page.locator('.terms-hair-seventh').count(), 0, 'arc 8 before: no seventh line');
    assert.equal(await page.locator('.paper-terms .is-struck').count(), 0, 'arc 8 before: nothing struck');
    await page.getByRole('button', { name: 'Look through the glass' }).click();
    await page.locator('.terms-lens').waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Back to the case files' }).click();
    await force(page, 5);
    await page.reload();
    assert.equal(await page.locator('.files-desk-new').count(), 1, 'arc 8 after: the key is marked');
    await page.getByRole('button', { name: /^Conan's desk/ }).click();
    await page.locator('.deskroom').waitFor();
    assert.deepEqual(await props(page), ['The letter', 'The coins', 'The card', 'His list'], 'arc 8 after: the grey file is gone');
    await page.locator('.subtitle', { hasText: 'Mine is poured, and I have read it' }).waitFor();
    await page.getByRole('button', { name: 'The card', exact: true }).click();
    const card = page.getByRole('dialog', { name: 'The card' });
    await card.getByText('Under the sixth line there is now a seventh, smaller still.').waitFor();
    assert.equal(await card.locator('.is-struck').textContent(), 'You shall not speak of this. (struck through in pencil)', 'arc 8 after: the fifth line is struck');
    assert.equal(await card.locator('li').count(), 5, 'arc 8 after: still five printed lines');
    assert.equal(await card.getByLabel('A seventh line, smaller still').count(), 1, 'arc 8 after: a seventh hair under the sixth');
    assert.equal(await card.locator('.terms-lens').count(), 0, 'arc 8 after: the glass is down');
    await card.getByRole('button', { name: 'Look through the glass' }).click();
    await card.locator('.terms-lens-seventh', { hasText: '7.' }).waitFor();
    assert.equal(await card.locator('.terms-lens').count(), 2, 'arc 8 after: the sixth and the seventh through the glass');
    assert.ok((await arc(page)).desks['8'].seventh, 'arc 8 after: reading the seventh line is kept');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'His list', exact: true }).click();
    const row = await page.getByRole('dialog', { name: 'His list' }).locator('.list-then td').allInnerTexts();
    assert.deepEqual(row, ['Naples, 2026', 'Conan Christie', 'Home'], 'arc 8 after: the row after "Boss"');
    assert.equal(await page.locator('.list-note').count(), 0, 'arc 8 after: something is written after the last name');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'The coins', exact: true }).click();
    await page.getByRole('dialog', { name: 'The coins' }).locator('.coin-euro', { hasText: 'Naples, 2026, one euro' }).waitFor();
    await page.locator('.closeup-says', { hasText: 'I think he and I are square' }).waitFor();
    await page.close();

    // Developer mode: the Grey file key opens an arc's last case as if he had handed it over, setting stage 4 when
    // the arc was earlier; and at stage 5 the name that closes the case is fetched, to be sent to the Worker as proof.
    for (const id of ['1', '8']) {
      page = await open(`&dev&arc=${id}`, '#/files');
      await page.getByRole('heading', { name: 'Case files' }).waitFor();
      await page.locator('#dev-arc-file').click();
      await page.waitForURL(new RegExp(`#/case/last_${id}/open`));
      let now = await arc(page);
      assert.ok(now.force === 4 && now.desks[id].last, `arc ${id}: the Grey file key hands the file over at stage 4`);
      await page.locator('#dev-fold').click();
      assert.equal(await page.locator('#dev-ending').innerText(), `Ending grey file ${id}`, 'the skips name the grey file');
      await page.getByLabel('The stage the arc is shown at').selectOption('5');
      await page.waitForFunction((id) => JSON.parse(localStorage.getItem('five-liars.arc')).state.proof?.[id], id);
      await page.close();
    }
    page = await open('&dev', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.ok(await page.locator('#dev-arc-file').isDisabled(), 'with no arc, there is no grey file to open');
    // The grey files are at the end of the case list: chosen there, Ending puts the arc on and hands the file over first.
    await page.getByLabel('The case the keys act on').selectOption('last_8');
    assert.ok(await page.locator('#dev-play-go').isDisabled(), 'the playtester is not offered a grey file');
    await page.locator('#dev-ending').click();
    await page.waitForURL(/#\/case\/last_8\/verdict/);
    const ended = await arc(page);
    assert.ok(ended.arc === '8' && ended.desks['8'].last, 'Ending on a grey file puts its arc on and hands it over');
    await page.close();

    // ?arc=off puts it away again.
    page = await openDev('&arc=1', '#/files');
    await page.locator('.dossier-grey').waitFor();
    await page.goto(`http://localhost:${PORT}/?mock&arc=off#/files`);
    await page.reload();
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(await page.locator('.dossier').count(), 23, 'the arc is put away');
    assert.deepEqual(errors, [], 'no page errors');
    console.log('arc: ok');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
