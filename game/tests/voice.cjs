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
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const path = require('node:path');

const PORT = 4186;
const BASE = `http://localhost:${PORT}/`;

/** Runs in the page before the game: the stand-in server, and a record of what the game does with audio. */
const standIn = () => {
  localStorage.setItem('five-liars.api', 'http://stand-in.invalid');
  const T = (window.__t = { audios: [], lines: [], sessions: [], mics: [] });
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

  const tone = () => {
    const ctx = (T.ctx ??= new AudioContext());
    const osc = ctx.createOscillator();
    const out = ctx.createMediaStreamDestination();
    osc.connect(out);
    osc.start();
    return out.stream.getAudioTracks()[0];
  };
  const answer = async (req) => {
    const far = new NativePC();
    const s = { mode: req.mode, who: req.characterId, at: performance.now(), earlier: T.lines.slice(0, -1).map(state) };
    T.sessions.push(s);
    far.addTrack(tone());
    far.ondatachannel = (e) => {
      const ch = (s.channel = e.channel);
      const send = (ev) => ch.readyState === 'open' && ch.send(JSON.stringify(ev));
      s.say = (text) => text.split(' ').forEach((w, i) => setTimeout(() => send({ type: 'session.output_transcript.delta', delta: `${w} ` }), 60 * i));
      s.hear = (text) => send({ type: 'session.input_transcript.delta', delta: text });
      ch.onopen = () => {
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
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'], hasTouch: true, isMobile: true });
    await context.addInitScript(standIn);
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
      assert.match(readout, /paused by browser 0x, out via player/);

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
      await page.waitForFunction(() => /paused by browser 2x, out via CONTEXT/.test(document.querySelector('#voicecheck')?.textContent ?? ''), null, { timeout: 4000 });
      assert.match(await page.locator('#voicecheck').textContent(), /log .*PAUSE [0-9.]+.*PAUSE [0-9.]+/);
      // However often it is paused after that, it is found and started again, and nothing is sent out twice.
      for (let i = 0; i < 8; i++) await pauseIt();
      await page.waitForTimeout(1200);
      const after = await voice();
      assert.ok(!after.player.paused && after.player.muted, 'still running');
      assert.equal(await page.evaluate(() => window.__t.toSpeaker), 1);
      await context.close();
      // Without it there is nothing on the screen.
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
