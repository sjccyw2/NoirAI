// End-to-end walk through the game in mock mode: no server, no microphone.
//   npm run build && npm run test:e2e
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4179;
const shots = process.env.SHOTS; // directory to save screenshots into, optional

(async () => {
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 2500));
  const browser = await chromium.launch();
  const page = await (await toured(await browser.newContext({ viewport: { width: 1440, height: 900 } }))).newPage();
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
    assert.equal(await page.locator('.dossier').count(), 23, 'twenty-three cases listed');
    await page.waitForTimeout(1200);
    await shot('1b-files');

    // Case 1 opens cold: a motion comic, then the scene, then the case file.
    await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
    await page.locator('.comic').waitFor();
    assert.ok(page.url().endsWith('#/case/case_001/open'), 'the cold open has its own address');
    await page.getByText(/Picture 1 of 6/).waitFor();
    await shot('2-open');
    await page.getByRole('button', { name: 'Skip' }).click();
    // The scene: a panorama with one marker per exhibit. Finding one puts it in the file.
    await page.getByRole('button', { name: 'Something to examine', exact: true }).first().waitFor();
    assert.ok(page.url().endsWith('#/case/case_001/scene'), 'the scene has its own address');
    await page.getByText('0 of 7').waitFor();
    await page.waitForTimeout(900); // let Conan finish his greeting
    await shot('2b-scene');
    await say('What is in that brandy glass?');
    await page.getByRole('dialog', { name: /Exhibit 1/ }).waitFor();
    await page.getByText('1 of 7').waitFor();
    await shot('2c-exhibit');
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await page.getByRole('button', { name: 'Open the case file' }).click();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
    // The file says which exhibits the detective found, and the scene can be walked again from it.
    await page.getByText(/You found 1 of these 7 at the scene yourself/).waitFor();
    assert.equal(await page.locator('.tag-card.is-found').count(), 1, 'the found exhibit is marked');
    await page.getByRole('button', { name: 'Walk the scene', exact: true }).waitFor();

    // The written briefing is still there for those who want it: the whole report at once.
    await page.goto(`http://localhost:${PORT}/?mock#/case/case_001/brief`);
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
    // Read again once the case is open, the briefing belongs to the case file and says so.
    await page.getByRole('button', { name: 'Back to the case file' }).first().click();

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
    // The portrait can be seen whole, from a key beside the sound key, and put down again.
    await page.getByRole('button', { name: /See the portrait of/ }).click();
    await page.getByRole('dialog', { name: /Lady Eleanor Blackwood|Arthur Pendelton/ }).waitFor();
    await shot('4a-portrait');
    await page.getByRole('button', { name: 'Close' }).click();
    await page.locator('.lightbox').waitFor({ state: 'detached' });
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
    // The room tone is low in the interrogation room, drops further while she answers, and comes back after.
    await page.waitForFunction(() => !globalThis.__soundState().ducked, null, { timeout: 8000 });
    const room = await page.evaluate(() => globalThis.__soundState());
    assert.ok(room.bed === 'tape' && room.level <= 0.06, `the tape hiss is kept very low under a live microphone: ${JSON.stringify(room)}`);
    const madeWay = page.waitForFunction(() => globalThis.__soundState().ducked, null, { timeout: 8000 });
    await say('Where were you?');
    await madeWay;
    await page.getByText(/I was exactly where I said I was/).waitFor();
    await page.waitForFunction(() => !globalThis.__soundState().ducked, null, { timeout: 8000 });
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
    // The room tone is not a constant hiss: it rises and falls, and little of it is in the hiss range.
    for (const [bed, level] of [['rain', 0.18], ['tape', 0.04], ['hum', 0.15], ['night', 0.15]]) {
      const heard = await page.evaluate(([b, l]) => globalThis.__soundBreath(b, l, 45), [bed, level]);
      assert.ok(heard.loudest - heard.quietest >= 6, `${bed} ebbs and flows by at least 6 dB: ${JSON.stringify({ ...heard, perSecond: undefined })}`);
      assert.ok(heard.hissShare <= 0.25, `${bed} is mostly below the hiss range: ${heard.hissShare}`);
      assert.ok(heard.loudest <= -40, `${bed} stays quiet even at the top of a swell: ${heard.loudest} dB`);
    }
    await page.getByRole('button', { name: 'Turn sound off' }).click();
    await page.getByRole('button', { name: 'Turn sound on' }).click();

    // Quiet mode with the partner: he thinks it through in writing; then back to voice.
    await page.getByRole('button', { name: /Ask Conan/ }).click();
    await page.getByLabel('Your question').fill('What am I missing?');
    await page.getByRole('button', { name: 'Ask' }).click();
    await page.getByText(/Nobody has explained that cufflink/).waitFor();
    await page.getByRole('button', { name: 'Speak instead' }).click();
    await page.getByText('Listening').waitFor();

    // The gathering, called by voice: Conan brings every suspect into one room.
    // (A count of how many one-line readers are up at once, for the check below.)
    await page.evaluate(() => {
      window.__mostReaders = 0;
      setInterval(() => (window.__mostReaders = Math.max(window.__mostReaders, window.__mockReaders ?? 0)), 10);
    });
    await say("Conan, let's bring the suspects in.");
    // In the room the detective speaks once the others have finished: the microphone is closed while they talk.
    const address = async (text) => {
      await page.getByText('The floor is yours').waitFor();
      await say(text);
    };
    await page.getByRole('list', { name: 'The suspects' }).waitFor();
    await page.getByText('Everyone is here, boss').waitFor();
    await page.getByText('Must you keep us here').waitFor();
    await page.getByText(/Name the killer when you are ready/).waitFor();
    assert.equal(await page.locator('.parade li').count(), 5, 'all five suspects are in the room');
    // While Conan was speaking, the suspect who answers him was already standing by, so there is no wait between
    // them while a voice line is put up. Standing by, they said nothing: one voice at a time, in order.
    await page.waitForFunction(() => !window.__mockReaders);
    const opening = await page.evaluate(() => ({ most: window.__mostReaders, lines: window.__mockLines }));
    assert.equal(opening.most, 2, 'the next speaker is made ready while the one before is talking');
    assert.deepEqual(opening.lines.map((l) => l.who === 'partner'), [true, false], 'Conan, then a suspect');
    assert.ok(opening.lines[0].to > 0 && opening.lines[1].from >= opening.lines[0].to, `the second waits for the first to finish: ${JSON.stringify(opening.lines)}`);
    await shot('7-gathering');
    // Stating what an innocent suspect was hiding gets it admitted in front of everyone.
    await address('Mary, you lied to me. You were hiding something.');
    await page.getByText(/It is true. But I never laid a hand on him/).waitFor();
    assert.match(await page.locator('.parade li.is-cleared').innerText(), /Connell/, 'Mary is marked as having given up her secret');
    // Tapping a face turns the lamp on them: the next thing said is said to them.
    await page.locator('.parade li.is-speaking').waitFor({ state: 'detached' }); // while someone is speaking the lamp stays on them
    await page.getByRole('button', { name: /Arthur Pendelton/ }).click();
    assert.match(await page.locator('.parade li.is-lit').innerText(), /Pendelton/, 'the lamp is on Arthur');
    await page.getByText(/You are facing/).waitFor();
    // The method and the motive are ticked off as they are shown.
    await address('Here is how it was done: poison in the brandy.');
    await page.locator('.docket .is-made', { hasText: 'How it was done' }).waitFor();
    await address('And why? Because he was about to be ruined.');
    await page.locator('.docket .is-made', { hasText: 'Why' }).waitFor();
    await shot('7a-gathering-case-made');
    // Naming someone is asked back before it counts; "not yet" withdraws it.
    await address('It was you, Vane. You killed him.');
    await page.getByText(/You are accusing Dr. Silas Vane of murder/).waitFor();
    await page.getByText('Is that your accusation, boss?').waitFor();
    assert.match(await page.locator('.parade li.is-accused').innerText(), /Vane/, 'the lamp and the stamp are on the doctor');
    await shot('7b-accusing');
    await address('Not yet.');
    await page.getByText(/You are accusing Dr. Silas Vane/).waitFor({ state: 'detached' });
    await address('Doctor Vane, you killed him.');
    await page.getByText(/You are accusing Dr. Silas Vane/).waitFor();
    await address('Yes, I am sure.');
    // Accused with the how and the why already shown, the killer breaks, and the case closes.
    await page.getByText('Enough. Yes. It was me.').waitFor();
    await shot('7c-confession');
    // The verdict: the stamp, the comic of what really happened, then the sheet with the case made in the room.
    await page.locator('.verdict-beat').waitFor({ timeout: 8000 });
    const scene = await page.evaluate(() => globalThis.__sounds);
    for (const cue of ['lamp', 'stir', 'point', 'accusation']) assert.ok(scene.includes(cue), `the gathering played ${cue}: ${scene.slice(-30).join(' ')}`);
    const cues = await page.evaluate(() => globalThis.__sounds);
    assert.ok(cues.includes('stamp') && (cues.includes('solved') || cues.includes('failed')), `the verdict has its stamp and its chord: ${cues.slice(-8).join(' ')}`);
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    // Three stars of five: the name, the method and the motive. One of the other four secrets came out, which is not half.
    await page.getByRole('img', { name: '3 of 5 stars' }).waitFor();
    await page.getByText('Solid', { exact: true }).waitFor();
    await page.getByText("Only 1 of the others' secrets came out in front of the room.").waitFor();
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
    // Progress saved when the game was called Noir AI is carried over to the new name, once.
    await page.evaluate(() => {
      localStorage.setItem('noir-ai-v2', localStorage.getItem('five-liars'));
      localStorage.removeItem('five-liars');
      localStorage.setItem('noir.code', 'old-code');
    });
    await page.reload();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    const kept = await page.evaluate(() => ({ old: localStorage.getItem('noir-ai-v2'), code: localStorage.getItem('five-liars.code'), oldCode: localStorage.getItem('noir.code') }));
    assert.deepEqual(kept, { old: null, code: 'old-code', oldCode: null }, 'old saves and the access code move to the new names');
    assert.equal(await page.title(), 'Five Liars', 'the page carries the new name');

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
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await page.getByRole('heading', { name: 'Persons of interest' }).waitFor();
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
    // The gathering on a phone, by touch: turn to someone, accuse them, and be wrong.
    await page.getByRole('button', { name: 'Gather the suspects' }).click();
    await page.getByRole('dialog', { name: 'Gather the suspects' }).waitFor();
    await shot('9c-summons-mobile');
    // Here the speaker who was standing by makes no sound when their turn comes (a voice line that does not take its
    // cue). The line is then said the old way, by a reader put up for it, and nobody is kept standing by after that.
    await page.evaluate(() => ((window.__mockHeldSilent = 1), (window.__mockLines = [])));
    await page.getByRole('button', { name: 'Bring them in' }).click();
    await page.getByText(/Name the killer when you are ready/).waitFor();
    await page.waitForFunction(() => !window.__mockReaders);
    const fell = await page.evaluate(() => ({ silent: window.__mockHeldSilent - 1, lines: window.__mockLines.map((l) => l.who === 'partner') }));
    assert.deepEqual(fell, { silent: 1, lines: [true, false] }, 'a speaker who misses their cue is still heard, and it is tried only once');
    await page.getByRole('button', { name: /Mary O'Connell/ }).click();
    await page.waitForTimeout(450); // the frames settle into their new widths
    await shot('9d-gathering-mobile');
    const heads = await page.locator('.parade-head').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: Math.round(r.width), h: Math.round(r.height), left: Math.round(r.left), right: Math.round(r.right) })));
    assert.ok(heads.length === 5 && heads.every((r) => r.w >= 36 && r.h >= 150 && r.left >= 0 && r.right <= 390), `five faces fit across a phone: ${JSON.stringify(heads)}`);
    await page.waitForFunction(() => !document.querySelector('.is-up, .is-down'));
    const gkeys = await page.locator('.gathering .dock .key').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) })));
    assert.ok(gkeys.length === 4 && gkeys.every((r) => r.w === r.h && r.top === gkeys[0].top && r.bottom <= 780), `gathering keys are round, on one line and on screen: ${JSON.stringify(gkeys)}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'no sideways scrolling in the gathering on a phone');
    await page.getByRole('button', { name: "Accuse Mary O'Connell" }).click();
    await page.getByText(/You are accusing Mary O'Connell of murder/).waitFor();
    await shot('9e-accusing-mobile');
    await page.getByRole('button', { name: /Yes, I accuse/ }).click();
    await page.getByText(/You are out of your mind/).waitFor();
    await page.getByRole('heading', { name: 'Wrong suspect' }).waitFor();
    // Right or wrong, the comic of what really happened comes before the sheet.
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByText('Collapsed', { exact: true }).waitFor();
    await shot('9f-verdict-mobile');
    // Typed: the right name with nothing behind it. That closes the case; Conan then asks for how and for why, two
    // tries each, and what was not shown is marked as missed on the verdict.
    await page.getByRole('button', { name: 'Start this case over' }).click();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await page.getByRole('button', { name: 'Gather the suspects' }).click();
    await page.getByRole('button', { name: 'Bring them in' }).click();
    await page.getByRole('button', { name: 'Type instead' }).click();
    const tell = async (text) => {
      await page.getByLabel('What you say to the room').fill(text);
      await page.keyboard.press('Enter');
    };
    await page.getByText(/Name the killer when you are ready/).waitFor();
    await tell('Vane, you killed him.');
    await page.getByRole('button', { name: /Yes, I accuse Vane/ }).click();
    await page.getByText('A fine story. You have nothing.').waitFor();
    await page.getByText('We have our killer, boss. How did they do it, boss?').waitFor();
    const step = (state, text) => page.locator(`.docket .is-${state}`, { hasText: text }).waitFor();
    await step('made', 'The killer: Dr. Silas Vane');
    await step('asked', 'How it was done');
    await page.getByText(/You have your killer\. Type how it was done, or rest your case/).waitFor();
    // A miss: he says something is missing and asks again. A second: he leaves it and asks why.
    await tell('You are a bad man.');
    await page.getByText('Something is still missing, boss. How did they do it, boss?').waitFor();
    await page.getByText(/Type how it was done: one more try/).waitFor();
    await shot('9g-defence-mobile');
    await tell('You know you did it.');
    await page.getByText('We will leave that one. And why, boss?').waitFor();
    await step('missed', 'How it was done');
    await step('asked', 'Why');
    // Why is shown. Nothing is left to ask: the killer admits nothing, and the case is closed all the same.
    await tell('Because he was about to be ruined.');
    await page.getByText('It is enough to hold them, boss. Case closed.').waitFor();
    await page.getByRole('heading', { name: 'Case closed' }).waitFor();
    await page.locator('.comic').waitFor();
    await page.getByRole('button', { name: 'Skip' }).click();
    // Two stars of five: the name and the motive. What was missed is set out under each star not earned.
    await page.getByRole('img', { name: '2 of 5 stars' }).waitFor();
    await page.getByText('Thin', { exact: true }).waitFor();
    assert.deepEqual(await page.locator('.summation-points li.is-made').allInnerTexts().then((all) => all.map((t) => t.replace(/\s+/g, ' ').trim())), ['★ Named the killer (earned)', '★ Showed why (earned)']);
    await page.getByText('You did not show the room how it was done.').waitFor();
    await page.getByText(/left the room with their secrets intact/).waitFor();
    await shot('9h-verdict-stars-mobile');
    await page.getByRole('button', { name: 'Start this case over' }).click();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('button', { name: 'Open the case file' }).first().click();
    await page.getByRole('button', { name: /Mary O'Connell/ }).click();
    await page.getByRole('button', { name: 'Speak instead' }).click(); // the last scene was typed
    await page.getByText('Waiting for you to speak').waitFor();
    await shot('10-room-mobile');
    const fsRoom = await page.getByRole('button', { name: 'Full screen', exact: true }).boundingBox();
    assert.ok(fsRoom.x + fsRoom.width > 390 - 40 && fsRoom.y < 60, `full screen button at the top right of the room on a phone: ${JSON.stringify(fsRoom)}`);
    await page.waitForFunction(() => !document.querySelector('.is-up, .is-down')); // the key just pressed has sprung back
    const keys = await page.locator('.room .dock .key').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map((r) => ({ w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) })));
    assert.equal(keys.length, 5, 'five keys in the room');
    assert.ok(keys.every((r) => r.w === r.h && r.top === keys[0].top && r.bottom <= 780), `room keys are round, on one line and on screen: ${JSON.stringify(keys)}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'no sideways scrolling in the room on a phone');
    await page.goto(`http://localhost:${PORT}/?mock#/`);
    await page.getByRole('button', { name: /Case files/ }).waitFor();
    await shot('11-cover-mobile');

    // The notes give each claim's time in figures, whatever words the note-taker used, and what is not a clock time
    // is left as written. On a phone the key that gathers the suspects is a lamp shining down, not a stamp.
    {
      const c1 = require('../src/generated/cases.json')[0];
      const who = c1.suspects.map((x) => x.id);
      const statements = [
        ['At ten', 1320],
        ['From half past ten', 1350],
        ["At eleven o'clock", 1380],
        ['11:00 to 11:30 PM', 1380],
        ['A quarter to midnight', 1425],
        ['Until midnight', 1440],
        ['all evening', null],
      ].map(([when, minute], i) => ({ id: `st${i + 1}`, suspectId: who[i % who.length], when, minute, claim: 'Says so.', quote: '' }));
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 780 } }));
      await context.addInitScript(
        ({ id, statements }) => localStorage.setItem('five-liars', JSON.stringify({ state: { cases: { [id]: { briefed: true, log: {}, revealed: {}, pressure: {}, pins: [], board: { basis: 'x', statements, conflicts: [] } } }, input: 'text', sound: false }, version: 0 })),
        { id: c1.id, statements },
      );
      const phone = await context.newPage();
      phone.on('pageerror', (e) => errors.push(String(e)));
      await phone.goto(`http://localhost:${PORT}/?mock#/case/${c1.id}`);
      await phone.locator('.pad').waitFor();
      assert.deepEqual(await phone.locator('.pad-when').allTextContents(), ['At 10:00 PM', 'From 10:30 PM', 'At 11:00 PM', '11:00 to 11:30 PM', '11:45 PM', 'Until 12:00 AM', 'all evening']);
      const gather = phone.getByRole('button', { name: 'Gather the suspects', exact: true }).last();
      assert.equal(await gather.locator('svg.spot').count(), 1, 'the key that gathers the suspects shows the lamp');
      if (shots) await phone.screenshot({ path: path.join(shots, '12-notes-mobile.png') });
      await context.close();
    }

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
