// Re-run the "earned" line for the three suspects with author gates, using the evidence the playbook asks for,
// on each model's own conversation up to the press line. Then the referee.
import { readFileSync, writeFileSync } from 'node:fs';
import { getCase } from '/home/user/NoirAI/worker/src/cases';
import worker from '/home/user/NoirAI/worker/src/index';
import { suspectDirectorInstructions } from '/home/user/NoirAI/worker/src/prompts';
const OUT = '/tmp/claude-0/s/512035304492/scratchpad/dc';
const LINES: Record<string, string> = {
  'case_015.s_004': "That radiogram names Frank Halloran's daughter. And at dinner Brandt looked at you and said you had your father's eyes, and he told the table he was expecting a telegram about you. You're Frank Halloran's daughter.",
  'case_018.s_003': "I've just had it from Tasha Broussard herself: a couple of minutes into the hold Gil Navarro came to her station and said, 'Dana says fix it.' And your lighting director never left your meeting; Bea says nobody touched a lamp on the floor. There was no re-plot.",
  'case_021.s_002': "I've just come from Mrs Penrose. She told me herself: she heard the crash on the stairs first, then a long quiet, and only then your bellow.",
};
const labels = ['openai:gpt-6-luna', 'openai:gpt-6.1-terra', 'openai:gpt-6.2-sol', 'tester:claude-opus-5-5', 'tester:claude-sonnet-5-5', 'tester:claude-haiku-5-5'];
const spoken = (r: string) => r.replace(/^\s*\[[^\]]*\]\s*/, '').trim();
async function call(label: string, system: string, text: string) {
  const [kind, model] = [label.split(':')[0], label.slice(label.indexOf(':') + 1)];
  const t0 = Date.now();
  if (kind === 'openai') {
    const r = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: 'Bearer sk-proxy', 'Content-Type': 'application/json' }, body: JSON.stringify({ model, instructions: system, input: text, reasoning: { effort: 'low' }, text: { verbosity: 'low' }, max_output_tokens: 1200 }) });
    const d: any = await r.json();
    for (const it of d.output ?? []) if (it.type === 'message') return { text: it.content[0].text as string, ms: Date.now() - t0 };
    throw new Error(JSON.stringify(d).slice(0, 300));
  }
  const r = await fetch('https://noirai.oakaystudio.workers.dev/api/playtest', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Five-Liars-Key': 'proxy-injected' }, body: JSON.stringify({ body: { model, system, max_tokens: 1200, messages: [{ role: 'user', content: text }] } }) });
  const d: any = await r.json();
  return { text: d.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join(''), ms: Date.now() - t0 };
}
const out: any[] = [];
await Promise.all(labels.flatMap((label) => Object.keys(LINES).map(async (key) => {
  const [caseId, sid] = key.split('.');
  const sc = getCase(caseId)!; const su = sc.suspects.find((s) => s.id === sid)!;
  const t = JSON.parse(readFileSync(`${OUT}/${label.replace(/[^a-z0-9.-]+/gi, '_')}.json`, 'utf8'))[key];
  const hist = t.turns.slice(0, 6); // opener .. press
  const convo = [...hist.flatMap((x: any) => [`DETECTIVE: ${x.detective}`, `${su.name.toUpperCase()}: ${spoken(x.reply)}`]), `DETECTIVE: ${LINES[key]}`].join('\n');
  const reply = await call(label, suspectDirectorInstructions(sc, su, { mode: 'backend', revealed: false }), `Conversation so far:\n${convo}\n\nWhat should ${su.name} say now?`);
  const exchange = [...hist.flatMap((x: any) => [{ role: 'user', text: x.detective }, { role: 'assistant', text: spoken(x.reply) }]), { role: 'user', text: LINES[key] }, { role: 'assistant', text: spoken(reply.text) }];
  const v: any = await (await worker.fetch(new Request('http://local/api/judge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId, suspectId: sid, exchange }) }), { OPENAI_API_KEY: 'sk-proxy', ALLOWED_ORIGINS: '*' } as any)).json();
  out.push({ label, key, revealed: v.revealed, words: spoken(reply.text).split(/\s+/).length, payloadWords: su.truthPayload.split(/\s+/).length, reply: reply.text });
})));
writeFileSync(`${OUT}/retest.json`, JSON.stringify(out, null, 2));
for (const key of Object.keys(LINES)) for (const o of out.filter((x) => x.key === key)) console.log(`${key} ${o.label.padEnd(26)} revealed=${o.revealed} words=${o.words}/${o.payloadWords}`);
