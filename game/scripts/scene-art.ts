// Generates a case's scene-walk art from the prompts in art/<case>.scene.json: the 360° panorama
// of the crime scene and one close-up photograph per exhibit. The results are committed under the
// case's art folder (Case1/scene/*.png); gen.ts converts them for the web. Read the note in the
// JSON before running: image generation is not repeatable, and parts of the committed art were
// chosen and measured by hand.
//   OPENAI_API_KEY=sk-... npx tsx scripts/scene-art.ts panorama      a new panorama: generated, seam healed, resized
//   OPENAI_API_KEY=sk-... npx tsx scripts/scene-art.ts guard         repaints the guard in the doorway from the comic's guard
//   npx tsx scripts/scene-art.ts retouch                             the small clone-stamp repairs listed in the JSON
//   OPENAI_API_KEY=sk-... npx tsx scripts/scene-art.ts clues [1 …]   the close-ups, each drawn from a detail of the panorama
//   OPENAI_API_KEY=sk-... npx tsx scripts/scene-art.ts repaint [n …]  the repairs listed under `repaints`: one flat view of the room redrawn and laid back in
//   npx tsx scripts/scene-art.ts photograph [yaw pitch fov flat]           the scene photograph for the case file, cut from the panorama (default: the opening view)
//   npx tsx scripts/scene-art.ts check [dir]                         the panorama with the case's hotspots marked, to look at
//   npx tsx scripts/scene-art.ts grid [dir]                          the panorama with yaw and pitch lines, and phone views all round, for measuring hotspots
//   npx tsx scripts/scene-art.ts look <yaw> <pitch> [fov] [file]     one phone-sized view of the panorama (default fov 60)
// CASE=case_001 picks the case. SCENE_OUT=dir writes there instead of over the committed art.
// SCENE=2 picks the second place of a case that has more than one: its prompts are in art/<case>.scene2.json.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CASES } from '../../worker/src/cases';
import { scenesOf } from '../../worker/src/prompts';
import { allow, charge } from './ledger';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../..');
const caseId = process.env.CASE ?? 'case_001';
/** Which place of the case, counted from 1. Most cases have one. */
const sceneNumber = Math.max(1, Number(process.env.SCENE ?? '1') || 1);

interface View { yaw: number; pitch: number; fov: number }
const spec = JSON.parse(readFileSync(resolve(here, `../art/${caseId}.scene${sceneNumber > 1 ? sceneNumber : ''}.json`), 'utf8')) as {
  model: string;
  folder: string;
  reference: string;
  panorama: {
    file: string; size: string; quality: string; width: number; prompt: string;
    projection: { hspan: number; vspan: number };
    seam: { band: number; dead: number; sample: number; smooth: number };
  };
  guard?: { reference: string; box: [number, number, number, number]; size: string; quality: string; mask: [number, number][]; feather: number; prompt: string };
  retouch?: { what: string; box: [number, number, number, number]; from: [number, number]; feather: number }[];
  /**
   * Repairs to parts of the panorama: each looks at the room in one direction, has that flat view
   * redrawn with the fault put right, and lays the redrawn part back into the panorama through a
   * feathered mask. Nothing else in the room moves, so the hotspots stay where they were measured.
   */
  repaints?: { what: string; view: View; size: string; quality?: string; mask?: [number, number][]; feather?: number; references?: string[]; prompt: string }[];
  /** The view the scene photograph is cut from; without it, the case's opening view. */
  /**
   * A case redrawn in another look: its room and close-ups are drawn again from themselves as they stood at
   * commit `from`, so that nothing moves and every hotspot stays on its thing. `panorama` and `closeup` are
   * the words sent with the old picture.
   */
  restyle?: { from: string; panorama: string; closeup: string };
  photograph?: View & { /** 0 to 1 (1 when left out): how far the cut leans from a true perspective view (0), which bends the straight edges of these drawn rooms, towards a plain flat cut of the panorama (1), which keeps them straight. */ flat?: number };
  closeups: { size: string; quality: string; common: string; clues: { file: string; view: View; references?: string[]; prompt: string; restyle?: string }[] };
};

const out = process.env.SCENE_OUT ? resolve(process.env.SCENE_OUT) : join(repo, spec.folder);
mkdirSync(out, { recursive: true });
/** The panorama to work from: one just written to SCENE_OUT if there is one, otherwise the committed one. */
const panoramaPath = () => (existsSync(join(out, spec.panorama.file)) ? join(out, spec.panorama.file) : join(repo, spec.folder, spec.panorama.file));

interface Raw { data: Buffer; width: number; height: number }
async function raw(input: string | Buffer): Promise<Raw> {
  const { data, info } = await sharp(input).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}
const png = (r: Raw) => sharp(r.data, { raw: { width: r.width, height: r.height, channels: 3 } }).png({ compressionLevel: 9 });

/** One image from the edit endpoint: the prompt, drawn from one or more reference images. */
async function edit(prompt: string, references: Buffer[], size: string, quality: string): Promise<Buffer> {
  allow(caseId);
  const form = new FormData();
  form.set('model', process.env.IMAGE_MODEL ?? spec.model);
  for (const [i, ref] of references.entries()) form.append('image[]', new Blob([new Uint8Array(ref)], { type: 'image/png' }), `ref${i}.png`);
  form.set('prompt', prompt);
  form.set('size', size);
  form.set('quality', quality);
  form.set('output_format', 'png');
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}` },
    body: form,
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data?.data?.[0]?.b64_json) throw new Error(data?.error?.message ?? String(res.status));
  charge(caseId, size === spec.panorama.size ? 'panorama' : 'scene picture', size, quality, data.usage, references.length);
  return Buffer.from(data.data[0].b64_json, 'base64');
}

/**
 * Makes the left and right edges of a 360° panorama meet. The model draws edges that already line
 * up; what is left is a small step in brightness across the wrap and a dark column or two at the
 * very edge. The step is spread over a band either side of the join and the dead columns are
 * replaced by interpolation. Nothing is repainted.
 */
function healSeam(img: Raw): Raw {
  const { band, dead, sample, smooth } = spec.panorama.seam;
  const { width: W, height: H } = img;
  const px = Float32Array.from(img.data);
  // Columns are addressed relative to the join: -1 is the last column of the image, 0 the first.
  const at = (rel: number, y: number) => (y * W + ((rel % W) + W) % W) * 3;
  const step = new Float32Array(H * 3);
  for (let y = 0; y < H; y++) {
    for (let c = 0; c < 3; c++) {
      let left = 0;
      let right = 0;
      for (let i = 0; i < sample; i++) {
        left += px[at(-dead - 1 - i, y) + c];
        right += px[at(dead + i, y) + c];
      }
      step[y * 3 + c] = (right - left) / sample / 2;
    }
  }
  // Smooth the step down the image so that single rows of grain do not turn into streaks.
  const smoothed = new Float32Array(H * 3);
  const half = Math.floor(smooth / 2);
  for (let y = 0; y < H; y++) {
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let k = -half; k <= half; k++) sum += step[Math.min(H - 1, Math.max(0, y + k)) * 3 + c];
      smoothed[y * 3 + c] = sum / (2 * half + 1);
    }
  }
  for (let y = 0; y < H; y++) {
    for (let i = 0; i < band; i++) {
      const weight = (1 - i / (band - 1)) ** 2; // 1 at the join, 0 at the far end of the band
      for (let c = 0; c < 3; c++) {
        px[at(-1 - i, y) + c] += smoothed[y * 3 + c] * weight;
        px[at(i, y) + c] -= smoothed[y * 3 + c] * weight;
      }
    }
    for (let rel = -dead; rel < dead; rel++) {
      const t = (rel + dead + 1) / (2 * dead + 1);
      for (let c = 0; c < 3; c++) px[at(rel, y) + c] = px[at(-dead - 1, y) + c] * (1 - t) + px[at(dead, y) + c] * t;
    }
  }
  const data = Buffer.alloc(px.length);
  for (let i = 0; i < px.length; i++) data[i] = Math.min(255, Math.max(0, Math.round(px[i])));
  return { data, width: W, height: H };
}

/**
 * What a camera at the centre of the panorama sees: a flat perspective picture looking towards
 * yaw/pitch (degrees, as in the case file) with the given horizontal field of view.
 */
function look(pano: Raw, view: View, width: number, height: number, flat = 0): Raw {
  const { hspan, vspan } = spec.panorama.projection;
  const { data: src, width: W, height: H } = pano;
  const wraps = hspan >= 359.9;
  const data = Buffer.alloc(width * height * 3);
  const focal = width / 2 / Math.tan((view.fov * Math.PI) / 360);
  const [sp, cp] = [Math.sin((view.pitch * Math.PI) / 180), Math.cos((view.pitch * Math.PI) / 180)];
  const [sy, cy] = [Math.sin((view.yaw * Math.PI) / 180), Math.cos((view.yaw * Math.PI) / 180)];
  const sample = (u: number, v: number, c: number) => {
    const x = wraps ? ((u % W) + W) % W : Math.min(W - 1, Math.max(0, u));
    return src[(Math.min(H - 1, Math.max(0, v)) * W + x) * 3 + c];
  };
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      // A ray through this pixel, tilted by the pitch and then turned by the yaw.
      const [x, y, z] = [i - width / 2 + 0.5, -(j - height / 2 + 0.5), focal];
      const [y1, z1] = [y * cp + z * sp, -y * sp + z * cp];
      const [x2, z2] = [x * cy + z1 * sy, -x * sy + z1 * cy];
      let yaw = (Math.atan2(x2, z2) * 180) / Math.PI;
      let pitch = (Math.asin(y1 / Math.hypot(x2, y1, z2)) * 180) / Math.PI;
      if (flat) {
        // The drawn panoramas are flatter than a true sphere: where the plain perspective view bends
        // straight edges, lean towards a plain cut of the panorama (the same angle per pixel both ways).
        const turn = ((yaw - view.yaw + 540) % 360) - 180;
        yaw = view.yaw + turn * (1 - flat) + ((x * view.fov) / width) * flat;
        pitch = pitch * (1 - flat) + (view.pitch + (y * view.fov) / width) * flat;
      }
      const u = (yaw / hspan + 0.5) * W - 0.5;
      const v = (0.5 - pitch / vspan) * H - 0.5;
      if (!wraps && (u < -0.5 || u > W - 0.5)) continue;
      if (v < -0.5 || v > H - 0.5) continue;
      const [u0, v0] = [Math.floor(u), Math.floor(v)];
      const [fu, fv] = [u - u0, v - v0];
      for (let c = 0; c < 3; c++) {
        data[(j * width + i) * 3 + c] = Math.round(
          sample(u0, v0, c) * (1 - fu) * (1 - fv) + sample(u0 + 1, v0, c) * fu * (1 - fv) + sample(u0, v0 + 1, c) * (1 - fu) * fv + sample(u0 + 1, v0 + 1, c) * fu * fv,
        );
      }
    }
  }
  return { data, width, height };
}

async function panorama(): Promise<void> {
  const p = spec.panorama;
  const reference = await sharp(join(repo, spec.reference)).png().toBuffer();
  const drawn = await raw(await edit(p.prompt, [reference], p.size, p.quality));
  await png(healSeam(drawn)).resize({ width: p.width, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(join(out, p.file));
  console.log(`wrote ${join(out, p.file)}`);
  console.log('This is a different room from the committed one. Look at it (scene-art.ts check), then measure the guard box, the retouch, the clue views and the hotspots again.');
}

/** A picture of this room as it stood at the restyle's commit. */
const past = (file: string): Buffer => execFileSync('git', ['show', `${spec.restyle!.from}:${spec.folder}/${file}`], { cwd: repo, maxBuffer: 1 << 29 });

/**
 * Draws the room again in the case's new look from the room as it was, at the size it was first drawn, so
 * that everything stays where the hotspots were measured; then the seam is healed as for a new room.
 */
async function restyleRoom(): Promise<void> {
  const r = spec.restyle;
  if (!r) throw new Error(`${caseId} has no restyle`);
  const p = spec.panorama;
  const [width, height] = p.size.split('x').map(Number);
  const old = await sharp(past(p.file)).resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).png().toBuffer();
  const drawn = await raw(await sharp(await edit(r.panorama, [old], p.size, p.quality)).resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).toBuffer());
  await png(healSeam(drawn)).resize({ width: p.width, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(join(out, p.file));
  console.log(`wrote ${join(out, p.file)}: the same room in its new look. Run check and see that every hotspot still sits on its thing.`);
}

/** Draws one close-up again in the case's new look from the close-up as it was. */
async function restyleCloseup(n: number): Promise<void> {
  const r = spec.restyle;
  if (!r) throw new Error(`${caseId} has no restyle`);
  const clue = spec.closeups.clues[n - 1];
  if (!clue) throw new Error(`no clue ${n}`);
  // A clue's own `restyle` words name what must survive the redraw, such as lettering the case depends on.
  const image = await edit(`${r.closeup} ${clue.restyle ?? ''}`.trim(), [await sharp(past(clue.file)).png().toBuffer()], spec.closeups.size, spec.closeups.quality);
  await sharp(image).removeAlpha().png().toFile(join(out, clue.file));
  console.log(`wrote ${join(out, clue.file)}`);
}

/** Repaints the door opening so the guard standing in it is the comic's guard, and pastes only the opening back. */
async function guard(): Promise<void> {
  const g = spec.guard;
  if (!g) throw new Error(`${caseId} has no guard step`);
  const [x0, y0, x1, y1] = g.box;
  const [w, h] = [x1 - x0, y1 - y0];
  const [editWidth, editHeight] = g.size.split('x').map(Number);
  const pano = await raw(panoramaPath());
  const crop = await sharp(pano.data, { raw: { width: pano.width, height: pano.height, channels: 3 } })
    .extract({ left: x0, top: y0, width: w, height: h })
    .resize(editWidth, editHeight, { kernel: 'lanczos3' })
    .png()
    .toBuffer();
  const reference = await sharp(join(repo, g.reference)).png().toBuffer();
  const painted = await raw(await sharp(await edit(g.prompt, [crop, reference], g.size, g.quality)).resize(w, h, { kernel: 'lanczos3', fit: 'fill' }).toBuffer());
  // The mask is the door opening, drawn at the size the edit was made and feathered.
  const polygon = `<svg xmlns="http://www.w3.org/2000/svg" width="${editWidth}" height="${editHeight}"><rect width="100%" height="100%" fill="black"/><polygon points="${g.mask.map((pt) => pt.join(',')).join(' ')}" fill="white"/></svg>`;
  const mask = await sharp(Buffer.from(polygon)).blur(g.feather).resize(w, h, { fit: 'fill' }).greyscale().raw().toBuffer();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const m = mask[y * w + x] / 255;
      for (let c = 0; c < 3; c++) {
        const at = ((y0 + y) * pano.width + x0 + x) * 3 + c;
        pano.data[at] = Math.round(painted.data[(y * w + x) * 3 + c] * m + pano.data[at] * (1 - m));
      }
    }
  }
  await png(pano).toFile(join(out, spec.panorama.file));
  console.log(`wrote ${join(out, spec.panorama.file)} with the guard repainted`);
}

/**
 * One repair from `repaints`: the flat view towards `view` is redrawn by the edit endpoint and laid back
 * into the panorama where the mask is white. The mask is a polygon in the pixels of the flat view (by
 * default the whole view, a little in from its edges). The view before and after is written beside the
 * panorama as repaint-<n>-before.png and repaint-<n>-after.png, to look at. REPAINT_DRY=1 writes only the
 * before view (with the mask outlined in repaint-<n>-mask.png) and changes nothing.
 */
async function repaint(n: number): Promise<void> {
  const r = spec.repaints?.[n - 1];
  if (!r) throw new Error(`no repaint ${n}`);
  const [width, height] = r.size.split('x').map(Number);
  const pano = await raw(panoramaPath());
  const before = look(pano, r.view, width, height);
  await png(before).toFile(join(out, `repaint-${n}-before.png`));
  const inset = Math.round(Math.min(width, height) * 0.08);
  const polygon = r.mask ?? [[inset, inset], [width - inset, inset], [width - inset, height - inset], [inset, height - inset]];
  const points = polygon.map((pt) => pt.join(',')).join(' ');
  if (process.env.REPAINT_DRY) {
    const outline = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><polygon points="${points}" fill="none" stroke="#ff2bd6" stroke-width="4"/></svg>`;
    await png(before).composite([{ input: Buffer.from(outline) }]).toFile(join(out, `repaint-${n}-mask.png`));
    console.log(`wrote ${join(out, `repaint-${n}-before.png`)} and repaint-${n}-mask.png; nothing changed`);
    return;
  }
  const references = [await png(before).toBuffer()];
  for (const extra of r.references ?? []) references.push(await sharp(join(repo, extra)).png().toBuffer());
  // REPAINT_TEST=1 lays the view back unchanged, without the edit endpoint: the panorama should come out as it went in.
  // REPAINT_RELAY=1 lays in the redrawn view already in the folder (repaint-<n>-after.png) again, free: for a
  // changed mask or feather. Put back the panorama from before that repair first.
  const kept = join(out, `repaint-${n}-after.png`);
  if (process.env.REPAINT_RELAY && !existsSync(kept)) throw new Error(`REPAINT_RELAY: no ${kept} to lay in`);
  const painted = process.env.REPAINT_TEST
    ? before
    : process.env.REPAINT_RELAY
      ? await raw(await sharp(kept).resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).toBuffer())
      : await raw(await sharp(await edit(r.prompt, references, r.size, r.quality ?? 'high')).resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).toBuffer());
  await png(painted).toFile(join(out, `repaint-${n}-after.png`));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="black"/><polygon points="${points}" fill="white"/></svg>`;
  const mask = await sharp(Buffer.from(svg)).blur(Math.max(0.3, r.feather ?? 12)).greyscale().raw().toBuffer();
  // Every pixel of the panorama that the flat view covers takes its colour from the redrawn view, as far as the mask lets it.
  const { hspan, vspan } = spec.panorama.projection;
  const focal = width / 2 / Math.tan((r.view.fov * Math.PI) / 360);
  const [sp, cp] = [Math.sin((r.view.pitch * Math.PI) / 180), Math.cos((r.view.pitch * Math.PI) / 180)];
  const [sy, cy] = [Math.sin((r.view.yaw * Math.PI) / 180), Math.cos((r.view.yaw * Math.PI) / 180)];
  const at = (img: Raw, i: number, j: number, c: number) => img.data[(Math.min(img.height - 1, Math.max(0, j)) * img.width + Math.min(img.width - 1, Math.max(0, i))) * 3 + c];
  for (let v = 0; v < pano.height; v++) {
    const pitch = ((0.5 - (v + 0.5) / pano.height) * vspan * Math.PI) / 180;
    for (let u = 0; u < pano.width; u++) {
      const yaw = (((u + 0.5) / pano.width - 0.5) * hspan * Math.PI) / 180;
      const [X, Y, Z] = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)];
      const [x, z1] = [X * cy - Z * sy, X * sy + Z * cy];
      const [y, z] = [Y * cp - z1 * sp, Y * sp + z1 * cp];
      if (z <= 0) continue;
      const i = (x / z) * focal + width / 2 - 0.5;
      const j = height / 2 - 0.5 - (y / z) * focal;
      if (i < 0 || j < 0 || i > width - 1 || j > height - 1) continue;
      const [i0, j0] = [Math.floor(i), Math.floor(j)];
      const [fi, fj] = [i - i0, j - j0];
      const m = mask[Math.round(j) * width + Math.round(i)] / 255;
      if (m <= 0) continue;
      for (let c = 0; c < 3; c++) {
        const colour = at(painted, i0, j0, c) * (1 - fi) * (1 - fj) + at(painted, i0 + 1, j0, c) * fi * (1 - fj) + at(painted, i0, j0 + 1, c) * (1 - fi) * fj + at(painted, i0 + 1, j0 + 1, c) * fi * fj;
        const k = (v * pano.width + u) * 3 + c;
        pano.data[k] = Math.round(colour * m + pano.data[k] * (1 - m));
      }
    }
  }
  await png(pano).toFile(join(out, spec.panorama.file));
  console.log(`wrote ${join(out, spec.panorama.file)} with repaint ${n}: ${r.what}`);
}

/** Clone-stamp repairs: each copies a patch of the panorama from `from` over `box`, feathered at the edges. */
async function retouch(): Promise<void> {
  const pano = await raw(panoramaPath());
  for (const patch of spec.retouch ?? []) {
    const [x0, y0, x1, y1] = patch.box;
    const [w, h] = [x1 - x0, y1 - y0];
    const source = await sharp(pano.data, { raw: { width: pano.width, height: pano.height, channels: 3 } })
      .extract({ left: patch.from[0], top: patch.from[1], width: w, height: h })
      .raw()
      .toBuffer();
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const m = Math.min(1, (Math.min(x, y, w - 1 - x, h - 1 - y) + 1) / patch.feather);
        for (let c = 0; c < 3; c++) {
          const at = ((y0 + y) * pano.width + x0 + x) * 3 + c;
          pano.data[at] = Math.round(source[(y * w + x) * 3 + c] * m + pano.data[at] * (1 - m));
        }
      }
    }
  }
  await png(pano).toFile(join(out, spec.panorama.file));
  console.log(`wrote ${join(out, spec.panorama.file)} with ${(spec.retouch ?? []).length} repair(s)`);
}

async function closeup(n: number, pano: Raw): Promise<void> {
  const clue = spec.closeups.clues[n - 1];
  if (!clue) throw new Error(`no clue ${n}`);
  const [width, height] = spec.closeups.size.split('x').map(Number);
  const references = [await png(look(pano, clue.view, width, height)).toBuffer()];
  for (const extra of clue.references ?? []) references.push(await sharp(join(repo, extra)).png().toBuffer());
  const image = await edit(`${spec.closeups.common} ${clue.prompt}`, references, spec.closeups.size, spec.closeups.quality);
  await sharp(image).removeAlpha().png().toFile(join(out, clue.file));
  console.log(`wrote ${join(out, clue.file)}`);
}

/** Marks the case's hotspots on the panorama, flat and as a phone would show each one, so they can be checked by eye. */
async function check(dir: string): Promise<void> {
  const found = CASES.find((c) => c.id === caseId);
  const scene = found ? scenesOf(found)[sceneNumber - 1] : undefined;
  if (!scene) throw new Error(`${caseId} has no scene${sceneNumber > 1 ? ` ${sceneNumber}` : ''}`);
  mkdirSync(dir, { recursive: true });
  const source = await sharp(panoramaPath()).metadata();
  const [W, H] = [source.width ?? 0, source.height ?? 0];
  const marks = scene.hotspots.map((spot, i) => {
    const x = (spot.yaw / scene.hspan + 0.5) * W;
    const y = (0.5 - spot.pitch / scene.vspan) * H;
    return `<circle cx="${x}" cy="${y}" r="${W / 180}" fill="none" stroke="cyan" stroke-width="${W / 800}"/><text x="${x + W / 150}" y="${y - W / 150}" font-family="monospace" font-size="${W / 90}" fill="cyan">${i + 1}</text>`;
  });
  const marked = await raw(
    await sharp(panoramaPath())
      .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${marks.join('')}</svg>`) }])
      .png()
      .toBuffer(),
  );
  await png(marked).resize({ width: 2048 }).jpeg({ quality: 88 }).toFile(join(dir, 'hotspots.jpg'));
  const views: [string, View][] = [
    ['start', { ...scene.start, fov: 60 }],
    ['seam', { yaw: 180, pitch: 0, fov: 60 }],
    ...scene.hotspots.map((spot, i): [string, View] => [`hotspot-${i + 1}`, { yaw: spot.yaw, pitch: Math.max(-60, spot.pitch), fov: 60 }]),
  ];
  for (const [name, view] of views) await png(look(marked, view, 780, 1688)).jpeg({ quality: 88 }).toFile(join(dir, `${name}.jpg`));
  console.log(`wrote hotspots.jpg and ${views.length} phone views to ${dir}`);
}

/** The panorama with a labelled yaw and pitch line every 30 degrees (ticks every 10), flat and as phone views all round. */
async function grid(dir: string): Promise<void> {
  mkdirSync(dir, { recursive: true });
  const { hspan, vspan } = spec.panorama.projection;
  const source = await sharp(panoramaPath()).metadata();
  const [W, H] = [source.width ?? 0, source.height ?? 0];
  const xOf = (yaw: number) => (yaw / hspan + 0.5) * W;
  const yOf = (pitch: number) => (0.5 - pitch / vspan) * H;
  const lines: string[] = [];
  for (let yaw = -180; yaw <= 180; yaw += 10) {
    const main = yaw % 30 === 0;
    lines.push(`<line x1="${xOf(yaw)}" y1="0" x2="${xOf(yaw)}" y2="${H}" stroke="${main ? 'cyan' : 'rgba(0,255,255,0.35)'}" stroke-width="${W / (main ? 1400 : 2800)}"/>`);
    if (main) for (const pitch of [60, 15, -30, -75]) lines.push(`<text x="${xOf(yaw) + W / 400}" y="${yOf(pitch)}" font-family="monospace" font-size="${W / 110}" fill="yellow" stroke="black" stroke-width="${W / 4000}" paint-order="stroke">${yaw}</text>`);
  }
  for (let pitch = -80; pitch <= 80; pitch += 10) {
    const main = pitch % 30 === 0;
    lines.push(`<line x1="0" y1="${yOf(pitch)}" x2="${W}" y2="${yOf(pitch)}" stroke="${main ? 'magenta' : 'rgba(255,0,255,0.35)'}" stroke-width="${W / (main ? 1400 : 2800)}"/>`);
    if (main) for (let yaw = -165; yaw < 180; yaw += 60) lines.push(`<text x="${xOf(yaw)}" y="${yOf(pitch) - H / 300}" font-family="monospace" font-size="${W / 110}" fill="white" stroke="black" stroke-width="${W / 4000}" paint-order="stroke">p${pitch}</text>`);
  }
  const marked = await raw(
    await sharp(panoramaPath())
      .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${lines.join('')}</svg>`) }])
      .png()
      .toBuffer(),
  );
  await png(marked).resize({ width: 2048 }).jpeg({ quality: 88 }).toFile(join(dir, 'grid.jpg'));
  // Four quarter-width strips at full detail, so small objects can be placed to a degree or two.
  for (let i = 0; i < 4; i++) {
    await png(marked).extract({ left: Math.round((i * W) / 4), top: 0, width: Math.round(W / 4), height: H }).resize({ width: 1024 }).jpeg({ quality: 88 }).toFile(join(dir, `grid-yaw${-180 + i * 90}to${-90 + i * 90}.jpg`));
  }
  const pano = await raw(panoramaPath());
  for (const yaw of [0, 60, 120, 180, -120, -60]) await png(look(pano, { yaw, pitch: -8, fov: 60 }, 780, 1688)).jpeg({ quality: 88 }).toFile(join(dir, `view-yaw${yaw}.jpg`));
  await png(look(pano, { yaw: 0, pitch: -70, fov: 60 }, 780, 1688)).jpeg({ quality: 88 }).toFile(join(dir, 'view-floor.jpg'));
  console.log(`wrote grid.jpg, four grid strips and seven phone views (view-yaw180.jpg shows the join) to ${dir}`);
}

const [step, ...rest] = process.argv.slice(2);
try {
  if (step === 'panorama') await panorama();
  else if (step === 'guard') await guard();
  else if (step === 'retouch') await retouch();
  else if (step === 'clues') {
    const all = spec.closeups.clues.map((_, i) => i + 1);
    const queue = rest.length ? rest.map(Number) : all;
    const pano = await raw(panoramaPath());
    // A few at a time: each image takes a while and the API limits parallel requests.
    let failed = false;
    await Promise.all(Array.from({ length: 4 }, async () => {
      for (let n = queue.shift(); n; n = queue.shift()) await closeup(n, pano).catch((e) => { failed = true; console.error(`clue ${n}: ${String(e)}`); });
    }));
    if (failed) process.exit(1);
  } else if (step === 'check') await check(rest[0] ? resolve(rest[0]) : join(tmpdir(), `scene-check-${caseId}${sceneNumber > 1 ? `-${sceneNumber}` : ''}`));
  else if (step === 'grid') await grid(rest[0] ? resolve(rest[0]) : join(tmpdir(), `scene-grid-${caseId}${sceneNumber > 1 ? `-${sceneNumber}` : ''}`));
  else if (step === 'look') {
    const [yaw, pitch, fov] = rest.slice(0, 3).map(Number);
    if (!Number.isFinite(yaw) || !Number.isFinite(pitch)) throw new Error('usage: look <yaw> <pitch> [fov] [file]');
    const file = resolve(rest[3] ?? join(tmpdir(), `scene-look-${caseId}.jpg`));
    await png(look(await raw(panoramaPath()), { yaw, pitch, fov: Number.isFinite(fov) ? fov : 60 }, 780, 1688)).jpeg({ quality: 88 }).toFile(file);
    console.log(`wrote ${file}`);
  } else if (step === 'restyle') {
    // restyle panorama | restyle clues [n …]: the room, or its close-ups, drawn again in the case's new look.
    if (rest[0] === 'panorama') await restyleRoom();
    else if (rest[0] === 'clues') {
      const wanted = rest.slice(1).map(Number);
      const all = spec.closeups.clues.map((_, i) => i + 1);
      // Four at a time: each is one call to the image service. One the service refuses does not stop the rest.
      const todo = wanted.length ? wanted : all;
      for (let i = 0; i < todo.length; i += 4) await Promise.all(todo.slice(i, i + 4).map((n) => restyleCloseup(n).catch((e) => console.log(`clue ${n} NOT DRAWN: ${e.message}`))));
    } else throw new Error('usage: restyle panorama | restyle clues [n …]');
  } else if (step === 'repaint') {
    // One after another: each works on the panorama the one before it left.
    for (const n of rest.length ? rest.map(Number) : (spec.repaints ?? []).map((_, i) => i + 1)) await repaint(n);
  } else if (step === 'photograph') {
    // The scene photograph shown in the case file: what the detective sees on walking in, cut from the
    // panorama itself so that it can never disagree with the room. With no numbers it is the view kept in the
    // recipe as `photograph`, or else the case's opening view.
    const scene = scenesOf(CASES.find((c) => c.id === caseId)!)[sceneNumber - 1];
    const [yaw, pitch, fov, flatter] = rest.slice(0, 4).map(Number);
    const kept = spec.photograph;
    const flat = Number.isFinite(flatter) ? flatter : kept?.flat ?? 1;
    const view = { yaw: Number.isFinite(yaw) ? yaw : kept?.yaw ?? scene.start.yaw, pitch: Number.isFinite(pitch) ? pitch : kept?.pitch ?? scene.start.pitch, fov: Number.isFinite(fov) ? fov : kept?.fov ?? 100 };
    // Cut at twice the size and brought down, so that edges are smooth; then a light sharpening.
    const big = look(await raw(panoramaPath()), view, 3600, 2400, flat);
    await png(big).resize(1800, 1200, { kernel: 'lanczos3' }).sharpen({ sigma: 0.8 }).png({ compressionLevel: 9 }).toFile(join(out, 'photograph.png'));
    console.log(`wrote ${join(out, 'photograph.png')} (yaw ${view.yaw}, pitch ${view.pitch}, fov ${view.fov}, flat ${flat})`);
  } else {
    console.error('usage: scene-art.ts panorama | guard | retouch | repaint [n …] | restyle panorama | restyle clues [n …] | clues [n …] | photograph [yaw pitch fov flat] | check [dir] | grid [dir] | look <yaw> <pitch> [fov] [file]');
    process.exit(2);
  }
} catch (e) {
  console.error(String(e));
  process.exit(1);
}
