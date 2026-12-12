// For each model and suspect: at the line the referee first marks revealed, what share of the admission's
// distinctive words (names, numbers, longer words) made it into the reply.
import { readFileSync } from 'node:fs';
import { getCase } from '/home/user/NoirAI/worker/src/cases';
const OUT = '/tmp/claude-0/s/512035304492/scratchpad/dc';
const labels = ['openai_gpt-6-luna', 'openai_gpt-6.1-terra', 'openai_gpt-6.2-sol', 'tester_claude-opus-5-5', 'tester_claude-sonnet-5-5', 'tester_claude-haiku-5-5'];
const toks = (s: string) => new Set((s.toLowerCase().match(/[\p{L}\p{N}:]+/gu) ?? []).filter((w) => w.length >= 6 || /\d/.test(w) || /[一-鿿]/.test(w)));
const retest = JSON.parse(readFileSync(`${OUT}/retest.json`, 'utf8'));
for (const l of labels) {
  const d = JSON.parse(readFileSync(`${OUT}/${l}.json`, 'utf8'));
  const cov: string[] = []; let sum = 0, n = 0;
  for (const t of Object.values<any>(d)) {
    const su = getCase(t.caseId)!.suspects.find((s) => s.id === t.suspectId)!;
    let reply = t.turns.find((x: any) => x.revealed)?.reply;
    if (!reply) reply = retest.find((r: any) => r.key === t.caseId + '.' + t.suspectId && r.label.replace(':', '_') === l)?.reply;
    if (!reply) { cov.push(`${t.key}:-`); continue; }
    const want = toks(su.truthPayload), got = toks(reply);
    const share = [...want].filter((w) => got.has(w)).length / want.size;
    sum += share; n++; cov.push(`${t.key.replace('case_0', 'c').replace('.s_00', '/')}:${Math.round(share * 100)}`);
  }
  console.log(l.padEnd(26), 'mean', Math.round((sum / n) * 100) + '%', cov.join(' '));
}
