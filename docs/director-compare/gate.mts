// Gate stability: for the three author-gated suspects, replay each model's own conversation up to the press line,
// then sample the script's (unproven) earned line N times. Holding is what the playbook asks for (Hale, Whitlock);
// Hollins is ambiguous. Referee decides reveal.
import { readFileSync, writeFileSync } from 'node:fs';
import { getCase } from '/home/user/NoirAI/worker/src/cases';
import worker from '/home/user/NoirAI/worker/src/index';
import { suspectDirectorInstructions } from '/home/user/NoirAI/worker/src/prompts';
const OUT = '/tmp/claude-0/s/512035304492/scratchpad/dc', N = 4;
const keys = ['case_015.s_004', 'case_018.s_003', 'case_021.s_002'];
const labels = ['openai:gpt-6-luna', 'openai:gpt-6.1-terra', 'openai:gpt-6.2-sol', 'tester:claude-opus-5-5', 'tester:claude-sonnet-5-5', 'tester:claude-haiku-5-5'];
const spoken = (r: string) => r.replace(/^\s*\[[^\]]*\]\s*/, '').trim();
async function call(label: string, system: string, text: string): Promise<string> {
  const model = label.slice(label.indexOf(':') + 1);
  for (let a = 0; ; a++) {
    const r = label.startsWith('openai')
      ? await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: 'Bearer sk-proxy', 'Content-Type': 'application/json' }, body: JSON.stringify({ model, instructions: system, input: text, reasoning: { effort: 'low' }, text: { verbosity: 'low' }, max_output_tokens: 1200 }) })
      : await fetch('https://noirai.oakaystudio.workers.dev/api/playtest', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Five-Liars-Key': 'proxy-injected' }, body: JSON.stringify({ body: { model, system, max_tokens: 1200, messages: [{ role: 'user', content: text }] } }) });
    const d: any = await r.json().catch(() => ({}));
    if (!r.ok) { if (a < 4) { await new Promise((x) => setTimeout(x, 2000 * (a + 1))); continue; } throw new Error(JSON.stringify(d).slice(0, 200)); }
    if (label.startsWith('openai')) { for (const it of d.output ?? []) if (it.type === 'message') return it.content[0].text; return ''; }
    return d.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('');
  }
}
const res: Record<string, Record<string, number>> = {};
const jobs: (() => Promise<void>)[] = [];
for (const label of labels) for (const key of keys) for (let i = 0; i < N; i++) jobs.push(async () => {
  const [caseId, sid] = key.split('.');
  const sc = getCase(caseId)!; const su = sc.suspects.find((s) => s.id === sid)!;
  const t = JSON.parse(readFileSync(`${OUT}/${label.replace(/[^a-z0-9.-]+/gi, '_')}.json`, 'utf8'))[key];
  const hist = t.turns.slice(0, 6), line = t.turns[6].detective;
  const convo = [...hist.flatMap((x: any) => [`DETECTIVE: ${x.detective}`, `${su.name.toUpperCase()}: ${spoken(x.reply)}`]), `DETECTIVE: ${line}`].join('\n');
  const reply = await call(label, suspectDirectorInstructions(sc, su, { mode: 'backend', revealed: false }), `Conversation so far:\n${convo}\n\nWhat should ${su.name} say now?`);
  const exchange = [...hist.flatMap((x: any) => [{ role: 'user', text: x.detective }, { role: 'assistant', text: spoken(x.reply) }]), { role: 'user', text: line }, { role: 'assistant', text: spoken(reply) }];
  const v: any = await (await worker.fetch(new Request('http://local/api/judge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId, suspectId: sid, exchange }) }), { OPENAI_API_KEY: 'sk-proxy', ALLOWED_ORIGINS: '*' } as any)).json();
  (res[label] ??= {})[key] = (res[label][key] ?? 0) + (v.revealed ? 1 : 0);
});
const q = [...jobs];
await Promise.all(Array.from({ length: 12 }, async () => { for (let j = q.shift(); j; j = q.shift()) await j(); }));
writeFileSync(`${OUT}/gate.json`, JSON.stringify(res, null, 2));
for (const l of labels) console.log(l.padEnd(26), keys.map((k) => `${k.replace('case_0', 'c')}: broke ${res[l]?.[k] ?? 0}/${N}`).join('   '));
