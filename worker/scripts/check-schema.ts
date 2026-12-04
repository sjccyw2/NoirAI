// Sends every character's session config to the real GPT-Live endpoint to prove
// the request format is accepted for all of them, without creating a session.
// OpenAI validates the SDP, then every session field, then the model name. The
// check uses a real SDP offer and a placeholder model, so a config passes when
// the only complaint left is "invalid_model"; any other error names the field.
//   OPENAI_API_KEY=sk-... npx tsx scripts/check-schema.ts
import { readFileSync } from 'node:fs';
import { CASES } from '../src/cases';
import { buildLiveSession } from '../src/live';
import type { Env, SessionMode } from '../src/types';

const env: Env = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? 'proxy-injected',
  DIRECTOR_MODE: process.env.DIRECTOR_MODE,
  LIVE_MODEL: 'gpt-live-0-schema-check',
};
const sdp = readFileSync(new URL('./offer.sdp', import.meta.url), 'utf8');
const history = [
  { role: 'user' as const, text: 'Where were you at eleven?' },
  { role: 'assistant' as const, text: 'In the dining car, as I told the constable.' },
];

let failures = 0;
let checked = 0;
for (const scenario of CASES) {
  const targets: [string, SessionMode][] = [
    ['partner', 'partner'],
    ['narrator', 'narration'],
    ...scenario.suspects.map((s): [string, SessionMode] => [s.id, 'interrogation']),
    [scenario.killerId, 'confession'],
    // The gathering: a suspect and the partner each saying one written line, and the silent listener.
    [scenario.suspects[0].id, 'line'],
    ['partner', 'line'],
    ['partner', 'listen'],
  ];
  for (const [characterId, mode] of targets) {
    const session = buildLiveSession({ caseId: scenario.id, characterId, mode, sdp, history, revealed: false, line: mode === 'line' ? 'I was in the dining car, as I told the constable.' : undefined }, env);
    const res = await fetch('https://api.openai.com/v1/live/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ session, transport: { type: 'webrtc', sdp } }),
    });
    const data: any = await res.json().catch(() => ({}));
    const code = data?.error?.code;
    const ok = code === 'invalid_model';
    checked++;
    if (!ok) {
      failures++;
      console.log(`FAIL ${scenario.id} ${characterId} ${mode}: ${res.status} ${data?.error?.message} ${data?.error?.param ?? ''}`);
    }
  }
}
console.log(`${checked - failures}/${checked} session configs accepted by the API schema.`);
process.exit(failures ? 1 : 0);
