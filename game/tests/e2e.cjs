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
    const say = async (text) => {
      await page.getByLabel('Say (mock mode)').fill(text);
      await page.keyboard.press('Enter');
    };

    // The cover is a title screen with a menu; the case files are a separate place.
    await page.goto(`http://localhost:${PORT}/?mock`);
    await page.getByRole('button', { name: /Case files/ }).waitFor();
    await shot('1-cover');
    // The game can fill the screen from a button at the top right, on every screen.
    const corner = await page.getByRole('button', { name: 'Full screen', exact: true }).boundingBox();
    assert.ok(corner.x > 1440 - 120 && corner.y < 80, `the full screen button sits at the top right: ${JSON.stringify(corner)}`);
    await page.getByRole('button', { name: 'Full screen', exact: true }).click();
    await page.getByRole('button', { name: 'Leave full screen' }).waitFor();
    assert.equal(await page.evaluate(() => Boolean(document.fullscreenElement)), true, 'the page is full screen');
    await page.getByRole('button', { name: 'Leave full screen' }).click();
    await page.getByRole('button', { name: 'Full screen', exact: true }).waitFor();
    // A key goes down under the finger with a clack, stays down while held, and springs back when let go.
    const soundKey = page.locator('.corner .btn').first(); // the sound key; its name changes when pressed
    await page.waitForFunction(() => !document.querySelector('.is-up, .is-down')); // let the last key settle
    await soundKey.hover();
    await page.mouse.down();
    assert.equal(await soundKey.evaluate((el) => el.classList.contains('is-down') && getComputedStyle(el).transform !== 'none'), true, 'a held key is down');
    assert.equal(await page.evaluate(() => globalThis.__sounds.at(-1)), 'key', 'the press makes the sound of a key');
    await page.mouse.up();
    await page.locator('.corner .btn.is-up').first().waitFor();
    assert.equal(await soundKey.evaluate((el) => el.classList.contains('is-up') && !el.classList.contains('is-down')), true, 'the key that was let go is the one springing back');
    assert.equal(await page.evaluate(() => globalThis.__sounds.at(-1)), 'keyUp', `the release has its own lighter click: ${await page.evaluate(() => globalThis.__sounds.slice(-6).join(' '))}`);
    await page.locator('.btn.is-up').first().waitFor({ state: 'detached' });
    await page.getByRole('button', { name: 'Turn sound on' }).click();
    await page.getByRole('button', { name: 'Turn sound off' }).waitFor();
    await page.getByRole('button', { name: 'How to play' }).click();
    await page.getByRole('heading', { name: 'How to play' }).waitFor();
    await shot('1a-howto');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /Case files/ }).click();
    await page.getByRole('heading', { name: 'Case files' }).waitFor();
    assert.ok(page.url().endsWith('#/files'), 'the case files have their own address');
    assert.equal(await page.locator('.dossier').count(), 13, 'thirteen cases listed');
    await page.waitForTimeout(1200);
    await shot('1b-files');

    // The briefing shows the whole report at once and leads straight into the case file.
    await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
    await page.getByRole('heading', { name: 'The Midnight Whistle' }).waitFor();
    await page.getByText(/a steel coffin/).waitFor();
    // Nothing is read aloud until the player asks for it.
    await page.getByText('Have the report read to you').waitFor();
    await page.waitForTimeout(800);
    assert.equal(await page.getByText('Reading the report aloud').count(), 0, 'the briefing does not start reading by itself');
    await shot('2-brief');
    await page.getByRole('button', { name: 'Read the report aloud' }).click();
    await page.getByText('Reading the report aloud').waitFor();
    await page.getByRole('button', { name: 'Stop the narration' }).click();
    await page.getByText('Have the report read to you').waitFor();

    // The crime scene photograph can be picked up for a closer look.
    await page.getByRole('button', { name: /Look closer/ }).click();
    await page.getByRole('dialog', { name: /The scene/ }).waitFor();
    await shot('2a-zoom');
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await page.getByRole('button', { name: 'Open the case file' }).first().click();

    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    assert.equal(await page.locator('.mugshot').count(), 5, 'five suspects in the file');
    assert.ok(page.url().endsWith('#/case/case_001'), 'the case file has its own address');
    const fsBoard = await page.getByRole('button', { name: 'Full screen', exact: true }).boundingBox();
    assert.ok(fsBoard.x + fsBoard.width > 1440 - 60 && fsBoard.y < 90, `full screen button at the top right of the case file: ${JSON.stringify(fsBoard)}`);
    await shot('3-board');

    await page.getByRole('button', { name: 'Case briefing' }).click();
    await page.getByRole('dialog', { name: 'Case briefing' }).getByText(/a steel coffin/).waitFor();
    await page.getByRole('dialog', { name: 'Case briefing' }).getByText('Have the report read to you').waitFor();
    // Enlarging the photograph from the briefing sheet covers the whole screen, and Escape closes only the photograph.
    await page.getByRole('dialog', { name: 'Case briefing' }).getByRole('button', { name: /Look closer/ }).click();
    const box = await page.locator('.lightbox').boundingBox();
    assert.ok(box.width >= 1439 && box.height >= 899, `the enlarged photograph fills the screen: ${JSON.stringify(box)}`);
    await page.keyboard.press('Escape');
    await page.locator('.lightbox').waitFor({ state: 'detached' });
    await page.getByRole('dialog', { name: 'Case briefing' }).waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });

    // Spoken interrogation (mock voice).
    await page.getByRole('button', { name: /Arthur Pendelton/ }).click();
    await page.getByText('Waiting for you to speak').waitFor();
    await say('Where were you at eleven?');
    await page.getByText(/I was exactly where I said I was/).waitFor();
    await shot('4-room');
    await page.getByRole('button', { name: 'Show evidence' }).click();
    await page.locator('.slip').first().click();
    await page.getByText(/That proves nothing/).waitFor();
    await say('I have evidence you were not there.');
    await page.getByText(/gave up their secret/).waitFor({ timeout: 15000 });
    await page.getByRole('button', { name: 'Transcript' }).click();
    await page.getByRole('button', { name: 'Pin to notes' }).first().click();
    await page.getByRole('button', { name: 'Close' }).click();

    // Voice command to the partner from inside an interrogation: the room changes hands.
    await say("Conan, that's all for now.");
    await page.getByText('Conan Christie').waitFor();
    assert.ok(page.url().endsWith('#/case/case_001/partner'), 'the partner has his own address');
    await shot('5-partner');

    // "Bring me Mary": Conan fetches her.
    await say('Conan, bring me Mary.');
    await page.locator('.nameplate-name', { hasText: "Mary O'Connell" }).waitFor({ timeout: 8000 });
    await say('Conan, note that down.'); // nothing said yet, so nothing to pin, and no navigation
    await say('Where were you?');
    await page.getByText(/I was exactly where I said I was/).waitFor();
    await say('Conan, note that down.');
    await page.getByText('Noted. It is in your notes.').waitFor();

    // Quiet mode: the same interrogation, typed.
    await page.getByRole('button', { name: 'Type instead' }).click();
    await page.getByText('Quiet mode').waitFor();
    await page.getByLabel('Your question').fill('Did you see anyone in the corridor?');
    await page.getByRole('button', { name: 'Ask' }).click();
    await page.getByText(/I was exactly where I said I was/).waitFor();
    await shot('6-typing');
    // A typed line for the partner never reaches the suspect.
    await page.getByLabel('Your question').fill('Conan, back to the case file.');
    await page.keyboard.press('Enter');
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    await page.getByText('Arthur Pendelton admitted:').waitFor();
    assert.equal(await page.locator('.pad-note').count(), 3, 'one secret and two pinned lines in the notes');
    // The notes also carry the statements board: what each questioned suspect claimed, and what clashes.
    await page.locator('.pad-statements li').nth(1).waitFor();
    assert.equal(await page.locator('.pad-statements li').count(), 2, 'one claim for each of the two suspects questioned');
    assert.equal(await page.locator('.pad-statements .pad-mark').count(), 2, 'both clashing claims are marked');
    await page.getByText('These two accounts cannot both be true').waitFor();
    await page.locator('.pad-statements summary').first().click();
    await page.locator('.pad-quote').first().waitFor();
    await page.locator('.pad').scrollIntoViewIfNeeded();
    await shot('6b-board-progress');
    // Sound: room tone for the place, keys, paper, the door, the tape machine, and a cue when a suspect cracks.
    const sounds = await page.evaluate(() => globalThis.__sounds);
    for (const cue of ['bed:rain', 'bed:tape', 'key', 'keyHeavy', 'keyUp', 'tap', 'bell', 'paper', 'door', 'tapeOn', 'pin', 'reveal']) assert.ok(sounds.includes(cue), `played ${cue}: ${sounds.join(' ')}`);
    await page.getByRole('button', { name: 'Turn sound off' }).click();
    await page.getByRole('button', { name: 'Turn sound on' }).click();

    // Quiet mode with the partner: he thinks it through in writing; then back to voice.
    await page.getByRole('button', { name: /Ask Conan/ }).click();
    await page.getByLabel('Your question').fill('What am I missing?');
    await page.getByRole('button', { name: 'Ask' }).click();
    await page.getByText(/Nobody has explained that cufflink/).waitFor();
    await page.getByRole('button', { name: 'Speak instead' }).click();
    await page.getByText('Listening').waitFor();

    // Naming the killer entirely by voice, with a spoken confirmation.
    await say("Conan, I'm ready to name the killer.");
    await page.getByText(/Naming the killer: say who/).waitFor();
    await say('The doctor. Vane.');
    await page.getByText(/Accusing Dr. Silas Vane/).waitFor();
    await shot('7-accusing');
    await say('Not yet.');
    await page.getByText(/Accusing Dr. Silas Vane/).waitFor({ state: 'detached' });
    await say('I want to accuse Vane.');
    await page.getByText(/Accusing Dr. Silas Vane/).waitFor();
    await say('Yes, I am sure.');
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    const cues = await page.evaluate(() => globalThis.__sounds);
    assert.ok(cues.includes('stamp') && (cues.includes('solved') || cues.includes('failed')), `the verdict has its stamp and its chord: ${cues.slice(-8).join(' ')}`);
    await shot('8-verdict');
    await page.getByRole('button', { name: 'Hear the confession' }).click();
    await page.getByText(/I did it/).waitFor();
    await page.getByRole('button', { name: 'Back to the verdict' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();

    // The browser's own Back and Forward move between screens; progress survives a reload.
    await page.goBack();
    await page.goForward();
    await page.reload();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();

    // On the case list, the status stamp sits on the photograph and never over the typed label.
    await page.goto(`http://localhost:${PORT}/?mock#/files`);
    await page.getByText('Closed', { exact: true }).waitFor();
    const clash = await page.locator('.dossier').evaluateAll((els) => els.filter((d) => d.querySelector('.stamp')).some((d) => d.querySelector('.stamp').getBoundingClientRect().bottom > d.querySelector('.dossier-label').getBoundingClientRect().top + 1));
    assert.equal(clash, false, 'status stamps do not overlap the case text');
    await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();

    // Narrow screen: everything must still fit.
    await page.setViewportSize({ width: 390, height: 780 });
    await page.getByRole('button', { name: 'Start this case over' }).click();
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await shot('9-board-mobile');
    const cards = await page.locator('.mugshot').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: r.width, right: r.right })));
    assert.ok(cards.every((r) => r.w >= 120 && r.right <= 391), `suspect cards fit a phone screen: ${JSON.stringify(cards)}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'case file does not scroll sideways on a phone');
    // On a phone the case actions are a dock of round keys at the bottom, each with its name underneath.
    const dock = await page.locator('.dock-fixed .key').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) })));
    assert.equal(dock.length, 3, 'three keys in the case file dock');
    assert.ok(dock.every((r) => r.w === r.h && r.top === dock[0].top && r.bottom <= 780), `dock keys are round, level and on screen: ${JSON.stringify(dock)}`);
    await page.getByRole('button', { name: 'Case briefing' }).click();
    await page.getByRole('dialog', { name: 'Case briefing' }).waitFor();
    await shot('9a-briefing-mobile');
    await page.getByRole('dialog', { name: 'Case briefing' }).getByRole('button', { name: /Look closer/ }).click();
    await shot('9b-zoom-mobile');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await page.getByRole('button', { name: 'Name the killer' }).click();
    await shot('9c-warrant-mobile');
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await page.getByRole('button', { name: /Mary O'Connell/ }).click();
    await page.getByText('Waiting for you to speak').waitFor();
    await shot('10-room-mobile');
    const fsRoom = await page.getByRole('button', { name: 'Full screen', exact: true }).boundingBox();
    assert.ok(fsRoom.x + fsRoom.width > 390 - 40 && fsRoom.y < 60, `full screen button at the top right of the room on a phone: ${JSON.stringify(fsRoom)}`);
    const keys = await page.locator('.room .dock .key').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) })));
    assert.equal(keys.length, 5, 'five keys in the room');
    assert.ok(keys.every((r) => r.w === r.h && r.top === keys[0].top && r.bottom <= 780), `room keys are round, on one line and on screen: ${JSON.stringify(keys)}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'no sideways scrolling in the room on a phone');
    await page.goto(`http://localhost:${PORT}/?mock#/`);
    await page.getByRole('button', { name: /Case files/ }).waitFor();
    await shot('11-cover-mobile');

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
