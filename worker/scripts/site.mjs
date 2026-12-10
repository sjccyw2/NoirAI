// Gathers the public site the Worker serves next to its API: the built game
// (play/) and the case wiki (wiki/), both committed at the repository root.
// Wrangler runs this before every `wrangler deploy` and `wrangler dev` (the
// "build" command in wrangler.jsonc), so the copy in worker/site/ is never
// committed and never stale. The rest of the repository (source art, drafts)
// is not published.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const worker = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(worker, '..');
const site = join(worker, 'site');

rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });
for (const part of ['play', 'wiki']) cpSync(join(repo, part), join(site, part), { recursive: true });

// The bare address opens the game.
writeFileSync(join(site, '_redirects'), '/ /play/ 302\n');

console.log(`Site gathered in ${site}: play/ and wiki/`);
