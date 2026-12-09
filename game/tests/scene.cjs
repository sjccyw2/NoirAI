// Walks the crime scene in mock mode: no server, no microphone.
//   npm run build && node tests/scene.cjs
// Set SHOTS to a directory to save screenshots there.
//
// Nothing here depends on what the panorama looks like or where its hotspots
// are: the places come from the case data, and the projection is proved on a
// picture the test makes itself.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const toured = require('./toured.cjs');

const PORT = 4181;
const CASE = 'case_001';
const shots = process.env.SHOTS; // directory to save screenshots into, optional
const scene = require('../src/generated/cases.json').find((c) => c.id === CASE).scene;
const spots = scene.hotspots;
const total = spots.length;
const DONE = "That's everything, boss. Let's open the case file.";
/** "Brandy glass" is spoken of as "the brandy glass"; "The surgeon's report" and "His phone" keep their own first word. */
const named = (label) => {
  const lower = /^[A-Z][^A-Z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return /^(the|a|an|his|her|their|its|this|that|these|those)\s/i.test(label) ? lower : `the ${lower}`;
};
const near = (a, b, by, what) => assert.ok(Math.abs(a - b) <= by, `${what}: ${a} is not within ${by} of ${b}`);

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  // Vite is started directly (not through npx) so that stopping it at the end really stops it.
  const server = spawn(process.execPath, [path.join(__dirname, '..', 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    if (await fetch(`http://localhost:${PORT}/`).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch();
  const base = `http://localhost:${PORT}/`;
  const address = (extra = '') => `${base}?mock${extra}#/case/${CASE}/scene`;

  /** Opens the scene in a fresh browser profile. */
  async function arrive(options, url = address()) {
    const context = await toured(await browser.newContext({ deviceScaleFactor: 1, ...options }));
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(url);
    await page.locator('.walk.is-ready').waitFor();
    return { context, page, errors };
  }
  const store = (page) => page.evaluate((id) => JSON.parse(localStorage.getItem('five-liars')).state.cases[id] ?? {}, CASE);
  const view = (page) => page.evaluate(() => window.__pano.view());
  /** Waits for the camera to come to rest. */
  const settle = (page) =>
    page.evaluate(
      () =>
        new Promise((resolve) => {
          let last = '';
          let same = 0;
          const check = () => {
            const v = window.__pano.view();
            const now = `${v.yaw.toFixed(3)} ${v.pitch.toFixed(3)} ${v.fov.toFixed(3)}`;
            same = now === last ? same + 1 : 0;
            last = now;
            same >= 4 ? resolve() : requestAnimationFrame(check);
          };
          check();
        }),
    );
  /** Where the viewer says a hotspot is, and where its marker actually is on the page. */
  const placed = (page, clue) =>
    page.evaluate(
      ({ clue, spots }) => {
        const h = spots.find((s) => s.clue === clue);
        const canvas = document.querySelector('.walk-pano').getBoundingClientRect();
        const at = window.__pano.project(h.yaw, h.pitch);
        const el = document.querySelector(`.mark[data-clue="${clue}"]`);
        const box = el.getBoundingClientRect();
        // A glint is centred on its place; a tag hangs from its punched hole, 0.66rem in from its left edge.
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const x = el.classList.contains('is-found') ? box.x + 0.66 * rem : box.x + box.width / 2;
        return { at, off: el.classList.contains('is-off'), x: x - canvas.x, y: box.y + box.height / 2 - canvas.y, w: box.width, h: box.height };
      },
      { clue, spots },
    );

  /** A place on the panorama with nothing over it (no marker, no key, no words), to drag from or tap. */
  const clearPoint = (page, box) =>
    page.evaluate(({ x0, y0, x1, y1 }) => {
      const canvas = document.querySelector('.walk-pano');
      const clear = (x, y) => document.elementFromPoint(x, y) === canvas;
      for (let y = y0; y <= y1; y += 12)
        for (let x = x0; x <= x1; x += 12) if (clear(x, y) && clear(x - 44, y) && clear(x + 44, y) && clear(x, y - 30) && clear(x, y + 30)) return { x, y };
      throw new Error('nowhere clear on the panorama');
    }, box);
  /** Sets the zoom back so the view is `hfov` degrees across. */
  const zoomTo = async (page, hfov) => {
    const now = (await view(page)).hfov;
    const t = (deg) => Math.tan((deg / 2) * (Math.PI / 180));
    await page.evaluate((f) => window.__pano.zoomBy(f), t(now) / t(hfov));
    await settle(page);
  };
  /** Which exhibit the mock server says a question is about: the first whose name shares a word with it. */
  const mockHit = (text) => spots.find((h) => h.label.toLowerCase().split(/\s+/).some((word) => word.length > 3 && text.toLowerCase().includes(word)));
  /** A question that, in mock mode, finds something not yet found. */
  const questionFor = (found, ask) => {
    for (const s of spots) {
      const text = ask(s.label.toLowerCase());
      const hit = mockHit(text);
      if (hit && !found.includes(hit.clue)) return { text, hit };
    }
    throw new Error('no question finds anything new');
  };

  const step = (name) => console.log(`- ${name}`);
  try {
    // ---------- The projection, proved on a picture made for the purpose ----------
    step('The projection, proved on a picture made for the purpose');
    // Its red channel is the horizontal position in the picture and its green channel the vertical one, so
    // any pixel the viewer draws says which part of the picture it came from.
    {
      const { context, page, errors } = await arrive({ viewport: { width: 900, height: 700 } });
      const report = await page.evaluate(async () => {
        const W = 1024;
        const H = 512;
        const source = document.createElement('canvas');
        source.width = W;
        source.height = H;
        const ctx = source.getContext('2d');
        const data = ctx.createImageData(W, H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            data.data[i] = Math.round((x / (W - 1)) * 255);
            data.data[i + 1] = Math.round((y / (H - 1)) * 255);
            data.data[i + 2] = 128;
            data.data[i + 3] = 255;
          }
        ctx.putImageData(data, 0, 0);
        const src = source.toDataURL('image/png');

        const out = { checks: [], edges: [] };
        for (const [hspan, vspan, size] of [[360, 180, [640, 400]], [360, 180, [300, 620]], [200, 100, [640, 400]], [120, 60, [300, 620]]]) {
          const canvas = document.createElement('canvas');
          canvas.style.cssText = `position:fixed;left:0;top:0;width:${size[0]}px;height:${size[1]}px;z-index:999`;
          document.body.append(canvas);
          const pano = window.__createPano(canvas, { src, hspan, vspan, still: true });
          await pano.ready;
          const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
          const pixel = (x, y) => {
            const px = new Uint8Array(4);
            gl.readPixels(Math.round((x / size[0]) * canvas.width), Math.round((1 - y / size[1]) * canvas.height), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
            return [...px];
          };
          // Look in several directions; in each, check places across the view.
          for (const [yaw, pitch] of [[0, 0], [35, -20], [-70, 25], [140, -35], [-160, 10]]) {
            pano.lookAt(yaw, pitch, 0);
            pano.render();
            const v = pano.view();
            const middle = pano.project(v.yaw, v.pitch);
            out.checks.push({ what: 'middle x', got: middle.x, want: size[0] / 2, by: 0.01 });
            out.checks.push({ what: 'middle y', got: middle.y, want: size[1] / 2, by: 0.01 });
            for (const [dy, dp] of [[0, 0], [12, 0], [-12, 6], [8, -10], [-5, 12], [15, 9]]) {
              const at = { yaw: v.yaw + dy, pitch: v.pitch + dp };
              // Stay clear of the picture's own edges, where one pixel blends into the far side or the border.
              if (Math.abs(at.pitch) > vspan / 2 - 3 || (hspan < 360 && Math.abs(at.yaw) > hspan / 2 - 3)) continue;
              const turned = ((((at.yaw + 180) % 360) + 360) % 360) - 180;
              if (hspan === 360 && Math.abs(turned) > 176) continue;
              const p = pano.project(at.yaw, at.pitch);
              if (p.x < 2 || p.y < 2 || p.x > size[0] - 2 || p.y > size[1] - 2) continue;
              const [r, g, b] = pixel(p.x, p.y);
              const u = turned / hspan + 0.5;
              const w = 0.5 - at.pitch / vspan;
              out.checks.push({ what: `red at yaw ${at.yaw.toFixed(1)} pitch ${at.pitch.toFixed(1)} (${hspan}x${vspan}, ${size})`, got: r, want: u * 255, by: 3 });
              out.checks.push({ what: `green at yaw ${at.yaw.toFixed(1)} pitch ${at.pitch.toFixed(1)} (${hspan}x${vspan}, ${size})`, got: g, want: w * 255, by: 3 });
              out.checks.push({ what: 'blue', got: b, want: 128, by: 2 });
            }
          }
          // A phone short of memory takes the graphics context away and gives it back: the picture is drawn again.
          if (hspan === 360 && size[0] === 640) {
            const loser = gl.getExtension('WEBGL_lose_context');
            if (loser) {
              const lost = new Promise((r) => canvas.addEventListener('webglcontextlost', r, { once: true }));
              loser.loseContext();
              await lost;
              await new Promise((r) => setTimeout(r, 50)); // the browser will not restore until the loss has been fully reported
              const back = new Promise((r, no) => {
                canvas.addEventListener('webglcontextrestored', r, { once: true });
                setTimeout(() => no(new Error('the graphics context was not given back')), 5000);
              });
              loser.restoreContext();
              await back;
              pano.lookAt(40, 10, 0);
              pano.render();
              const p = pano.project(40, 10);
              const [r, g, b] = pixel(p.x, p.y);
              out.checks.push({ what: 'red after the context was lost and restored', got: r, want: (40 / 360 + 0.5) * 255, by: 3 });
              out.checks.push({ what: 'green after the context was lost and restored', got: g, want: (0.5 - 10 / 180) * 255, by: 3 });
              out.checks.push({ what: 'blue after the context was lost and restored', got: b, want: 128, by: 2 });
              out.restored = true;
            }
          }
          // A picture that does not go all the way round must never show its outside: push the view
          // as far as it will go in every direction, zoomed right out, and look at the corners.
          if (hspan < 360) {
            pano.zoomBy(0.01);
            for (const [yaw, pitch] of [[-400, -200], [400, -200], [-400, 200], [400, 200], [400, 0], [0, 200]]) {
              pano.lookAt(yaw, pitch, 0);
              pano.render();
              for (const [x, y] of [[1, 1], [size[0] - 1, 1], [1, size[1] - 1], [size[0] - 1, size[1] - 1], [size[0] / 2, 1], [size[0] - 1, size[1] / 2]]) {
                out.edges.push({ what: `${hspan}x${vspan} pushed to ${yaw},${pitch}, at ${x},${y}`, blue: pixel(x, y)[2] });
              }
            }
          }
          pano.destroy();
          canvas.remove();
        }
        return out;
      });
      assert.ok(report.checks.length > 200, `the projection was checked at many places: ${report.checks.length}`);
      for (const c of report.checks) near(c.got, c.want, c.by, `what is drawn agrees with project(): ${c.what}`);
      assert.ok(report.restored, 'losing and regaining the graphics context was checked');
      assert.ok(report.edges.length > 40, 'the edges were checked');
      for (const e of report.edges) near(e.blue, 128, 2, `the view stays inside the picture: ${e.what}`);
      assert.deepEqual(errors, [], 'no errors on the page');
      await context.close();
    }

    // ---------- The walk, on a phone held upright and on a desktop ----------
    step('The walk, on a phone held upright and on a desktop');
    for (const device of [
      { name: 'phone', viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
      { name: 'desktop', viewport: { width: 1440, height: 900 } },
    ]) {
      const phone = device.name === 'phone';
      const { context, page, errors } = await arrive({ viewport: device.viewport, hasTouch: device.hasTouch, isMobile: device.isMobile });
      const { width, height } = device.viewport;
      const shot = async (name) => shots && (await page.waitForTimeout(500), page.screenshot({ path: path.join(shots, `${device.name}-${name}.png`) }));
      const tap = (locator) => (phone ? locator.tap() : locator.click());
      const count = (n) => page.getByText(`${n} of ${total} exhibits found`).waitFor();
      const card = (clue) => page.getByRole('dialog', { name: `Exhibit ${clue + 1}: ${spots.find((s) => s.clue === clue).label}` });
      /** Asks Conan where to look, taps what he points at, and returns which exhibit it was. */
      const findNext = async () => {
        await tap(page.getByRole('button', { name: 'Where should I look?' }));
        const mark = page.locator('.mark.is-called:not(.is-off)');
        await mark.waitFor();
        await settle(page);
        const clue = Number(await mark.getAttribute('data-clue'));
        await tap(mark);
        await card(clue).waitFor();
        return clue;
      };

      // Arrival: the picture fills the screen, Conan greets, nothing has been found.
      await count(0);
      const canvas = await page.locator('.walk-pano').boundingBox();
      assert.deepEqual([canvas.x, canvas.y, canvas.width, canvas.height], [0, 0, width, height], 'the panorama fills the screen');
      assert.equal(await page.locator('.walk-pano').evaluate((el) => getComputedStyle(el).touchAction), 'none', 'dragging the picture cannot scroll the page');
      await page.getByText(/Here we are, boss/).waitFor();
      assert.equal(await page.evaluate(() => window.__pano.mode), 'webgl', 'drawn with WebGL');
      const start = await view(page);
      near(start.yaw, scene.start.yaw, 0.01, 'starts looking where the case says (yaw)');
      near(start.pitch, scene.start.pitch, 0.01, 'starts looking where the case says (pitch)');
      // How wide the view is suits how the screen is held.
      if (phone) assert.ok(start.hfov >= 60 && start.hfov <= 70, `an upright phone sees 60 to 70 degrees across: ${start.hfov}`);
      else assert.ok(start.hfov >= 90 && start.hfov <= 100, `a wide window sees 90 to 100 degrees across: ${start.hfov}`);
      assert.ok(start.fov <= 112, `the view is not stretched tall: ${start.fov}`);

      // The viewer's own account of where things are: the middle of the view is the middle of the screen, and
      // a point 20 degrees to the right on the horizon is right of centre by tan(20) / tan(half the view).
      const geometry = await page.evaluate(() => {
        const p = window.__pano;
        const before = p.view();
        const middle = p.project(before.yaw, before.pitch);
        p.lookAt(0, 0, 0);
        const level = p.view();
        const right = p.project(20, 0);
        const behind = p.project(180, 0);
        p.lookAt(before.yaw, before.pitch, 0);
        return { middle, level, right, behind };
      });
      near(geometry.middle.x, width / 2, 0.01, 'the middle of the view is the middle of the screen (x)');
      near(geometry.middle.y, height / 2, 0.01, 'the middle of the view is the middle of the screen (y)');
      const expected = width / 2 + ((width / 2) * Math.tan((20 * Math.PI) / 180)) / Math.tan((geometry.level.hfov / 2) * (Math.PI / 180));
      near(geometry.right.x, expected, 0.01, 'a point 20 degrees right is where the lens puts it');
      near(geometry.right.y, height / 2, 0.01, 'and it is on the horizon');
      assert.equal(geometry.behind.visible, false, 'a point behind the viewer is not on screen');

      // Every marker is a real button, sits exactly where the viewer says its place is, and is big enough for a thumb.
      assert.equal(await page.locator('.mark').count(), total, 'one marker per exhibit');
      assert.equal(await page.getByRole('button', { name: 'Something to examine', exact: true }).count(), total, 'an unfound marker is named only "Something to examine"');
      for (const s of spots) {
        const m = await placed(page, s.clue);
        assert.equal(m.off, !m.at.visible, `marker ${s.clue} is shown exactly when its place is in view`);
        if (!m.off) {
          near(m.x, m.at.x, 0.6, `marker ${s.clue} is at its place (x)`);
          near(m.y, m.at.y, 0.6, `marker ${s.clue} is at its place (y)`);
          assert.ok(m.w >= 44 && m.h >= 44, `marker ${s.clue} is at least 44px: ${m.w}x${m.h}`);
        }
        // An unfound thing is never named in words on the screen.
        assert.equal(await page.getByText(s.label, { exact: true }).count(), 0, `"${s.label}" is not given away before it is found`);
      }
      await shot('1-arrival');

      // Looking around: a drag turns the view, the picture follows the finger, and the page stays put.
      const { x: cx, y: cy } = await clearPoint(page, { x0: width * 0.45, y0: height * 0.2, x1: width * 0.8, y1: height * 0.55 });
      const lens = (hfov) => (2 * Math.tan((hfov / 2) * (Math.PI / 180))) / width / (Math.PI / 180); // degrees turned per pixel dragged
      if (phone) {
        const cdp = await context.newCDPSession(page);
        const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
        await touch('touchStart', [[cx, cy]]);
        for (let i = 1; i <= 10; i++) await touch('touchMove', [[cx - i * 12, cy + i * 4]]);
        await page.waitForTimeout(150); // held still before letting go, so the view does not coast
        await touch('touchEnd', []);
        const dragged = await view(page);
        near(dragged.yaw - start.yaw, 120 * lens(start.hfov), 120 * lens(start.hfov) * 0.25, 'a drag to the left turns the view right by what the finger moved');
        assert.ok(dragged.pitch > start.pitch, 'dragging down looks up');
        // Two fingers moving apart zoom in.
        await touch('touchStart', [[cx - 40, cy]]);
        await touch('touchStart', [[cx - 40, cy], [cx + 40, cy]]);
        for (let i = 1; i <= 6; i++) await touch('touchMove', [[cx - 40 - i * 8, cy], [cx + 40 + i * 8, cy]]);
        await touch('touchEnd', []);
        await settle(page);
        const pinched = await view(page);
        assert.ok(pinched.hfov < dragged.hfov * 0.7, `a pinch zooms in: ${dragged.hfov} to ${pinched.hfov}`);
        await page.evaluate(() => window.__pano.zoomBy(0.01));
        await settle(page);
        const wide = await view(page);
        assert.ok(wide.hfov >= start.hfov && wide.hfov < 80 && wide.fov <= 112.01, `zooming out stops at a sensible limit: ${JSON.stringify(wide)}`);
        await zoomTo(page, start.hfov);
      } else {
        await page.mouse.move(cx, cy);
        await page.mouse.down();
        await page.mouse.move(cx - 150, cy + 40, { steps: 10 });
        await page.waitForTimeout(150);
        await page.mouse.up();
        const dragged = await view(page);
        near(dragged.yaw - start.yaw, 150 * lens(start.hfov), 150 * lens(start.hfov) * 0.1, 'a drag to the left turns the view right by what the pointer moved');
        assert.ok(dragged.pitch > start.pitch, 'dragging down looks up');
        // Let go while moving, and it coasts a little further before stopping.
        // (The events are made by hand here, a few pixels apart with no time between them: a quick flick, however slowly this machine draws.)
        const flick = await clearPoint(page, { x0: width * 0.45, y0: height * 0.2, x1: width * 0.8, y1: height * 0.55 });
        const released = await page.evaluate(({ x, y }) => {
          const canvas = document.querySelector('.walk-pano');
          const send = (type, dx) => canvas.dispatchEvent(new PointerEvent(type, { pointerId: 77, pointerType: 'mouse', button: 0, buttons: type === 'pointerup' ? 0 : 1, clientX: x + dx, clientY: y, bubbles: true }));
          send('pointerdown', 0);
          for (let i = 1; i <= 5; i++) send('pointermove', -i * 6);
          send('pointerup', -30);
          return window.__pano.view();
        }, flick);
        await settle(page);
        const coasted = await view(page);
        const further = (((coasted.yaw - released.yaw) % 360) + 360) % 360;
        assert.ok(further > 5 && further < 150, `the view coasts after a moving release, and stops: ${released.yaw} to ${coasted.yaw}`);
        // The wheel zooms, within limits; the arrow keys turn.
        const over = await clearPoint(page, { x0: width * 0.45, y0: height * 0.2, x1: width * 0.8, y1: height * 0.55 });
        await page.mouse.move(over.x, over.y);
        await page.mouse.wheel(0, -600);
        await settle(page);
        const zoomed = await view(page);
        assert.ok(zoomed.hfov < start.hfov * 0.8, `the wheel zooms in: ${zoomed.hfov}`);
        await page.mouse.wheel(0, -60000);
        await settle(page);
        assert.ok((await view(page)).hfov > start.hfov / 3.5, 'zooming in stops at a sensible limit');
        await page.mouse.wheel(0, 60000);
        await settle(page);
        const wide = await view(page);
        assert.ok(wide.hfov >= start.hfov && wide.hfov < 110, `zooming out stops at a sensible limit: ${wide.hfov}`);
        await zoomTo(page, start.hfov);
        const before = await view(page);
        await page.locator('.walk-pano').focus();
        await page.keyboard.press('ArrowRight');
        await settle(page);
        assert.ok((await view(page)).yaw > before.yaw + 5, 'the right arrow turns right');
      }
      assert.deepEqual(await page.evaluate(() => [window.scrollX, window.scrollY, document.scrollingElement.scrollHeight - window.innerHeight]), [0, 0, 0], 'the page did not scroll and has nothing to scroll');
      await page.locator('.walk-hint').waitFor({ state: 'detached' });

      // A marker that leaves the view is gone at once, and only once the whole of it is past the edge. It waits out
      // of view in the middle of the screen, where one still fading out would be seen as a flicker.
      {
        await page.evaluate((spots) => {
          const seen = (window.__seen = { parked: 0, early: 0, frames: 0, on: true });
          const canvas = document.querySelector('.walk-pano');
          const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const watch = () => {
            if (!seen.on) return;
            requestAnimationFrame(watch);
            seen.frames++;
            for (const el of document.querySelectorAll('.mark.is-off')) {
              if (Number(getComputedStyle(el).opacity) > 0) seen.parked++;
              // Where it would be if it were shown: any of that inside the picture, and it was taken away too soon.
              const h = spots.find((s) => String(s.clue) === el.dataset.clue);
              const at = window.__pano.project(h.yaw, h.pitch);
              const left = at.x - (el.classList.contains('is-found') ? 0.66 * rem : el.offsetWidth / 2);
              const top = at.y - el.offsetHeight / 2;
              if (left + el.offsetWidth > 2 && left < canvas.clientWidth - 2 && top + el.offsetHeight > 2 && top < canvas.clientHeight - 2) seen.early++;
            }
          };
          requestAnimationFrame(watch);
        }, spots);
        const from = await view(page);
        for (const by of [120, 240, 360]) {
          await page.evaluate(({ yaw, pitch }) => window.__pano.lookAt(yaw, pitch, 700), { yaw: from.yaw + by, pitch: from.pitch });
          await page.waitForTimeout(800);
          await settle(page);
        }
        const seen = await page.evaluate(() => ((window.__seen.on = false), window.__seen));
        assert.ok(seen.frames > 30, 'the view was watched all the way round');
        assert.equal(seen.parked, 0, 'a marker out of view is never to be seen where it waits');
        assert.equal(seen.early, 0, 'a marker is not taken away while part of it is still in the picture');
      }

      // A drag that happens to begin on a marker still looks around, and does not press it.
      {
        const mark = page.locator('.mark:not(.is-off)').first();
        if (await mark.count()) {
          const box = await mark.boundingBox();
          const at = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
          const clear = await page.evaluate(({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest('.mark')), at);
          if (clear) {
            const from = await view(page);
            await page.mouse.move(at.x, at.y);
            await page.mouse.down();
            await page.mouse.move(at.x - 60, at.y, { steps: 6 });
            await page.waitForTimeout(150);
            await page.mouse.up();
            await settle(page);
            assert.ok((await view(page)).yaw > from.yaw + 2, 'a drag that begins on a marker turns the view');
            assert.equal(await page.getByRole('dialog').count(), 0, 'and does not open its card');
            await count(0);
          }
        }
      }

      // First find, the way a player stuck for ideas would: ask where to look, then tap what glints.
      const first = await findNext();
      const firstSpot = spots.find((s) => s.clue === first);
      await count(1);
      assert.deepEqual((await store(page)).found, [first], 'the find is in the case state');
      assert.ok(await page.evaluate(() => globalThis.__sounds.includes('pin')), 'a find makes a sound');
      await card(first).getByText(firstSpot.line).waitFor();
      await card(first).getByText(`Exhibit ${first + 1}`, { exact: true }).waitFor();
      await card(first).getByRole('heading', { name: firstSpot.label }).waitFor();
      // Found, its marker is a numbered tag with its name for screen readers.
      const tag = page.getByRole('button', { name: `Exhibit ${first + 1}: ${firstSpot.label}` });
      assert.equal((await tag.innerText()).trim(), `Exhibit ${first + 1}`, 'a found marker is an exhibit tag');
      // The card leaves the room in view, and the thing itself is not hidden behind it.
      await settle(page);
      const cardBox = await card(first).boundingBox();
      if (phone) assert.ok(cardBox.y > height * 0.3 && cardBox.y + cardBox.height >= height - 1, `on a phone the card is a sheet at the bottom: ${JSON.stringify(cardBox)}`);
      else assert.ok(cardBox.width < width * 0.4 && cardBox.height < height, `on a desktop the card leaves most of the room in view: ${JSON.stringify(cardBox)}`);
      const seen = await placed(page, first);
      near(seen.x, seen.at.x, 0.6, 'the tag hangs from where the thing is (x)');
      near(seen.y, seen.at.y, 0.6, 'the tag hangs from where the thing is (y)');
      const hidden = seen.x >= cardBox.x && seen.x <= cardBox.x + cardBox.width && seen.y >= cardBox.y && seen.y <= cardBox.y + cardBox.height;
      assert.ok(!seen.off && !hidden, `the exhibit is in view beside its card: ${JSON.stringify(seen)}`);
      await shot('2-card');

      // The card is put down with Escape, with Close, or by tapping the room.
      await page.keyboard.press('Escape');
      await card(first).waitFor({ state: 'detached' });
      // In voice mode Conan says aloud only its name and a word or two (the mock speaks what it is told to say).
      // What he makes of it is on the card, to be read: he goes through an exhibit aloud only when asked about it aloud.
      // (His caption keeps the last few things he said, so the remark is the end of it.)
      const spoken = () => page.locator('.walk-line').innerText().then((t) => t.trim());
      const remarkOn = (spot) => new RegExp(`(?:^|[.!?] )(${named(spot.label).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\? ([^?]{3,40}[.!]))$`, 'i');
      /** Waits until he has finished his remark on an exhibit (the mock says it a word at a time). */
      const saidOf = (spot) => page.waitForFunction((source) => new RegExp(source, 'i').test(document.querySelector('.walk-line').textContent.trim()), remarkOn(spot).source, { timeout: 8000 });
      await saidOf(firstSpot);
      const firstRemark = remarkOn(firstSpot).exec(await spoken());
      assert.ok(firstRemark, `tapped, he names the thing and says a few words: ${await spoken()}`);
      assert.equal(firstRemark[2], "That's interesting.", 'the first remark of a walk');
      assert.ok(!(await spoken()).includes(firstSpot.line.split(' ').slice(-3).join(' ')), 'and does not read out what is on the card');
      const heardSoFar = await spoken();
      await tap(tag);
      await tap(card(first).getByRole('button', { name: 'Close' }));
      await card(first).waitFor({ state: 'detached' });
      await tap(tag);
      await card(first).waitFor();
      await count(1); // looking again does not count twice
      assert.equal(await spoken(), heardSoFar, 'tapped again straight away, he does not say it again');
      const reopened = await card(first).boundingBox();
      const empty = await clearPoint(page, phone ? { x0: 60, y0: 90, x1: width - 60, y1: reopened.y - 40 } : { x0: 80, y0: 110, x1: reopened.x - 80, y1: height * 0.6 });
      if (phone) await page.touchscreen.tap(empty.x, empty.y);
      else await page.mouse.click(empty.x, empty.y);
      await card(first).waitFor({ state: 'detached' });

      // Asking aloud, in your own words (the mock's text box stands in for the microphone): the thing asked about is found,
      // the camera turns to it and its card opens.
      const aloud = questionFor([first], (name) => `What do you make of the ${name}?`);
      await page.getByLabel('Say (mock mode)').fill(aloud.text);
      await page.keyboard.press('Enter');
      await card(aloud.hit.clue).waitFor();
      await count(2);
      await settle(page);
      assert.equal((await placed(page, aloud.hit.clue)).off, false, 'the camera turned to what was asked about');
      let state = await store(page);
      assert.deepEqual(state.found, [first, aloud.hit.clue].sort((a, b) => a - b), 'found exhibits are kept in order');
      assert.ok(state.sceneLog.some((l) => l.role === 'user' && l.text === aloud.text), 'the question is on the record');
      await shot('3-asked');
      await page.keyboard.press('Escape');
      // Tapping another exhibit gets its name and a different few words: he does not say the same thing twice running.
      await tap(page.getByRole('button', { name: `Exhibit ${aloud.hit.clue + 1}: ${aloud.hit.label}` }));
      await card(aloud.hit.clue).waitFor();
      await saidOf(aloud.hit);
      const secondRemark = remarkOn(aloud.hit).exec(await spoken());
      assert.ok(secondRemark, `the second exhibit tapped: ${await spoken()}`);
      assert.notEqual(secondRemark[2], firstRemark[2], 'a different remark from the last');
      assert.ok(!(await spoken()).includes(aloud.hit.line.split(' ').slice(-3).join(' ')), 'and again not what is on the card');
      await count(2);
      await page.keyboard.press('Escape');

      // Quiet mode: the same, typed. A question about nothing in particular gets an answer and finds nothing.
      await tap(page.getByRole('button', { name: 'Type instead' }));
      await page.getByLabel('Ask Conan').fill('Any tea?');
      await page.keyboard.press('Enter');
      await page.waitForFunction((id) => JSON.parse(localStorage.getItem('five-liars')).state.cases[id].sceneLog.at(-1).role === 'assistant', CASE);
      assert.equal((await page.locator('.walk-line').innerText()).trim(), 'Nothing there that helps us, boss.', 'his answer is his caption');
      await count(2);
      state = await store(page);
      assert.deepEqual(state.sceneLog.slice(-2).map((l) => [l.role, l.text]), [['user', 'Any tea?'], ['assistant', 'Nothing there that helps us, boss.']], 'the question and the answer are on the record');
      const typed = questionFor(state.found, (name) => `Tell me about the ${name}`);
      await page.getByLabel('Ask Conan').fill(typed.text);
      await page.keyboard.press('Enter');
      await card(typed.hit.clue).waitFor();
      await count(3);
      await card(typed.hit.clue).getByText(typed.hit.line).waitFor(); // in quiet mode the card is how he says it
      await shot('4-typed');
      await page.keyboard.press('Escape');

      // Leaving early is allowed, with no questions asked, and the scene is as it was left on coming back.
      await tap(page.getByRole('button', { name: 'Open the case file' }));
      await page.waitForFunction((id) => location.hash === `#/case/${id}`, CASE);
      await tap(page.getByRole('button', { name: 'The scene', exact: true }));
      await page.locator('.walk.is-ready').waitFor();
      await count(3);
      assert.equal(await page.locator('.mark.is-found').count(), 3, 'the tags are still on what was found');

      // The rest, one by one. Nothing is ever out of reach.
      for (let n = 4; n <= total; n++) {
        await findNext();
        await count(n);
        if (n < total) await page.keyboard.press('Escape');
      }
      state = await store(page);
      assert.deepEqual(state.found, spots.map((s) => s.clue).sort((a, b) => a - b), 'everything found, each once, in order');
      await page.keyboard.press('Escape');
      // With everything found, the way on is the obvious next step and Conan says so.
      await page.locator('.walk-line').getByText(DONE).waitFor();
      const on = page.locator('.walk-on');
      await on.waitFor();
      assert.equal((await on.innerText()).trim().toLowerCase(), 'open the case file');
      assert.equal(await page.getByRole('button', { name: 'Open the case file' }).count(), 1, 'one way on, not two');
      assert.equal(await page.getByRole('button', { name: 'Something to examine', exact: true }).count(), 0, 'nothing left to examine');
      await shot('5-all-found');
      await tap(on);
      await page.waitForFunction((id) => location.hash === `#/case/${id}`, CASE);
      assert.deepEqual(errors, [], `no errors on the page (${device.name})`);
      await context.close();
    }

    // ---------- A sharp screen is drawn sharp, but no sharper than twice ----------
    step('A sharp screen is drawn sharp, but no sharper than twice');
    {
      const { context, page } = await arrive({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });
      assert.deepEqual(await page.locator('.walk-pano').evaluate((el) => [el.width, el.height]), [780, 1688], 'the canvas is drawn at twice its size on a 3x screen');
      // Turned on its side, the view is redrawn to fit.
      await page.setViewportSize({ width: 844, height: 390 });
      await page.waitForFunction(() => document.querySelector('.walk-pano').width === 1688);
      const side = await view(page);
      assert.ok(side.hfov >= 90 && side.hfov <= 100, `on its side the phone sees wide: ${side.hfov}`);
      const m = await page.evaluate(() => {
        const v = window.__pano.view();
        return window.__pano.project(v.yaw, v.pitch);
      });
      near(m.x, 422, 0.01, 'the middle is still the middle after turning the phone');
      if (shots) await page.waitForTimeout(500), await page.screenshot({ path: path.join(shots, 'phone-landscape-arrival.png') });
      await page.getByRole('button', { name: 'Where should I look?' }).tap();
      await page.locator('.mark.is-called:not(.is-off)').waitFor();
      await settle(page);
      await page.locator('.mark.is-called').tap();
      await page.getByRole('dialog').waitFor();
      if (shots) await page.waitForTimeout(900), await page.screenshot({ path: path.join(shots, 'phone-landscape-card.png') });
      await context.close();
    }

    // ---------- Tilt to look: turning the phone turns the view the same way ----------
    step('Tilt to look');
    // (Readings are made up here; a real phone's sensors and the iPhone permission prompt cannot be tested this way.)
    {
      const { context, page, errors } = await arrive({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
      const key = page.getByRole('button', { name: 'Tilt to look', exact: true });
      await key.waitFor();
      // With permission for the motion sensors refused (an iPhone asks; so does this browser), or with no readings
      // coming, the key says so quietly and stays off...
      await key.tap();
      await page.getByText('This device cannot tilt to look. Drag instead.').waitFor();
      await key.waitFor();
      // ...and with permission given, the tap turns tilting on.
      await context.grantPermissions(['accelerometer', 'gyroscope', 'magnetometer']);
      const before = await view(page);
      // Held upright facing north; then turned 20 degrees to the left (alpha grows anticlockwise); then tipped back 15 degrees.
      const reading = (alpha, beta, gamma) => page.evaluate((r) => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', r)), { alpha, beta, gamma });
      const feed = setInterval(() => void reading(0, 90, 0).catch(() => undefined), 50); // the first reading, whenever the key is ready for it
      await key.tap();
      await page.getByRole('button', { name: 'Stop tilting to look' }).waitFor();
      clearInterval(feed);
      for (let i = 0; i < 12; i++) await reading(0, 90, 0);
      await settle(page);
      const held = await view(page);
      near(held.yaw, before.yaw, 0.01, 'turning tilt on does not move the view');
      for (let i = 0; i < 16; i++) await reading(20, 90, 0);
      await settle(page);
      const left = await view(page);
      near(left.yaw, before.yaw - 20, 0.5, 'turning the phone left looks left');
      near(left.pitch, before.pitch, 0.5, 'and not up or down');
      for (let i = 0; i < 16; i++) await reading(20, 75, 0);
      await settle(page);
      const down = await view(page);
      near(down.pitch, before.pitch - 15, 0.5, 'tipping the top of the phone back looks down');
      near(down.yaw, left.yaw, 0.5, 'and not round');
      // A drag still works while tilting, and the key turns it off again.
      await page.getByRole('button', { name: 'Stop tilting to look' }).tap();
      await key.waitFor();
      for (let i = 0; i < 6; i++) await reading(90, 90, 0);
      await settle(page);
      near((await view(page)).yaw, down.yaw, 0.01, 'with tilt off, the phone no longer moves the view');
      assert.deepEqual(errors, [], 'no errors on the page (tilt)');
      await context.close();
    }
    // On a desktop there is nothing to tilt, and no key for it.
    {
      const { context, page } = await arrive({ viewport: { width: 1440, height: 900 } });
      assert.equal(await page.getByRole('button', { name: 'Tilt to look' }).count(), 0, 'no tilt key without a touch screen');
      await context.close();
    }

    // ---------- Stuck: after twenty seconds without a find the "Where?" key lights up, and nothing moves by itself ----------
    step('Stuck');
    {
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }));
      const page = await context.newPage();
      await page.clock.install();
      await page.goto(address());
      await page.locator('.walk.is-ready').waitFor();
      const before = await page.evaluate(() => JSON.stringify(window.__pano.view()));
      assert.equal(await page.locator('.walk-where.is-nudging').count(), 0, 'the key is not lit on arrival');
      await page.clock.fastForward(21_000);
      await page.locator('.walk-where.is-nudging').waitFor();
      assert.equal(await page.evaluate(() => JSON.stringify(window.__pano.view())), before, 'the camera is left where the player put it');
      assert.equal(await page.getByRole('dialog').count(), 0, 'and nothing opens by itself');
      await context.close();
    }

    // ---------- Reduced motion: the camera moves at once and nothing pulses ----------
    step('Reduced motion');
    {
      const { context, page } = await arrive({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true, isMobile: true });
      assert.equal(await page.locator('.mark-glint').first().evaluate((el) => getComputedStyle(el, '::before').animationName), 'none', 'the glint does not pulse');
      const far = spots.reduce((a, b) => (Math.abs(b.yaw - scene.start.yaw) > Math.abs(a.yaw - scene.start.yaw) ? b : a));
      const after = await page.evaluate((h) => {
        window.__pano.lookAt(h.yaw, h.pitch);
        const p = window.__pano.project(h.yaw, h.pitch);
        return { p, w: innerWidth, h: innerHeight };
      }, far);
      near(after.p.x, after.w / 2, 0.01, 'the camera is there at once (x)');
      near(after.p.y, after.h / 2, 0.01, 'the camera is there at once (y)');
      await context.close();
    }

    // ---------- No WebGL: the picture is shown flat, and the walk still works ----------
    step('No WebGL');
    {
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }));
      await context.addInitScript(() => {
        const real = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
          return /webgl/.test(type) ? null : real.call(this, type, ...rest);
        };
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(address());
      await page.locator('.walk.is-ready').waitFor();
      assert.equal(await page.evaluate(() => window.__pano.mode), 'flat', 'without WebGL the picture is shown flat');
      assert.ok(/scene-panorama|url\(/.test(await page.locator('.walk-pano').evaluate((el) => getComputedStyle(el).backgroundImage)), 'the picture is there');
      for (const s of spots) {
        const m = await placed(page, s.clue);
        if (!m.off) near(m.x, m.at.x, 0.6, `flat: marker ${s.clue} is at its place`);
      }
      const startYaw = (await view(page)).yaw;
      const from = await clearPoint(page, { x0: 180, y0: 160, x1: 330, y1: 460 });
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await page.mouse.move(from.x - 120, from.y, { steps: 6 });
      await page.waitForTimeout(150);
      await page.mouse.up();
      assert.ok((await view(page)).yaw > startYaw + 5, 'flat: a drag still looks around');
      await page.getByRole('button', { name: 'Where should I look?' }).tap();
      await page.locator('.mark.is-called:not(.is-off)').waitFor();
      await settle(page);
      await page.locator('.mark.is-called').tap();
      await page.getByRole('dialog').waitFor();
      await page.getByText(`1 of ${total} exhibits found`).waitFor();
      if (shots) await page.waitForTimeout(600), await page.screenshot({ path: path.join(shots, 'phone-flat-fallback.png') });
      assert.deepEqual(errors, [], 'no errors on the page (flat)');
      await context.close();
    }

    // WebGL that starts but cannot compile its shader (an old or broken driver) falls back the same way, and the picture is seen.
    {
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }));
      await context.addInitScript(() => {
        for (const C of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) if (C) C.prototype.getShaderParameter = () => false;
      });
      const page = await context.newPage();
      await page.goto(address());
      await page.locator('.walk.is-ready').waitFor();
      assert.equal(await page.evaluate(() => window.__pano.mode), 'flat', 'a shader that will not compile means the flat picture');
      await page.addStyleTag({ content: '.walk-marks, .walk-hint { visibility: hidden !important }' }); // only the picture itself counts
      await page.waitForTimeout(1200); // the picture fades in
      // Somewhere in the upper half of the screen is not black: the picture is really showing, not hidden behind a dead canvas.
      const shot = await page.screenshot({ clip: { x: 0, y: 120, width: 390, height: 300 } });
      const lit = await page.evaluate(async (data) => {
        const img = new Image();
        img.src = `data:image/png;base64,${data}`;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const px = ctx.getImageData(0, 0, c.width, c.height).data;
        let most = 0;
        for (let i = 0; i < px.length; i += 4) most = Math.max(most, px[i] + px[i + 1] + px[i + 2]);
        return most;
      }, shot.toString('base64'));
      assert.ok(lit > 90, `the flat picture can be seen: brightest pixel ${lit}`);
      await context.close();
    }

    // ---------- No microphone and no voice line: the walk carries on in writing, without an error screen ----------
    step('No microphone and no voice line');
    // Not mock mode: the game's server is answered by the test, and the browser has no microphone to give.
    {
      const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }));
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      const json = (body) => ({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(body) });
      const target = spots[Math.min(2, total - 1)];
      await page.route(/\/api\//, (route) => {
        const req = route.request();
        if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' } });
        if (req.url().endsWith('/api/health')) return route.fulfill(json({ ok: true, keyConfigured: true, locked: false }));
        if (req.url().endsWith('/api/scene')) return route.fulfill(json({ reply: target.line, clue: target.clue }));
        return route.fulfill({ status: 500, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"error":"not in this test"}' });
      });
      await page.goto(`${base}#/case/${CASE}/scene`);
      await page.locator('.walk.is-ready').waitFor();
      await page.getByLabel('Ask Conan').waitFor(); // the question box appears by itself
      await page.getByText(/You can type to Conan instead/).waitFor();
      assert.equal(await page.getByRole('alert').count(), 0, 'no error screen');
      await page.getByText(scene.greeting).waitFor(); // his greeting is there to read
      // Tapping still works, and so does asking.
      await page.getByRole('button', { name: 'Where should I look?' }).tap();
      await page.getByText('Try over here, boss.').waitFor(); // said in writing, there being no voice
      await page.locator('.mark.is-called').tap();
      await page.getByRole('dialog').waitFor();
      await page.keyboard.press('Escape');
      await page.getByLabel('Ask Conan').fill('What is that on the floor?');
      await page.keyboard.press('Enter');
      await page.getByRole('dialog', { name: `Exhibit ${target.clue + 1}: ${target.label}` }).waitFor();
      if (shots) await page.waitForTimeout(600), await page.screenshot({ path: path.join(shots, 'phone-no-voice.png') });
      assert.deepEqual(errors, [], 'no errors on the page (no voice)');
      await context.close();
    }

    // ---------- A case with no scene goes straight to its file ----------
    step('A case with no scene goes straight to its file');
    {
      const other = require('../src/generated/cases.json').find((c) => !c.scene);
      if (other) {
        const context = await toured(await browser.newContext({ viewport: { width: 390, height: 844 } }));
        const page = await context.newPage();
        await page.goto(`${base}?mock#/case/${other.id}/scene`);
        await page.waitForFunction((id) => location.hash === `#/case/${id}`, other.id);
        assert.equal(await page.locator('.walk').count(), 0, 'no scene is shown for a case without one');
        await context.close();
      }
    }

    console.log('Scene walk passed.');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
