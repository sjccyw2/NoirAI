// Generates the motion-comic panels for a case from art/<case>.comic.json and
// writes them as PNGs into the case's art folder (Case1/open, Case1/finale …),
// where `npm run gen` picks them up and converts them for the web. The results
// are committed, so this only needs running when a prompt changes.
//   OPENAI_API_KEY=sk-... npx tsx scripts/comic-art.ts [name …]
// Names are the keys under "panels" (01-station, x4m9t-3 …); with none, every
// panel is made. A panel may list other panels' files as references (the guard
// and the corridor are taken from 03-door, the room from 02-blackwood), so those
// are made first when both are asked for.
//   COMIC=case_001      which art/<case>.comic.json to read (default case_001)
//   SPEC=cast           read art/<case>.cast.json instead: the same kind of file for a case's portraits and its
//                       scene photograph (Case14/AlviseBalbi.png, Case14/Crimescene.png), each with a `size` of its own
//   COMIC_OUT=/tmp/x    write drafts there instead of over the committed panels
//   IMAGE_QUALITY=low   quick drafts (default: the file's quality, 'high')
//   IMAGE_MODEL=…       try another image model
// Behind an HTTPS proxy, Node's fetch only uses it with NODE_USE_ENV_PROXY=1.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { allow, charge } from './ledger';

type Panel = { out: string; refs?: string[]; prompt: string; /** Where it differs from the file's size. */ size?: string };
type Spec = {
  model: string;
  size: string;
  quality: string;
  /** Named pieces of prompt shared between panels; a panel uses one as {name}. */
  shared: Record<string, string>;
  panels: Record<string, Panel>;
};

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../..');
const caseId = process.env.COMIC ?? 'case_001';
const spec = JSON.parse(readFileSync(resolve(here, `../art/${caseId}.${process.env.SPEC ?? 'comic'}.json`), 'utf8')) as Spec;
const model = process.env.IMAGE_MODEL ?? spec.model;
const quality = process.env.IMAGE_QUALITY ?? spec.quality;
const draftDir = process.env.COMIC_OUT;
const auth = { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}` };
const sizeOf = (name: string) => spec.panels[name].size ?? spec.size;

const wanted = process.argv.slice(2);
const unknown = wanted.filter((n) => !spec.panels[n]);
if (unknown.length) {
  console.error(`No such panel: ${unknown.join(', ')}. Panels: ${Object.keys(spec.panels).join(', ')}`);
  process.exit(1);
}
const names = Object.keys(spec.panels).filter((n) => !wanted.length || wanted.includes(n));

/** The full prompt: the panel's own words with the shared pieces filled in. */
function promptFor(name: string): string {
  return spec.panels[name].prompt.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in spec.shared)) throw new Error(`${name}: no shared prompt piece called {${key}}`);
    return spec.shared[key];
  });
}

const mime = (file: string) => (({ '.png': 'image/png', '.webp': 'image/webp' }) as Record<string, string>)[extname(file).toLowerCase()] ?? 'image/jpeg';

async function request(name: string): Promise<Buffer> {
  const panel = spec.panels[name];
  const refs = panel.refs ?? [];
  allow(caseId);
  let res: Response;
  if (refs.length) {
    // With reference pictures: the edit endpoint, which keeps faces and rooms.
    const form = new FormData();
    form.set('model', model);
    for (const ref of refs) {
      // "<commit>:<path>" is the file as it stood at that commit: how a restyled picture names the picture it was redrawn from.
      const past = /^[0-9a-f]{7,40}:/.test(ref);
      const file = join(repo, past ? ref.slice(ref.indexOf(':') + 1) : ref);
      if (!past && !existsSync(file)) throw new Error(`${name}: no reference image at ${ref}`);
      const bytes = past ? execFileSync('git', ['show', ref], { cwd: repo, maxBuffer: 1 << 28 }) : readFileSync(file);
      form.append('image[]', new Blob([new Uint8Array(bytes)], { type: mime(file) }), basename(file).replace(/[^\w.-]/g, ''));
    }
    form.set('prompt', promptFor(name));
    form.set('size', sizeOf(name));
    form.set('quality', quality);
    form.set('output_format', 'png');
    res = await fetch('https://api.openai.com/v1/images/edits', { method: 'POST', headers: auth, body: form });
  } else {
    res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { ...auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt: promptFor(name), size: sizeOf(name), quality, output_format: 'png', background: 'opaque' }),
    });
  }
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data?.data?.[0]?.b64_json) {
    const error: any = new Error(`${name}: ${data?.error?.message ?? res.status}`);
    error.retry = res.status === 429 || res.status >= 500;
    throw error;
  }
  charge(caseId, name, sizeOf(name), quality, data.usage, refs.length);
  return Buffer.from(data.data[0].b64_json, 'base64');
}

async function generate(name: string): Promise<void> {
  let png: Buffer | undefined;
  for (let attempt = 1; !png; attempt++) {
    try {
      png = await request(name);
    } catch (e: any) {
      if (!e?.retry || attempt >= 3) throw e;
      await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }
  const dest = draftDir ? join(resolve(draftDir), `${name}.png`) : join(repo, spec.panels[name].out);
  mkdirSync(dirname(dest), { recursive: true });
  // The player expects every panel at exactly the same upright size.
  const [width, height] = sizeOf(name).split('x').map(Number);
  await sharp(png).resize(width, height, { fit: 'cover' }).png({ compressionLevel: 9 }).toFile(dest);
  console.log(`wrote ${draftDir ? dest : spec.panels[name].out}`);
}

// A panel that is used as a reference by another panel in this run goes first.
const outputs = new Map(names.map((n) => [spec.panels[n].out, n]));
const waitsFor = (n: string) => (spec.panels[n].refs ?? []).map((r) => outputs.get(r)).filter((d): d is string => !!d && d !== n);
const done = new Set<string>();
const failed = new Set<string>();
let left = [...names];
while (left.length) {
  const ready = left.filter((n) => waitsFor(n).every((d) => done.has(d)));
  const blocked = left.filter((n) => waitsFor(n).some((d) => failed.has(d)));
  for (const n of blocked) {
    failed.add(n);
    console.error(`${n}: skipped, a panel it uses as a reference failed`);
  }
  const batch = ready.filter((n) => !blocked.includes(n));
  if (!batch.length && !blocked.length) throw new Error(`Panels reference each other in a circle: ${left.join(', ')}`);
  // A few at a time: each image takes a while and the API limits parallel requests.
  const queue = [...batch];
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      for (let n = queue.shift(); n; n = queue.shift()) {
        const name = n;
        await generate(name).then(
          () => done.add(name),
          (e) => {
            failed.add(name);
            console.error(String(e));
          },
        );
      }
    }),
  );
  left = left.filter((n) => !done.has(n) && !failed.has(n));
}
process.exit(failed.size ? 1 : 0);
