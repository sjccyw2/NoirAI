// The real voice line (WebRTC), against a stand-in for OpenAI that lives in the same page.
//   npm run build && node tests/voice.cjs
// Mock mode replaces the voice line altogether, so nothing else tests it. Here the game runs as it does
// for a player, and the far end of each line is a second peer connection in the page: it answers the
// offer, plays a tone as "the voice" and sends the transcript events a session sends. No server, no cost.
//
// What it checks is the part a phone is fussy about: lines go up one at a time. Conan at the scene comes
// straight after the narrator, and Conan called over mid-interrogation comes straight after the suspect;
// each must wait until the line before has let go of the microphone and the loudspeaker.
//
// It runs in desktop Chromium, which forgives what a phone does not, so it shows the order of events and
// that the voice plays. It cannot show that a phone is happy.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const toured = require('./toured.cjs');
const RECORDING = toured.recording;
const cases = require('../src/generated/cases.json');
const c1 = cases[0];

const PORT = 4186;
const BASE = `http://localhost:${PORT}/`;

/** Runs in the page before the game: the stand-in server, and a record of what the game does with audio. */
const standIn = () => {
  localStorage.setItem('five-liars.api', 'http://stand-in.invalid');
  const T = (window.__t = { audios: [], lines: [], sessions: [], mics: [], contexts: 0 });
  // The screen lock a phone offers, counted.
  T.wake = { held: 0, asked: 0 };
  Object.defineProperty(navigator, 'wakeLock', {
    configurable: true,
    value: {
      request: async () => {
        T.wake.asked += 1;
        T.wake.held += 1;
        const lock = new EventTarget();
        lock.release = async () => {
          T.wake.held -= 1;
          lock.dispatchEvent(new Event('release'));
        };
        return (T.wake.last = lock);
      },
    },
  });
  // Every audio context the game makes: each one takes one of the browser's few audio outputs.
  const NativeContext = window.AudioContext;
  window.AudioContext = function (...a) {
    T.contexts += 1;
    return new NativeContext(...a);
  };
  window.AudioContext.prototype = NativeContext.prototype;
  const NativeAudio = window.Audio;
  window.Audio = function (...a) {
    const el = new NativeAudio(...a);
    T.audios.push(el);
    return el;
  };
  window.Audio.prototype = NativeAudio.prototype;
  // With ?refuse in the address: a browser that will not start a voice until the page is touched. (Chromium's own
  // autoplay rule cannot stand in for this: it lets a page that holds the microphone play whatever it likes.)
  if (new URLSearchParams(location.search).has('refuse')) {
    let touched = false;
    window.addEventListener('pointerdown', () => (touched = true), true);
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      return touched || !this.srcObject ? play.call(this) : Promise.reject(new DOMException('no touch yet', 'NotAllowedError'));
    };
    Object.defineProperty(HTMLMediaElement.prototype, 'autoplay', { get: () => false, set: () => undefined });
  }
  // What the game sends straight to the loudspeaker through an audio context.
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (to, ...rest) {
    if (to === this.context.destination && this instanceof MediaStreamAudioSourceNode) T.toSpeaker = (T.toSpeaker ?? 0) + 1;
    return connect.call(this, to, ...rest);
  };
  const NativePC = window.RTCPeerConnection;
  window.RTCPeerConnection = function (...a) {
    const pc = new NativePC(...a);
    T.lines.push(pc);
    return pc;
  };
  window.RTCPeerConnection.prototype = NativePC.prototype;
  // Each time the game asks for the microphone: was every earlier line down by then?
  const state = (pc) => `${pc.connectionState}:${pc.getSenders().map((s) => s.track?.readyState ?? 'none').join()}`;
  const getUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = (c) => {
    T.mics.push({ earlier: T.lines.map(state), playing: T.audios.filter((a) => a.srcObject).length });
    return getUserMedia(c).then((stream) => ((T.mics.at(-1).track = stream.getAudioTracks()[0]), stream));
  };

  const tone = (s) => {
    const ctx = (T.ctx ??= new NativeContext());
    const osc = ctx.createOscillator();
    const out = ctx.createMediaStreamDestination();
    osc.connect(out);
    osc.start();
    s.hush = () => osc.stop(); // the voice stops; the line stays up, silent
    return out.stream.getAudioTracks()[0];
  };
  const answer = async (req) => {
    const far = new NativePC();
    const s = { mode: req.mode, who: req.characterId, setting: req.setting, script: req.script, from: req.from, only: req.only, at: performance.now(), earlier: T.lines.slice(0, -1).map(state) };
    T.sessions.push(s);
    far.addTrack(tone(s));
    far.ondatachannel = (e) => {
      const ch = (s.channel = e.channel);
      const send = (ev) => ch.readyState === 'open' && ch.send(JSON.stringify(ev));
      s.say = (text) => text.split(' ').forEach((w, i) => setTimeout(() => send({ type: 'session.output_transcript.delta', delta: `${w} ` }), 60 * i));
      s.hear = (text) => send({ type: 'session.input_transcript.delta', delta: text });
      ch.onopen = () => {
        // While a recording is being made (window.__reads is set), a reader says the words it was given, briskly,
        // and then falls silent, as the real one does. Otherwise the stand-in's voice never stops.
        const given = !window.__reads ? undefined : req.mode === 'line' ? req.line : req.mode === 'narration' && req.only ? window.__reads[req.script]?.[req.from] : undefined;
        if (given) {
          const words = given.split(' ');
          return void setTimeout(() => {
            send({ type: 'session.started' });
            words.forEach((w, i) => setTimeout(() => send({ type: 'session.output_transcript.delta', delta: `${w} ` }), 15 * i));
            setTimeout(s.hush, 15 * words.length + 300);
          }, 200);
        }
        const first = req.mode !== 'interrogation' && req.mode !== 'listen' && !(req.mode === 'partner' && req.history?.length && !req.handoff);
        if (first) setTimeout(() => (send({ type: 'session.started' }), s.say(`This is ${req.characterId} speaking first.`)), 300);
      };
    };
    await far.setRemoteDescription({ type: 'offer', sdp: req.sdp });
    await far.setLocalDescription(await far.createAnswer());
    await new Promise((r) => (far.iceGatheringState === 'complete' ? r() : ((far.onicegatheringstatechange = () => far.iceGatheringState === 'complete' && r()), setTimeout(r, 3000))));
    return { sessionId: `stand_in_${T.sessions.length}`, sdp: far.localDescription.sdp };
  };
  const nativeFetch = window.fetch.bind(window);
  window.fetch = async (url, init) => {
    const u = String(url);
    if (!u.startsWith('http://stand-in.invalid')) return nativeFetch(url, init);
    const body = init?.body ? JSON.parse(init.body) : {};
    const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
    await new Promise((r) => setTimeout(r, 300)); // the Worker and OpenAI take a moment
    if (u.endsWith('/api/health')) return json({ ok: true, keyConfigured: true, locked: false });
    if (u.endsWith('/api/session')) return json(await answer(body));
    // The ending's words come with a verdict. Here they are made up: the real ones are the Worker's secret.
    if (u.endsWith('/api/accuse') && window.__reads) {
      const nobody = { id: 's_001', name: 'Nobody', secret: '', reveal: '' };
      return json({ correct: false, killer: nobody, accused: nobody, suspects: [], finale: { panels: window.__reads.closing.map((say) => ({ image: 'lineup', caption: '', say })) } });
    }
    if (u.endsWith('/api/command')) return json({ action: /^\s*conan\b/i.test(body.utterance) ? 'partner' : 'none' });
    return json({ error: 'not in the stand-in' }, 404);
  };
};

(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, '../node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort', ...(process.env.DIST ? ['--outDir', process.env.DIST] : [])], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const errors = [];
  let page;
  const open = async (search = '') => {
    const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'], hasTouch: true, isMobile: true }));
    await context.addInitScript(standIn);
    // The comics' recordings are set aside: it is the live narrator's line that is watched here.
    await context.addInitScript(() => (window.__noRecordings = true));
    page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`${BASE}${search}#/files`);
    return context;
  };
  /** Waits until the game has `n` lines up and connected. */
  const lines = (n) => page.waitForFunction((k) => window.__t.sessions.length >= k && window.__t.sessions[k - 1].channel?.readyState === 'open', n, { timeout: 20000 });
  /** What the game is doing with the newest line: sampled twice, so that playing can be told from stuck. */
  const voice = async () => {
    const read = () =>
      page.evaluate(async () => {
        const T = window.__t;
        const el = [...T.audios].reverse().find((a) => a.srcObject);
        const pc = T.lines.at(-1);
        let energy = 0;
        for (const r of (await pc.getStats()).values()) if (r.type === 'inbound-rtp' && r.kind === 'audio') energy = r.totalAudioEnergy ?? 0;
        return {
          who: `${T.sessions.at(-1).who}:${T.sessions.at(-1).mode}`,
          line: pc.connectionState,
          mic: pc.getSenders().map((s) => s.track?.readyState).join(),
          energy,
          player: el ? { paused: el.paused, muted: el.muted, at: el.currentTime, inPage: el.isConnected } : null,
          playing: T.audios.filter((a) => a.srcObject).length,
        };
      });
    const before = await read();
    await page.waitForTimeout(800);
    const after = await read();
    return { ...after, moved: after.player && before.player ? after.player.at - before.player.at : 0, arrived: after.energy - before.energy };
  };
  const audible = (v, what) => {
    assert.equal(v.line, 'connected', `${what}: the line is up`);
    assert.ok(v.player && !v.player.paused && !v.player.muted && v.player.inPage, `${what}: the voice is being played from the page: ${JSON.stringify(v.player)}`);
    assert.ok(v.moved > 0.4, `${what}: the player is moving, not stuck (${v.moved.toFixed(2)} s in 0.8 s)`);
    assert.ok(v.arrived > 0, `${what}: sound is arriving on the line`);
    assert.equal(v.playing, 1, `${what}: one voice at a time`);
  };
  /** Every earlier line was down when the newest one went up, and nothing was still playing. */
  const inTurn = async (what) => {
    const earlier = await page.evaluate(() => window.__t.sessions.at(-1).earlier);
    assert.ok(earlier.every((s) => s.startsWith('closed')), `${what}: every earlier line was closed before this one was offered: ${earlier}`);
  };
  /** How many times the microphone has been asked for, and whether each one handed over is still on. */
  const mics = () => page.evaluate(() => window.__t.mics.map((m) => m.track?.readyState ?? 'pending'));

  try {
    // ---------- The cold open, then the scene: Conan speaks first, straight after the narrator is hung up ----------
    {
      const context = await open();
      await page.getByRole('button', { name: /The Midnight Whistle/ }).click();
      await page.locator('.comic').waitFor();
      await lines(1);
      await page.waitForTimeout(800);
      const narrator = await voice();
      assert.equal(narrator.who, 'narrator:narration');
      audible(narrator, 'the narrator');
      assert.equal(await page.evaluate(() => window.__t.mics.length), 0, 'the narrator does not ask for the microphone');
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.locator('.walk').waitFor({ timeout: 20000 });
      await lines(2);
      await page.getByText('This is partner speaking first.').waitFor({ timeout: 5000 }); // his words, on the screen
      const conan = await voice();
      assert.equal(conan.who, 'partner:scene');
      audible(conan, 'Conan at the scene');
      assert.equal(conan.mic, 'live', 'and he can hear the detective');
      await inTurn('Conan at the scene');
      const asked = await page.evaluate(() => window.__t.mics.at(-1));
      assert.ok(asked.earlier.every((line) => line.startsWith('closed')) && asked.playing === 0, `the microphone was asked for only after the narrator's line was down and silent: ${JSON.stringify(asked)}`);
      await context.close();
    }

    // ---------- A suspect, then "Conan, ..." said to the suspect: the room is handed to Conan, who answers at once ----------
    {
      const context = await open();
      await page.goto(`${BASE}#/case/case_001/room/s_001`);
      await page.reload();
      await lines(1);
      await page.evaluate(() => window.__t.sessions.at(-1).say('I was in the dining car, as I told the constable.'));
      await page.waitForTimeout(600);
      audible(await voice(), 'a suspect');
      await page.evaluate(() => window.__t.sessions.at(-1).hear('Conan, what should I ask next?'));
      await page.waitForFunction(() => location.hash === '#/case/case_001/partner', null, { timeout: 15000 });
      await lines(2);
      await page.getByText('This is partner speaking first.').waitFor({ timeout: 5000 });
      const conan = await voice();
      assert.equal(conan.who, 'partner:partner');
      audible(conan, 'Conan, called over by voice');
      assert.equal(conan.mic, 'live', 'and he can hear the detective');
      await inTurn('Conan, called over by voice');
      // One stretch of listening: the microphone the suspect's line had is handed on, not switched off and on again.
      assert.deepEqual(await mics(), ['live'], 'the microphone was asked for once and is still on');
      const handed = await page.evaluate(() => window.__t.lines.at(-1).getSenders()[0].track === window.__t.mics[0].track && window.__t.mics[0].track.enabled);
      assert.ok(handed, 'Conan listens on the microphone the suspect was heard on');

      // From Conan straight to another suspect: again one line at a time.
      await page.evaluate(() => (location.hash = '#/case/case_001/room/s_002'));
      await lines(3);
      await page.evaluate(() => window.__t.sessions.at(-1).say('I never left my compartment.'));
      await page.waitForTimeout(600);
      audible(await voice(), 'the next suspect');
      await inTurn('the next suspect');
      assert.deepEqual(await mics(), ['live'], 'still the one microphone');
      // Leaving for the case file gives the microphone back a few seconds later, not at once and not never.
      await page.evaluate(() => (location.hash = '#/case/case_001'));
      await page.waitForTimeout(1500);
      assert.deepEqual(await mics(), ['live'], 'kept for a moment, in case another line follows');
      await page.waitForTimeout(4000);
      assert.deepEqual(await mics(), ['ended'], 'then given back');
      // A line that goes up after that asks for it afresh.
      await page.evaluate(() => (location.hash = '#/case/case_001/room/s_003'));
      await lines(4);
      assert.deepEqual(await mics(), ['ended', 'live']);
      await context.close();
    }

    // ---------- Conan's tour, at his desk: each thing he says is a reader's line, and the desk's own line waits for the last ----------
    {
      const context = await open();
      // A first-time player who has been through the setup. (Added after the profile's "tour already had", so it is the one that counts.)
      await context.addInitScript(() => localStorage.setItem('five-liars.tour', JSON.stringify({ state: { on: true, seen: ['setup'] }, version: 0 })));
      // His lines as they are said when none has been recorded: live. (The next part is the same with recordings.)
      await context.route('**/audio/tour/index.json', (route) => route.fulfill({ json: [] }));
      await page.goto(`${BASE}#/case/case_001/partner`);
      await page.reload();
      await page.getByRole('dialog', { name: 'Conan shows you round' }).waitFor();
      await lines(1);
      await page.waitForTimeout(800);
      const first = await voice();
      assert.equal(first.who, 'partner:line');
      assert.equal(await page.evaluate(() => window.__t.sessions[0].setting), 'tour', 'the Worker is told he is showing someone round');
      audible(first, 'Conan, showing the detective round');
      assert.equal(await page.evaluate(() => window.__t.mics.length), 0, 'nothing he says on the tour asks for the microphone');
      await page.getByRole('button', { name: 'Next', exact: true }).click();
      await lines(2);
      await page.waitForTimeout(800);
      const second = await voice();
      assert.equal(second.who, 'partner:line');
      audible(second, "Conan's next line");
      await inTurn("Conan's next line");
      assert.equal(await page.evaluate(() => window.__t.mics.length), 0, 'still no microphone');
      // The tour over, the desk's own line goes up: after his last line is down, and only then is the microphone asked for.
      await page.getByRole('button', { name: 'Got it' }).click();
      await lines(3);
      await page.getByText('This is partner speaking first.').waitFor({ timeout: 5000 });
      const desk = await voice();
      assert.equal(desk.who, 'partner:partner');
      audible(desk, 'Conan at his desk, after the tour');
      assert.equal(desk.mic, 'live', 'and now he can hear the detective');
      await inTurn('Conan at his desk, after the tour');
      const asked = await page.evaluate(() => window.__t.mics.at(-1));
      assert.ok(asked.earlier.every((line) => line.startsWith('closed')) && asked.playing === 0, `the microphone was asked for only after his last tour line was down and silent: ${JSON.stringify(asked)}`);
      assert.deepEqual(await mics(), ['live'], 'asked for once');
      await context.close();
    }

    // ---------- Conan's tour with his lines recorded: they play at once, with no line put up, and the desk's own line follows ----------
    {
      const context = await open();
      await context.addInitScript(() => localStorage.setItem('five-liars.tour', JSON.stringify({ state: { on: true, seen: ['setup'] }, version: 0 })));
      const keys = await page.evaluate(() => window.__tourKeys());
      await context.route('**/audio/tour/index.json', (route) => route.fulfill({ json: keys }));
      await context.route('**/audio/tour/*.mp3', (route) => route.fulfill({ contentType: 'audio/wav', body: RECORDING }));
      await page.goto(`${BASE}#/case/case_001/partner`);
      await page.reload();
      await page.getByRole('dialog', { name: 'Conan shows you round' }).waitFor();
      // No live session to wait for: the recording is playing a moment after the words are up.
      await page.waitForFunction(() => window.__recorded === 1, null, { timeout: 3000 });
      await page.waitForTimeout(600);
      assert.equal(await page.evaluate(() => window.__soundState().ducked), true, 'the room tone makes way for him');
      await page.getByRole('button', { name: 'Next', exact: true }).click();
      await page.waitForTimeout(700);
      assert.equal(await page.evaluate(() => window.__recorded), 1, 'the line before is cut off and the next one plays: one voice');
      assert.deepEqual(await page.evaluate(() => [window.__t.sessions.length, window.__t.mics.length]), [0, 0], 'no voice line is put up for a recorded line, and no microphone asked for');
      await page.getByRole('button', { name: 'Got it' }).click();
      await lines(1);
      await page.getByText('This is partner speaking first.').waitFor({ timeout: 5000 });
      assert.equal(await page.evaluate(() => window.__recorded), 0, 'his recording has stopped');
      const desk = await voice();
      assert.equal(desk.who, 'partner:partner');
      audible(desk, 'Conan at his desk, after a recorded tour');
      assert.equal(desk.mic, 'live');
      assert.equal(await page.evaluate(() => window.__t.contexts), 1, 'the recordings play in the game\'s one audio context');
      await context.close();
    }

    // ---------- Recording, from developer mode: the tour's lines and a case's comics, a take each, into a zip; then filed ----------
    {
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'five-liars-takes-'));
      const reads = { opening: c1.opening.panels.map((p) => p.say), closing: ['The first of it.', 'And the rest of it, which nobody here could know.'] };
      const context = await open('?dev');
      await context.addInitScript((reads) => (window.__reads = reads), reads);
      await page.reload();
      const unpack = async (button, name) => {
        const [download] = await Promise.all([page.waitForEvent('download', { timeout: 300000 }), button.click()]);
        assert.equal(download.suggestedFilename(), name);
        const zip = path.join(tmp, name);
        await download.saveAs(zip);
        const dir = path.join(tmp, name.replace('.zip', ''));
        execFileSync('unzip', ['-q', '-o', zip, '-d', dir]);
        return { zip, dir, list: JSON.parse(fs.readFileSync(path.join(dir, 'takes.json'), 'utf8')) };
      };
      const plain = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '');

      // The tour: every line he can say aloud, once each, in his voice and as on the tour.
      const wanted = await page.evaluate(() => [...new Set(window.__tourKeys())]);
      const tour = await unpack(page.locator('#dev-rec-tour'), 'five-liars-takes-tour.zip');
      assert.deepEqual(tour.list.takes.map((t) => t.key), wanted, 'one take for each line of the tour');
      assert.deepEqual(tour.list.missing, []);
      for (const take of tour.list.takes) {
        assert.equal(take.file, `tour/${take.key}.webm`);
        assert.equal(plain(take.heard), plain(take.text), 'what was said is what was written');
        assert.ok(fs.statSync(path.join(tour.dir, take.file)).size > 2000, `${take.file} holds a recording`);
      }
      let sessions = await page.evaluate(() => window.__t.sessions.map((s) => ({ who: `${s.who}:${s.mode}`, setting: s.setting, earlier: s.earlier })));
      assert.equal(sessions.length, wanted.length, 'one session a take');
      assert.ok(sessions.every((s) => s.who === 'partner:line' && s.setting === 'tour' && s.earlier.every((line) => line.startsWith('closed'))), 'each is a reader in his voice, put up after the one before came down');
      assert.equal(await page.evaluate(() => window.__t.mics.length), 0, 'recording asks for no microphone');
      await page.getByText(`Recorded ${wanted.length} takes`).waitFor();

      // Which case's comics: any of them, chosen from the list. It is the first until one is chosen, and then it stays put.
      {
        const pick = page.locator('#dev-rec-pick');
        // Every numbered case, and after them the grey files (each arc's last case), which are not recorded from here.
        const grey = require('../src/generated/last.json');
        assert.equal(await pick.locator('option').count(), cases.length + grey.length, 'every case is in the list, and the grey files after them');
        await pick.selectOption(grey[0].id);
        assert.ok(await page.locator('#dev-rec-case').isDisabled(), 'a grey file is not recorded');
        await pick.selectOption(cases[0].id);
        assert.equal(await page.locator('#dev-rec-case').textContent(), 'Rec comics 01');
        await pick.selectOption(cases[1].id);
        assert.equal(await page.locator('#dev-rec-case').textContent(), 'Rec comics 02', 'the key records the case chosen');
        await page.evaluate(() => (location.hash = '#/'));
        assert.equal(await pick.inputValue(), cases[1].id, 'and a change of screen does not move it');
        await pick.selectOption(c1.id);
        assert.equal(await page.locator('#dev-rec-case').textContent(), 'Rec comics 01');
      }

      // A case's comics, stopped part-way: what was finished is still handed over.
      const [stopped] = await Promise.all([
        unpack(page.locator('#dev-rec-case'), 'five-liars-takes-comics-01.zip'),
        page.getByText('Recording 3 of').waitFor({ timeout: 60000 }).then(() => page.locator('#dev-stop').click()),
      ]);
      assert.deepEqual(stopped.list.takes.map((t) => `${t.kind} ${t.panel}`), ['opening 0', 'opening 1'], 'the take that was cut off is not kept');
      // And in full: the opening's panels and the ending's, one take a panel.
      const comics = await unpack(page.locator('#dev-rec-case'), 'five-liars-takes-comics-01.zip');
      assert.deepEqual(comics.list.takes.map((t) => `${t.kind} ${t.panel}`), [...reads.opening.map((_, i) => `opening ${i}`), ...reads.closing.map((_, i) => `closing ${i}`)]);
      assert.deepEqual(comics.list.takes.map((t) => t.text), [...reads.opening, ...reads.closing]);
      sessions = (await page.evaluate(() => window.__t.sessions.map((s) => `${s.who}:${s.mode}:${s.script}:${s.from}:${s.only}`))).slice(-(reads.opening.length + reads.closing.length));
      assert.deepEqual(sessions, [...reads.opening.map((_, i) => `narrator:narration:opening:${i}:true`), ...reads.closing.map((_, i) => `narrator:narration:closing:${i}:true`)], `the narrator reads one panel a session: ${sessions}`);
      await context.close();

      // Filed: trimmed, the comic's panels joined with the second each starts at, and the tour's lines listed.
      const out = path.join(tmp, 'audio');
      const caseFile = path.join(__dirname, '../../worker/src/cases/case_001.ts');
      const caseBefore = fs.readFileSync(caseFile, 'utf8');
      const said = execFileSync(process.execPath, [path.join(__dirname, '../node_modules/tsx/dist/cli.mjs'), 'scripts/takes.ts', tour.zip, comics.zip], { cwd: path.join(__dirname, '..'), env: { ...process.env, TAKES_OUT: out }, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
      const length = (file) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());
      assert.deepEqual(JSON.parse(fs.readFileSync(path.join(out, 'tour/index.json'), 'utf8')), [...wanted].sort(), 'the tour\'s recordings are listed for the game');
      for (const key of wanted) {
        const seconds = length(path.join(out, `tour/${key}.mp3`));
        assert.ok(seconds > 0.3 && seconds < 3, `tour/${key}.mp3 is the take with the quiet cut away: ${seconds} s`);
      }
      const cues = JSON.parse(fs.readFileSync(path.join(out, 'case_001-opening.json'), 'utf8'));
      assert.equal(cues.length, reads.opening.length);
      assert.ok(cues[0] === 0 && cues.every((cue, i) => i === 0 || cue > cues[i - 1] + 0.6), `each panel starts after the one before and its pause: ${cues}`);
      const whole = length(path.join(out, 'case_001-opening.mp3'));
      assert.ok(whole > cues.at(-1) + 0.8 && whole < cues.at(-1) + 4, `the opening is one file as long as its panels: ${whole} s, cues ${cues}`);
      // The ending here was recorded from made-up words, not the case's own: it is left out, and the case is untouched.
      assert.match(said, /case_001 opening: 6 panels/);
      assert.deepEqual(fs.readdirSync(out).sort(), ['case_001-opening.json', 'case_001-opening.mp3', 'tour']);
      assert.equal(fs.readFileSync(caseFile, 'utf8'), caseBefore);
      fs.rmSync(tmp, { recursive: true, force: true });
    }

    // ---------- A browser that will not start the voice by itself: the next touch does ----------
    {
      const context = await open('?refuse');
      await page.goto(`${BASE}?refuse#/case/case_001/partner`);
      await lines(1);
      await page.waitForTimeout(800);
      const held = await voice();
      assert.ok(held.line === 'connected' && held.player.paused, `refused, the line is up but the voice is not played: ${JSON.stringify(held)}`);
      await page.touchscreen.tap(195, 500);
      await page.waitForTimeout(600);
      audible(await voice(), 'after a touch');
      await context.close();
    }

    // ---------- The voice check: ?voicecheck puts a readout of the open line on the screen ----------
    // Written the way it was once typed: run onto the end of the server's address. The address is tidied and
    // remembered tidy, and the check is still switched on.
    {
      const context = await open('?voicecheck');
      await page.goto(`${BASE}?api=http://stand-in.invalid?voicecheck#/case/case_001/partner`);
      assert.equal(await page.evaluate(() => localStorage.getItem('five-liars.api')), 'http://stand-in.invalid', 'the server address is kept without what was run onto it');
      await lines(1);
      await page.waitForFunction(() => /arriving \d+ packets \(\d+\/s\), energy [0-9.]*[1-9]/.test(document.querySelector('#voicecheck')?.textContent ?? ''), null, { timeout: 8000 });
      const readout = await page.locator('#voicecheck').textContent();
      assert.match(readout, /partner \/ partner/);
      assert.match(readout, /line connected/);
      assert.match(readout, /mic live/);
      assert.match(readout, /player playing at/);
      assert.match(readout, /partner \/ partner {2}v4/);
      assert.match(readout, /paused by browser 0x, remade 0x, out via player/);

      // A browser that pauses the player by itself (a phone does, when something else takes the loudspeaker):
      // the voice is started again at once.
      const pauseIt = () => page.evaluate(() => [...window.__t.audios].reverse().find((a) => a.srcObject).pause());
      await pauseIt();
      await page.waitForTimeout(400);
      audible(await voice(), 'paused once by the browser');
      assert.equal(await page.evaluate(() => window.__t.toSpeaker ?? 0), 0);
      // Paused a second time, the player is kept running without sound and the voice goes out through the audio context.
      await pauseIt();
      await page.waitForTimeout(400);
      const second = await voice();
      assert.ok(second.player && !second.player.paused && second.player.muted && second.moved > 0.4 && second.arrived > 0, `paused twice, the player runs on, silent: ${JSON.stringify(second)}`);
      assert.equal(await page.evaluate(() => window.__t.toSpeaker), 1, 'and the voice is sent to the loudspeaker once, through the audio context');
      await page.waitForFunction(() => /paused by browser 2x, remade 0x, out via CONTEXT/.test(document.querySelector('#voicecheck')?.textContent ?? ''), null, { timeout: 4000 });
      assert.match(await page.locator('#voicecheck').textContent(), /log .*PAUSE [0-9.]+.*PAUSE [0-9.]+/);
      // However often it is paused after that, it is found and started again, and nothing is sent out twice.
      for (let i = 0; i < 8; i++) await pauseIt();
      await page.waitForTimeout(1200);
      const after = await voice();
      assert.ok(!after.player.paused && after.player.muted, 'still running');
      assert.equal(await page.evaluate(() => window.__t.toSpeaker), 1);
      await context.close();
    }

    // ---------- A player the browser refuses an audio output is made afresh; a page put away gives its output back ----------
    // A browser has only so many audio outputs across all its tabs (ten in Chrome on Android) and keeps hold of
    // one for some seconds after it was last used. A player that is refused one reports an error and is dead
    // from then on, though it says it is playing: the words arrive and nothing is heard.
    {
      const context = await open('?voicecheck');
      await page.goto(`${BASE}#/case/case_001/partner`);
      await lines(1);
      await page.waitForTimeout(600);
      audible(await voice(), 'before any refusal');
      // A conversation by voice is held without touching the phone, so it keeps the screen on.
      assert.equal(await page.evaluate(() => window.__t.wake.held), 1, 'the screen is kept on while the line is open');
      const current = () => page.evaluate(() => window.__t.audios.findLastIndex((a) => a.srcObject));
      const first = await current();
      const fail = () => page.evaluate(() => [...window.__t.audios].reverse().find((a) => a.srcObject).dispatchEvent(new Event('error')));
      await fail();
      await fail(); // a browser may well report it twice
      await page.waitForTimeout(1000);
      assert.equal(await current(), first + 1, 'one new player, however often the old one complained');
      audible(await voice(), 'after the player was made afresh');
      assert.deepEqual(await page.evaluate((i) => ((a) => [a.isConnected, a.paused, a.srcObject === null])(window.__t.audios[i]), first), [false, true, true], 'the failed player is taken out of the page');
      await page.waitForFunction(() => /paused by browser 0x, remade 1x, out via player/.test(document.querySelector('#voicecheck')?.textContent ?? ''), null, { timeout: 4000 });
      assert.match(await page.locator('#voicecheck').textContent(), /log .*ERROR [0-9.]+.*REMADE [0-9.]+/);
      assert.equal(await page.locator('#voicehint').count(), 0, 'nothing is said to the player about one refusal');
      // Refused again and again, the player is told why there is no voice, and it goes when the voice is back.
      for (let i = 0; i < 3; i++) {
        await fail();
        await page.waitForFunction((n) => window.__t.audios.findLastIndex((a) => a.srcObject) > n, await current(), { timeout: 8000 });
      }
      assert.match(await page.locator('#voicehint').textContent(), /no sound output free/);
      await page.waitForFunction(() => !document.querySelector('#voicehint'), null, { timeout: 8000 });
      audible(await voice(), 'refused four times, then given an output');

      // The page put away (another tab in front, the phone locked): the player stops, which gives its audio output
      // back to the browser, and that is not counted as the browser pausing it. Brought back, it plays on.
      const hide = (hidden) =>
        page.evaluate((h) => {
          Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
          Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') });
          document.dispatchEvent(new Event('visibilitychange'));
        }, hidden);
      await hide(true);
      await page.waitForTimeout(1500); // longer than the check that restarts a paused player
      assert.equal(await page.evaluate(() => [...window.__t.audios].reverse().find((a) => a.srcObject).paused), true, 'put away, the player rests');
      // A browser takes the screen lock away from a page that is put away. It is asked for again when the page is back.
      const asked = await page.evaluate(() => window.__t.wake.last.release().then(() => window.__t.wake.asked));
      assert.equal(await page.evaluate(() => window.__t.wake.held), 0);
      await hide(false);
      await page.waitForTimeout(600);
      audible(await voice(), 'brought back');
      assert.deepEqual(await page.evaluate(() => [window.__t.wake.held, window.__t.wake.asked]), [1, asked + 1], 'and the screen is kept on again');
      assert.match(await page.locator('#voicecheck').textContent(), /paused by browser 0x, remade 4x, out via player/);

      // And through all of it the game has made one audio context: the sound engine's, which the meter shares.
      assert.equal(await page.evaluate(() => window.__t.contexts), 1, 'one audio context for the whole game');
      // The conversation over, the phone may dim again.
      await page.goto(`${BASE}#/files`);
      await page.waitForFunction(() => window.__t.wake.held === 0, null, { timeout: 6000 });
      await context.close();
    }

    {
      // Without ?voicecheck there is nothing on the screen.
      const plain = await open();
      // An address remembered with something run onto it, from before it was tidied, is put right on the next visit.
      await plain.addInitScript(() => localStorage.setItem('five-liars.api', 'http://stand-in.invalid?voicetest'));
      await page.goto(`${BASE}#/case/case_001/partner`);
      assert.equal(await page.evaluate(() => localStorage.getItem('five-liars.api')), 'http://stand-in.invalid');
      await lines(1);
      await page.waitForTimeout(1500);
      assert.equal(await page.locator('#voicecheck').count(), 0, 'no readout unless asked for');
      await plain.close();
    }

    assert.deepEqual(errors, [], 'no page errors');
    console.log('Voice line tests passed.');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
