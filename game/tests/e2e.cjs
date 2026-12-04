// End-to-end walk through the game in mock mode: no server, no microphone.
//   npm run build && npm run test:e2e
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');

const PORT = 4179;
const shots = process.env.SHOTS; // directory to save screenshots into, optional

(async () => {
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  // Screenshots wait out the short fade between screens.
  const shot = async (name) => shots && (await page.waitForTimeout(450), page.screenshot({ path: path.join(shots, `${name}.png`) }));
  try {
    await page.goto(`http://localhost:${PORT}/?mock`);
    await page.getByRole('button', { name: /The Midnight Whistle/ }).waitFor();
    assert.equal(await page.locator('.dossier').count(), 13, 'thirteen cases listed');
    await shot('1-home');
    await page.locator('#files').scrollIntoViewIfNeeded();
    await shot('1b-files');

    // The briefing shows the whole report at once and leads straight into the case file.
    await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
    await page.getByRole('heading', { name: 'The Midnight Whistle' }).waitFor();
    await page.getByText(/a steel coffin/).waitFor();
    // The narrator starts by itself here, reads, and can be stopped.
    await page.getByText('Reading the report aloud').waitFor();
    await shot('2-brief');
    await page.getByRole('button', { name: 'Stop the narration' }).click();
    await page.getByText('Have the report read to you').waitFor();
    await page.getByRole('button', { name: 'Open the case file' }).first().click();

    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    assert.equal(await page.locator('.mugshot').count(), 5, 'five suspects in the file');
    assert.ok(page.url().endsWith('#/case/case_001'), 'the case file has its own address');
    await shot('3-board');

    // The briefing can be reread from the case file without leaving it.
    await page.getByRole('button', { name: 'Case briefing' }).click();
    await page.getByRole('dialog', { name: 'Case briefing' }).getByText(/a steel coffin/).waitFor();
    // Rereading from the case file is silent unless the player asks for the narrator.
    await page.getByRole('dialog', { name: 'Case briefing' }).getByText('Have the report read to you').waitFor();
    await shot('3b-briefing-overlay');
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });

    await page.getByRole('button', { name: /Arthur Pendelton/ }).click();
    await page.getByText('Waiting for you to speak').waitFor();
    await page.getByLabel('Say (mock mode)').fill('Where were you at eleven?');
    await page.keyboard.press('Enter');
    await page.getByText(/I was exactly where I said I was/).waitFor();
    await shot('4-room');

    // Present evidence, then press: the mock suspect cracks and the referee records it.
    await page.getByRole('button', { name: 'Show evidence' }).click();
    await shot('5-evidence');
    await page.locator('.slip').first().click();
    await page.getByText(/That proves nothing/).waitFor();
    await page.getByLabel('Say (mock mode)').fill('I have evidence you were not there.');
    await page.keyboard.press('Enter');
    await page.getByText(/gave up their secret/).waitFor({ timeout: 15000 });

    await page.getByRole('button', { name: 'Transcript' }).click();
    await page.getByRole('button', { name: 'Pin to notes' }).first().click();
    await shot('6-transcript');
    await page.getByRole('button', { name: 'Close' }).click();

    // The browser's own Back button leaves the room and returns to the case file.
    await page.goBack();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    await page.getByText('Arthur Pendelton admitted:').waitFor();
    assert.equal(await page.locator('.pad-note').count(), 2, 'secret and pinned line in the notes');
    await page.getByText('Secret out').waitFor();
    await shot('6b-board-progress');

    // The partner greets in character.
    await page.getByRole('button', { name: /Ask Kessler/ }).click();
    await page.getByText('Lou Kessler').waitFor();
    await page.getByText(/What do you need/).waitFor();
    await shot('6c-partner');
    await page.getByRole('button', { name: 'Back to the case file' }).click();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();

    // Back steps through the briefing to the case list; Forward returns. Progress survives a reload.
    await page.goBack();
    await page.getByRole('button', { name: 'Open the case file' }).first().waitFor();
    await page.goBack();
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    await page.goForward();
    await page.goForward();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    await page.reload();
    await page.getByText('Arthur Pendelton admitted:').waitFor();

    await page.getByRole('button', { name: 'Name the killer' }).click();
    await page.getByRole('button', { name: 'Dr. Silas Vane', exact: true }).click();
    await shot('7-accuse');
    await page.getByRole('button', { name: 'Accuse Dr. Silas Vane' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    await shot('8-verdict');
    await page.getByRole('button', { name: 'Hear the confession' }).click();
    await page.getByText(/I did it/).waitFor();
    await page.getByRole('button', { name: 'Back to the verdict' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();

    // Narrow screen: everything must still fit.
    await page.setViewportSize({ width: 390, height: 780 });
    await page.getByRole('button', { name: 'Start this case over' }).click();
    await shot('9a-brief-mobile');
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await shot('9-board-mobile');
    const cards = await page.locator('.mugshot').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: r.width, right: r.right })));
    assert.ok(cards.every((r) => r.w >= 120 && r.right <= 391), `suspect cards fit a phone screen: ${JSON.stringify(cards)}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'case file does not scroll sideways on a phone');
    await page.getByRole('button', { name: /Mary O'Connell/ }).click();
    await page.getByText('Waiting for you to speak').waitFor();
    await shot('10-room-mobile');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, 'no sideways scrolling on a phone');

    assert.deepEqual(errors, [], 'no uncaught page errors');
    console.log('E2E passed.');
  } catch (err) {
    await shot('failure');
    console.error('E2E FAILED:', err.message, errors);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.kill();
  }
})();
