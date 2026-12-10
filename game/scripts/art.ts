// Generates the game's texture and prop art from the prompts in art/prompts.json
// and writes web-ready files to public/art. The results are committed, so this
// only needs running when a prompt changes.
//   OPENAI_API_KEY=sk-... npx tsx scripts/art.ts [name …]
//   OPENAI_API_KEY=sk-... npx tsx scripts/art.ts partner [case_001 …]
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const spec = JSON.parse(readFileSync(resolve(here, '../art/prompts.json'), 'utf8')) as {
  model: string;
  assets: Record<string, { size: string; width: number; transparent: boolean; prompt: string }>;
};
const out = resolve(here, '../public/art');
mkdirSync(out, { recursive: true });
const wanted = process.argv.slice(2);

async function generate(name: string): Promise<void> {
  const asset = spec.assets[name];
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.IMAGE_MODEL ?? spec.model,
      prompt: asset.prompt,
      size: asset.size,
      quality: 'high',
      output_format: 'png',
      background: asset.transparent ? 'transparent' : 'opaque',
    }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data?.data?.[0]?.b64_json) throw new Error(`${name}: ${data?.error?.message ?? res.status}`);
  let image = sharp(Buffer.from(data.data[0].b64_json, 'base64'));
  // Props are trimmed to their own outline so they can be placed precisely.
  if (asset.transparent) image = image.trim();
  await image.resize({ width: asset.width, withoutEnlargement: true }).webp({ quality: asset.transparent ? 90 : 82 }).toFile(join(out, `${name}.webp`));
  console.log(`wrote public/art/${name}.webp`);
}

// The partner in a different outfit for each case: the same man, redressed
// from his base portrait with the image edit endpoint so his face stays his.
// An outfit may carry a `look`: the case's art style in a sentence or two ("A gouache
// magazine illustration of the 1950s ... not a photograph."). It then takes the place of the
// word "Photorealistic." in the common prompt, so that Conan is drawn in the style of his case.
//   npx tsx scripts/art.ts partner [case_001 …]
async function outfit(caseId: string): Promise<void> {
  const partner = (spec as any).partner as { base: string; common: string; outfits: Record<string, { prompt: string; look?: string }> };
  const look = partner.outfits[caseId].look;
  const common = look ? partner.common.replace('Photorealistic.', look) : partner.common;
  const base = await sharp(join(out, `${partner.base}.webp`)).png().toBuffer();
  const form = new FormData();
  form.set('model', process.env.IMAGE_MODEL ?? spec.model);
  form.set('image[]', new Blob([new Uint8Array(base)], { type: 'image/png' }), 'base.png');
  form.set('prompt', `${common} ${partner.outfits[caseId].prompt}`);
  form.set('size', '1536x1024');
  form.set('quality', 'high');
  form.set('output_format', 'png');
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}` },
    body: form,
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data?.data?.[0]?.b64_json) throw new Error(`partner ${caseId}: ${data?.error?.message ?? res.status}`);
  mkdirSync(join(out, 'partner'), { recursive: true });
  await sharp(Buffer.from(data.data[0].b64_json, 'base64')).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(out, 'partner', `${caseId}.webp`));
  console.log(`wrote public/art/partner/${caseId}.webp`);
}

if (wanted[0] === 'partner') {
  const all = Object.keys((spec as any).partner.outfits);
  const cases = wanted.slice(1).length ? wanted.slice(1) : all;
  // A few at a time: each image takes a while and the API limits parallel requests.
  const queue = [...cases];
  let failed = false;
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let id = queue.shift(); id; id = queue.shift()) await outfit(id).catch((e) => { failed = true; console.error(String(e)); });
  }));
  process.exit(failed ? 1 : 0);
}

const names = Object.keys(spec.assets).filter((n) => !wanted.length || wanted.includes(n));
const results = await Promise.allSettled(names.map(generate));
for (const r of results) if (r.status === 'rejected') console.error(String(r.reason));
process.exit(results.some((r) => r.status === 'rejected') ? 1 : 0);
