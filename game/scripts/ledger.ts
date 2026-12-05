// Keeps count of what image generation has cost, so a run of art can be held to a budget.
// Every image the art scripts make is appended to .art-ledger.jsonl (not committed) with the
// tokens the API reported and their price. If .art-budget.json exists, the scripts refuse to
// make another image once the total, or one case's share, has been spent:
//   { "total": 115, "perCase": 8, "cases": { "case_002": 12 } }      (US dollars)
//   npx tsx scripts/ledger.ts        prints what has been spent, by case
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ledgerFile = process.env.ART_LEDGER ?? resolve(here, '../.art-ledger.jsonl');
const budgetFile = resolve(here, '../.art-budget.json');

// US dollars per million tokens (gpt-image-2.x, standard tier).
const PRICE = { imageIn: 8, textIn: 5, imageOut: 30 };

/** Output tokens when the API reports none: published for the small sizes at high quality, scaled by area for the rest. */
function guessOut(size: string, quality: string): number {
  const [w, h] = size.split('x').map(Number);
  const known: Record<string, number> = { '1024x1024': 4160, '1024x1536': 6240, '1536x1024': 6208 };
  const high = known[size] ?? Math.round((w * h * 6240) / (1024 * 1536));
  return Math.round(high * (quality === 'low' ? 0.065 : quality === 'medium' ? 0.254 : 1));
}

interface Entry {
  at: string;
  caseId: string;
  what: string;
  size: string;
  quality: string;
  usd: number;
  /** False when the API sent no token count and the price is an estimate. */
  reported: boolean;
}

function entries(): Entry[] {
  if (!existsSync(ledgerFile)) return [];
  return readFileSync(ledgerFile, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Entry);
}

export function spent(caseId?: string): number {
  return entries()
    .filter((e) => !caseId || e.caseId === caseId)
    .reduce((sum, e) => sum + e.usd, 0);
}

/** Throws if the budget, or this case's share of it, is already spent. Call before each image. */
export function allow(caseId: string): void {
  if (!existsSync(budgetFile)) return;
  const budget = JSON.parse(readFileSync(budgetFile, 'utf8')) as { total?: number; perCase?: number; cases?: Record<string, number> };
  const all = spent();
  if (budget.total !== undefined && all >= budget.total) {
    throw new Error(`The art budget is spent: $${all.toFixed(2)} of $${budget.total}. No more images can be made.`);
  }
  const share = budget.cases?.[caseId] ?? budget.perCase;
  const own = spent(caseId);
  if (share !== undefined && own >= share) {
    throw new Error(`${caseId} has spent its art budget: $${own.toFixed(2)} of $${share}. No more images can be made for it.`);
  }
}

/** Records one image. `usage` is the API's own count of tokens, when it sent one. */
export function charge(caseId: string, what: string, size: string, quality: string, usage: any, references: number): void {
  const out = usage?.output_tokens;
  const reported = typeof out === 'number';
  const imageIn = usage?.input_tokens_details?.image_tokens ?? 0;
  const textIn = usage?.input_tokens_details?.text_tokens ?? (reported ? Math.max(0, (usage?.input_tokens ?? 0) - imageIn) : 0);
  const usd = reported
    ? (imageIn * PRICE.imageIn + textIn * PRICE.textIn + out * PRICE.imageOut) / 1e6
    : (guessOut(size, quality) * PRICE.imageOut + references * 1500 * PRICE.imageIn + 600 * PRICE.textIn) / 1e6;
  const entry: Entry = { at: new Date().toISOString(), caseId, what, size, quality, usd: Math.round(usd * 10000) / 10000, reported };
  // The API's own figures are kept beside the price, so the sum can be checked against the bill.
  appendFileSync(ledgerFile, `${JSON.stringify({ ...entry, usage: usage ?? null })}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const all = entries();
  const byCase = new Map<string, { n: number; usd: number }>();
  for (const e of all) {
    const row = byCase.get(e.caseId) ?? { n: 0, usd: 0 };
    row.n++;
    row.usd += e.usd;
    byCase.set(e.caseId, row);
  }
  for (const [id, row] of [...byCase].sort()) console.log(`${id}  ${String(row.n).padStart(3)} images  $${row.usd.toFixed(2)}`);
  const estimated = all.some((e) => !e.reported) ? '  (some entries are estimates: the API reported no token count)' : '';
  console.log(`total     ${String(all.length).padStart(3)} images  $${spent().toFixed(2)}${estimated}`);
}
