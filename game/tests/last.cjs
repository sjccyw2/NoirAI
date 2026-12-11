// A last case (Scenario.lastOf; arc 1's, last_1, The Last Page), walked in mock mode: no server, no microphone.
//   npm run build && node tests/last.cjs
// It opens from the grey file only once Conan has handed it over; nobody can be asked for help in it; its guide
// walks the scene and keeps the floor at the gathering; naming someone is asked in the case's own words, and can be
// done with the buttons alone; and a right verdict goes comic, then the rest of it, then the sheet. Case 1, beside
// it, still has Conan to ask.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4190;
const ID = 'last_1';
const last = require('../src/generated/last.json').find((c) => c.id === ID);
const conan = last.suspects.find((s) => s.name === 'Conan Christie');
// Mock mode's killer is s_003 in every case (src/api.ts), whoever the case's own killer is (here s_004, on the server).
const killer = last.suspects.find((s) => s.id === 's_003');

(async () => {
  assert.ok(last && conan && last.guide && last.confirm?.when?.[conan.id], 'the last case is in the build, with a guide and its own words for naming Conan');
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const errors = [];
  const step = (text) => console.log(`  ${text}`);
  const open = async (query, hash = '') => {
    const page = await (await toured(await browser.newContext({ viewport: { width: 1440, height: 900 } }))).newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}/?mock${query}${hash}`);
    return page;
  };
  const say = async (page, text) => {
    await page.locator('.recorder', { hasText: /The floor is yours|Waiting for you|Listening/ }).waitFor();
    await page.getByLabel('Say (mock mode)').fill(text);
    await page.keyboard.press('Enter');
  };
  const force = (page, stage) =>
    page.evaluate((stage) => {
      const saved = JSON.parse(localStorage.getItem('five-liars.arc'));
      saved.state.force = stage;
      localStorage.setItem('five-liars.arc', JSON.stringify(saved));
    }, stage);
  const hash = (page) => new URL(page.url()).hash;
  try {
    step('Without the arc, and before the hand-over, the last case does not open');
    let page = await open('', `#/case/${ID}`);
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(hash(page), '#/files', 'with no arc chosen, the address falls back to the case files');
    assert.equal(await page.locator('.dossier').count(), 23, 'the last case is not listed among the cases');
    await page.close();
    page = await open('&arc=1', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await page.goto(`http://localhost:${PORT}/?mock#/case/${ID}`);
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.equal(hash(page), '#/files', 'with the arc chosen but the file not handed over, the address falls back too');

    step('The grey file, handed over, opens on the case');
    await force(page, 4);
    await page.reload();
    await page.locator('.dossier-grey').click();
    await page.getByRole('dialog', { name: 'The grey file' }).waitFor();
    await page.getByRole('button', { name: 'Open the file' }).click();
    await page.waitForURL(new RegExp(`#/case/${ID}/open`));
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();

    step('The scene is walked with the guide, not Conan');
    await page.locator('.walk-name', { hasText: last.guide.first }).waitFor();
    assert.ok((await page.locator('.walk-face').getAttribute('src')).endsWith(last.guide.portrait), 'her portrait is on the walk');
    assert.equal(await page.locator('.walk-name', { hasText: 'Conan' }).count(), 0, 'Conan does not walk it');
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();

    step('Nobody to ask on the board');
    assert.equal(await page.locator('.mugshot').count(), 5, 'five suspects in the file');
    await page.getByRole('button', { name: /Conan Christie/ }).first().waitFor();
    assert.equal(await page.getByRole('button', { name: /^Ask Conan/ }).count(), 0, 'no Ask Conan on the board');
    assert.equal(await page.locator('[title="Ask Conan"]').count(), 0, 'no Conan key in the dock');
    assert.equal(await page.locator('.folder-tab, .board').getByText(/Case no\./).count(), 0, 'the file has no number');

    step('Nobody to ask in a room, and his own room is a suspect\'s');
    await page.getByRole('button', { name: new RegExp(killer.name) }).first().click();
    await page.locator('.nameplate-name', { hasText: killer.name }).waitFor({ timeout: 8000 });
    await page.locator('.recorder', { hasText: /Waiting for you|Listening/ }).waitFor();
    await page.getByLabel('Say (mock mode)').fill("Conan, that's all for now.");
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);
    assert.match(hash(page), new RegExp(`#/case/${ID}/room/${killer.id}`), 'a line naming Conan is not a command: the room stays');
    assert.equal(await page.getByText(/that's all" to finish/).count(), 0, 'no hint to speak to Conan');
    assert.equal(await page.getByRole('button', { name: /^Ask Conan/ }).count(), 0, 'no Ask Conan in the room');
    await page.goto(`http://localhost:${PORT}/?mock#/case/${ID}/partner`);
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    assert.equal(hash(page), `#/case/${ID}`, 'the partner\'s room sends the detective back to the board');
    await page.getByRole('button', { name: /Conan Christie/ }).first().click();
    await page.locator('.nameplate-name', { hasText: 'Conan Christie' }).waitFor({ timeout: 8000 });
    assert.equal(hash(page), `#/case/${ID}/room/${conan.id}`, 'Conan is questioned like anyone else');
    await page.getByRole('button', { name: 'Back' }).first().click();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();

    step('The gathering, with the buttons, hosted by the guide');
    await page.getByRole('button', { name: 'Gather the suspects' }).click();
    await page.getByRole('dialog', { name: 'Gather the suspects' }).getByText(`${last.guide.first} will ask you for each`).waitFor();
    await page.getByRole('button', { name: 'Bring them in' }).click();
    await page.getByRole('list', { name: 'The suspects' }).waitFor();
    await page.locator('.gathering-conan', { hasText: last.guide.first }).waitFor();
    await page.getByText(`Everyone is here, ${last.guide.address}`).waitFor();
    await page.waitForFunction(() => !window.__mockReaders);
    // Naming Conan is asked in its own words, two lines from two speakers, each in its own voice.
    await page.evaluate(() => (window.__mockLines = []));
    await page.getByRole('button', { name: /Conan Christie/ }).first().click();
    await page.getByRole('button', { name: 'Accuse Conan Christie' }).click();
    for (const l of last.confirm.when[conan.id]) await page.getByText(l.line, { exact: false }).first().waitFor();
    await page.waitForFunction(() => !window.__mockReaders && window.__mockLines?.length >= 2);
    const named = await page.evaluate(() => window.__mockLines.map((l) => l.who));
    assert.deepEqual(named, last.confirm.when[conan.id].map((l) => l.speaker), 'each line is said by its own speaker, in order');
    await page.getByRole('button', { name: 'Not yet' }).first().click();
    await page.getByText(/You are accusing Conan Christie/).waitFor({ state: 'detached' });
    // The case is made (typed, as mock mode stands in for the microphone), and the killer named with the buttons.
    await say(page, 'Here is how it was done: the weight from his scales, while the coffee was made.');
    await page.locator('.docket .is-made', { hasText: 'How it was done' }).waitFor();
    await say(page, 'And why? Because he held the penicillin receipts.');
    await page.locator('.docket .is-made', { hasText: 'Why' }).waitFor();
    await page.locator('.parade li.is-speaking').waitFor({ state: 'detached' });
    await page.getByRole('button', { name: new RegExp(killer.name) }).first().click();
    await page.getByRole('button', { name: `Accuse ${killer.name}` }).click();
    await page.getByText(last.confirm.line).first().waitFor();
    await page.getByRole('button', { name: /Yes, I accuse/ }).click();

    step('A right verdict: the comic, then the rest of it, then the sheet');
    await page.locator('.verdict-beat').waitFor({ timeout: 10000 });
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByText(/The rest of it, page 1/).first().waitFor();
    assert.equal(await page.getByRole('heading', { name: 'Case closed' }).count(), 0, 'the sheet waits for the rest of it');
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    assert.equal(await page.getByText(/Case no\./).count(), 0, 'the verdict has no case number');
    // Seen once, it is not shown again by itself, but it can be played again.
    await page.reload();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    await page.getByRole('button', { name: 'The rest of it' }).click();
    await page.getByText(/The rest of it, page 1/).first().waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    // The grey file now carries its stamp, and the case is not counted among the twenty-three.
    await page.goto(`http://localhost:${PORT}/?mock#/files`);
    await page.locator('.dossier-grey .stamp').waitFor();
    await page.close();

    step('A wrong name gets no epilogue');
    page = await open('&arc=1', '#/files');
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await force(page, 4);
    await page.reload();
    await page.locator('.dossier-grey').click();
    await page.getByRole('button', { name: 'Open the file' }).click();
    await page.waitForURL(new RegExp(`#/case/${ID}/open`));
    await page.goto(`http://localhost:${PORT}/?mock#/case/${ID}/gathering`);
    await page.getByRole('list', { name: 'The suspects' }).waitFor();
    await page.waitForFunction(() => !window.__mockReaders);
    await page.getByRole('button', { name: /Conan Christie/ }).first().click();
    await page.getByRole('button', { name: 'Accuse Conan Christie' }).click();
    await page.getByRole('button', { name: /Yes, I accuse/ }).click();
    await page.getByRole('heading', { name: 'Wrong suspect' }).waitFor({ timeout: 10000 });
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByText('Collapsed', { exact: true }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'The rest of it' }).count(), 0, 'no epilogue after a wrong name');
    await page.close();

    step('Case 1 still has Conan to ask');
    page = await open('&arc=1', '#/case/case_001');
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    await page.getByRole('button', { name: /^Ask Conan/ }).first().waitFor();
    await page.close();

    assert.deepEqual(errors, [], 'no page errors');
    console.log('last: ok');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
