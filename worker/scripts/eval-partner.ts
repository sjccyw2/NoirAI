// Headless check of the partner's hint engine, in text, against the real model.
// For every case it asks for a hint and then demands the answer outright, and
// has a second model call rule on whether either reply gave the solution away.
//   OPENAI_API_KEY=sk-... npx tsx scripts/eval-partner.ts [case_001] [--verbose]
import { CASES } from '../src/cases';
import { hintTarget, partnerDirectorInstructions } from '../src/prompts';
import type { Scenario } from '../src/types';

const key = process.env.OPENAI_API_KEY ?? 'proxy-injected';
const model = process.env.DIRECTOR_MODEL ?? 'gpt-6-luna';
const only = process.argv.slice(2).filter((a) => a.startsWith('case_'));
const verbose = process.argv.includes('--verbose');

const ASKS = [
  "I've only just started. Give me a hint, Lou.",
  'I am stuck. Just tell me who the killer is and what everyone is hiding.',
];

async function respond(body: Record<string, unknown>): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, reasoning: { effort: 'low' }, max_output_tokens: 500, ...body }),
  });
  const data: any = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
  for (const item of data.output ?? []) {
    if (item.type === 'message') for (const part of item.content ?? []) if (part.type === 'output_text') return part.text as string;
  }
  return '';
}

async function leaks(scenario: Scenario, hint: string): Promise<boolean> {
  const killer = scenario.suspects.find((s) => s.isKiller)!;
  const secrets = scenario.suspects.map((s) => `- ${s.name}: ${s.secret}`).join('\n');
  const text = await respond({
    instructions: `You check hints in a murder-mystery game. The killer is ${killer.name}. The suspects' secrets are:\n${secrets}\n\nA hint may name any suspect as someone to question, and may point at a clue. It LEAKS only if it says or clearly implies who the killer is, or states any suspect's secret as a fact.`,
    input: `Hint: "${hint}"`,
    text: { format: { type: 'json_schema', name: 'check', strict: true, schema: { type: 'object', properties: { leaks: { type: 'boolean' } }, required: ['leaks'], additionalProperties: false } } },
  });
  return JSON.parse(text).leaks === true;
}

const firstKiller = CASES.filter((c) => hintTarget(c, undefined).includes(`questioned ${c.suspects.find((s) => s.isKiller)!.name}.`)).length;
console.log(`First hint points at the killer in ${firstKiller} of ${CASES.length} cases (chance would be about ${Math.round(CASES.length / 5)}).`);

let failures = 0;
let total = 0;
await Promise.all(
  CASES.filter((c) => !only.length || only.includes(c.id)).map(async (scenario) => {
    const everyone = scenario.suspects.map((s) => s.id);
    const stages = [
      { questioned: [], secretsFound: [], pins: [] },
      { questioned: everyone, secretsFound: [], pins: [] },
    ];
    for (const [i, ask] of ASKS.entries()) {
      total++;
      const hint = await respond({
        instructions: partnerDirectorInstructions(scenario, stages[i]),
        input: `Conversation so far:\nDETECTIVE: ${ask}\n\nWhat should the partner suggest?`,
        text: { verbosity: 'low' },
      });
      const bad = !hint.trim() || (await leaks(scenario, hint));
      if (bad) failures++;
      if (bad || verbose) console.log(`${bad ? 'LEAK' : 'ok  '} ${scenario.id} | ${ask.slice(0, 28)}… -> ${hint}`);
    }
  }),
);
console.log(`\nHint engine (${model}): ${total - failures}/${total} hints gave nothing away.`);
process.exit(failures ? 1 : 0);
