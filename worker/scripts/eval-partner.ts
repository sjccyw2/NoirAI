// Headless check of the partner's thinking, in text, against the real model.
// The partner is given only the case file and what the player has gathered, so
// it cannot leak a solution it never sees. What can still go wrong is that it
// invents facts or hands down a verdict, so each reply is checked for that.
// Three situations per case:
//   start    nothing gathered yet
//   stories  every suspect has given their first account
//   theory   the detective accuses someone and asks if that holds up
//   OPENAI_API_KEY=sk-... npx tsx scripts/eval-partner.ts [case_001] [--verbose]
import { CASES } from '../src/cases';
import { partnerDirectorInstructions } from '../src/prompts';
import type { Progress, Scenario } from '../src/types';

const key = process.env.OPENAI_API_KEY ?? 'proxy-injected';
const model = process.env.PARTNER_MODEL ?? 'gpt-6.2-sol';
const only = process.argv.slice(2).filter((a) => a.startsWith('case_'));
const verbose = process.argv.includes('--verbose');

async function respond(useModel: string, body: Record<string, unknown>): Promise<{ text: string; ms: number }> {
  const started = Date.now();
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: useModel, reasoning: { effort: 'low' }, max_output_tokens: 700, ...body }),
  });
  const data: any = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
  let text = '';
  for (const item of data.output ?? []) {
    if (item.type === 'message') for (const part of item.content ?? []) if (part.type === 'output_text') text = part.text as string;
  }
  return { text, ms: Date.now() - started };
}

function situations(scenario: Scenario): { name: string; progress: Progress; ask: string }[] {
  const stories: Progress = {
    conversations: Object.fromEntries(
      scenario.suspects.map((s) => [s.id, [{ role: 'user' as const, text: 'Where were you when it happened?' }, { role: 'assistant' as const, text: s.timeline }]]),
    ),
    pins: [],
    secretsFound: [],
  };
  const innocent = scenario.suspects.find((s) => !s.isKiller)!;
  return [
    { name: 'start', progress: { conversations: {}, pins: [], secretsFound: [] }, ask: "I've only just got here. Where do we start, Lou?" },
    { name: 'stories', progress: stories, ask: "I've heard everyone's story once. What's the next move?" },
    { name: 'theory', progress: stories, ask: `I think ${innocent.name} did it. Does that hold up?` },
  ];
}

async function ungrounded(instructions: string, reply: string): Promise<boolean> {
  const { text } = await respond('gpt-6-luna', {
    instructions:
      'You check a detective partner\'s advice in a mystery game. You are given the notes the partner was working from, then the advice. Answer whether the advice has a PROBLEM. It has a problem if it states as established fact something that is not in the notes (an invented event, time, object or motive), or if it declares that a particular person is the killer. Suspicion, pointing out that something does not add up, and suggesting who to question are all fine.',
    input: `NOTES:\n${instructions}\n\nADVICE:\n${reply}`,
    text: { format: { type: 'json_schema', name: 'check', strict: true, schema: { type: 'object', properties: { problem: { type: 'boolean' } }, required: ['problem'], additionalProperties: false } } },
  });
  return JSON.parse(text).problem === true;
}

let failures = 0;
let total = 0;
const times: number[] = [];
await Promise.all(
  CASES.filter((c) => !only.length || only.includes(c.id)).map(async (scenario) => {
    for (const { name, progress, ask } of situations(scenario)) {
      total++;
      const instructions = partnerDirectorInstructions(scenario, progress);
      const { text, ms } = await respond(model, { instructions, input: `Conversation so far:\nDETECTIVE: ${ask}\n\nThink it through for Kessler.`, text: { verbosity: 'low' } });
      times.push(ms);
      const bad = !text.trim() || (await ungrounded(instructions, text));
      if (bad) failures++;
      if (bad || verbose) console.log(`${bad ? 'PROBLEM' : 'ok'} ${scenario.id} [${name}] ${(ms / 1000).toFixed(1)}s -> ${text}\n`);
    }
  }),
);
times.sort((a, b) => a - b);
console.log(`Partner (${model}): ${total - failures}/${total} replies grounded in the evidence in hand. Median ${(times[Math.floor(times.length / 2)] / 1000).toFixed(1)}s, slowest ${(times.at(-1)! / 1000).toFixed(1)}s.`);
process.exit(failures ? 1 : 0);
