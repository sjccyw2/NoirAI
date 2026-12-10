// Gives a portrait more room above the head for the interrogation room, where it is shown whole.
// Many portraits were drawn with the head or hat touching the top edge, which looks cut off once the
// whole picture is on screen. This paints a band of the same background above it with the image edit
// endpoint. The person is kept as drawn: the model is told to change nothing already in the picture.
//
// The result is written to public/room/ under the original's own path (public/cases is rebuilt from the source
// art on every build, so it cannot live beside the original) and listed in src/headroom.json with the band's
// height as a fraction of the original's; the room uses it there and every other screen keeps the original.
//   npx tsx scripts/headroom.ts art/partner/case_012.webp cases/case_011/s_001.webp …
//   HEADROOM_LIFT=0.18   band height, as a fraction of the original's height (default 0.16)
//   HEADROOM_TRIM=0.03   first cut this fraction off every side, for art drawn with a paper border round it
//   HEADROOM_OUT=/tmp/x  write drafts there, and leave src/headroom.json alone
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { allow, charge } from './ledger';

const here = dirname(fileURLToPath(import.meta.url));
const pub = resolve(here, '../public');
const manifestFile = resolve(here, '../src/headroom.json');
const model = process.env.IMAGE_MODEL ?? (JSON.parse(readFileSync(resolve(here, '../art/prompts.json'), 'utf8')).model as string);
const lift = Number(process.env.HEADROOM_LIFT ?? 0.16);
const trim = Number(process.env.HEADROOM_TRIM ?? 0);
const draftDir = process.env.HEADROOM_OUT ? resolve(process.env.HEADROOM_OUT) : undefined;

const PROMPT =
  'Extend this picture upwards. The transparent area at the top and sides is new canvas: fill it by continuing the ' +
  'background exactly as it is, in the same style, medium, lighting, colours and grain, and complete the top of the ' +
  "person's head, hair or hat where the old top edge cut it, so the picture now has natural space above the head. " +
  'Do not change the person, their face, clothes, pose or anything already in the picture. The picture fills the whole ' +
  'canvas edge to edge: no vignette, no oval or rounded frame, no dark or black corners, no border. No text, lettering or logos.';

const SIZES = [
  { w: 1536, h: 1024 },
  { w: 1024, h: 1024 },
  { w: 1024, h: 1536 },
];

async function extend(path: string): Promise<number> {
  const file = join(pub, path);
  const meta = await sharp(file).metadata();
  const cutX = Math.round((meta.width ?? 0) * trim);
  const cutY = Math.round((meta.height ?? 0) * trim);
  const W = (meta.width ?? 0) - 2 * cutX;
  const H = (meta.height ?? 0) - 2 * cutY;
  const src = await sharp(file).extract({ left: cutX, top: cutY, width: W, height: H }).png().toBuffer();
  const band = Math.round(H * lift);
  const EH = H + band; // the extended picture: the original with the band on top
  // The canvas the model gets: the widest of its sizes that is still at least as wide as the extended picture's
  // shape, fitted by height. HEADROOM_SIZE=1024x1536 forces a taller canvas, fitted by width, so the only new area is
  // above the head: a square canvas with new strips at the sides as well is sometimes painted as an oval frame.
  const target = W / EH;
  const forced = process.env.HEADROOM_SIZE?.split('x').map(Number);
  const size = forced
    ? { w: forced[0], h: forced[1] }
    : (SIZES.filter((c) => c.w / c.h >= target).sort((a, b) => a.w / a.h - b.w / b.h)[0] ?? SIZES[0]);
  const byWidth = size.w / size.h < target;
  const s = byWidth ? size.w / W : size.h / EH;
  const pw = Math.round(W * s);
  const ph = Math.round(H * s);
  const left = Math.round((size.w - pw) / 2);
  const top = size.h - ph;
  const crop = { left, top: top - Math.round(band * s), width: pw, height: Math.round(EH * s) };

  const placed = await sharp(src).resize(pw, ph).ensureAlpha().png().toBuffer();
  // The new canvas is not left empty: a blurred copy of the picture stretched over it tells the model to carry the
  // background on. Left transparent, it often painted a black vignette or an oval frame there instead.
  const blur = await sharp(src).resize(size.w, size.h, { fit: 'cover' }).blur(40).ensureAlpha().png().toBuffer();
  const canvas = await sharp(blur)
    .composite([{ input: placed, left, top }])
    .png()
    .toBuffer();
  // Opaque where the original is kept, transparent where the model paints.
  const keep = await sharp({ create: { width: pw, height: ph, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } }).png().toBuffer();
  const mask = await sharp({ create: { width: size.w, height: size.h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: keep, left, top }])
    .png()
    .toBuffer();

  const form = new FormData();
  form.set('model', model);
  form.append('image[]', new Blob([new Uint8Array(canvas)], { type: 'image/png' }), 'canvas.png');
  form.append('mask', new Blob([new Uint8Array(mask)], { type: 'image/png' }), 'mask.png');
  form.set('prompt', PROMPT);
  form.set('size', `${size.w}x${size.h}`);
  form.set('quality', process.env.IMAGE_QUALITY ?? 'high');
  form.set('output_format', 'png');
  const caseId = /case_\d+/.exec(path)?.[0] ?? 'headroom';
  allow(caseId);
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}` },
    body: form,
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data?.data?.[0]?.b64_json) throw new Error(`${path}: ${data?.error?.message ?? res.status}`);
  charge(caseId, 'headroom', `${size.w}x${size.h}`, process.env.IMAGE_QUALITY ?? 'high', data.usage, 1);

  if (process.env.HEADROOM_RAW) {
    mkdirSync(resolve(process.env.HEADROOM_RAW), { recursive: true });
    writeFileSync(join(resolve(process.env.HEADROOM_RAW), `${path.replace(/[/.]/g, '_')}.png`), Buffer.from(data.data[0].b64_json, 'base64'));
    writeFileSync(join(resolve(process.env.HEADROOM_RAW), `${path.replace(/[/.]/g, '_')}.json`), JSON.stringify({ path, trim, cutX, cutY, W, H, band, size, pw, ph, left, top }));
  }
  // Cut the extended picture out of what came back and bring it to the original's resolution. The model redraws
  // the whole canvas, the kept part very close to the original but not pixel for pixel: laying the original back
  // over it left a visible step where the two met, so its picture is used whole.
  const outPath = join(draftDir ?? join(pub, 'room'), path);
  mkdirSync(dirname(outPath), { recursive: true });
  await sharp(Buffer.from(data.data[0].b64_json, 'base64'))
    .extract(crop)
    .resize(W, EH)
    .webp({ quality: 82 })
    .toFile(outPath);
  console.log(`wrote ${outPath}`);
  return band / H;
}

const paths = process.argv.slice(2);
const manifest: Record<string, number> = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : {};
const queue = [...paths];
let failed = false;
// A few at a time: each image takes a while and the API limits parallel requests.
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let p = queue.shift(); p; p = queue.shift()) {
      const path = p;
      await extend(path)
        .then((l) => (manifest[path] = Math.round(l * 10000) / 10000))
        .catch((e) => ((failed = true), console.error(String(e))));
    }
  }),
);
if (!draftDir) writeFileSync(manifestFile, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`);
process.exit(failed ? 1 : 0);
