// Generates the game's texture and prop art from the prompts in art/prompts.json
// and writes web-ready files to public/art. The results are committed, so this
// only needs running when a prompt changes.
//   OPENAI_API_KEY=sk-... npx tsx scripts/art.ts [name …]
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

const names = Object.keys(spec.assets).filter((n) => !wanted.length || wanted.includes(n));
const results = await Promise.allSettled(names.map(generate));
for (const r of results) if (r.status === 'rejected') console.error(String(r.reason));
process.exit(results.some((r) => r.status === 'rejected') ? 1 : 0);
