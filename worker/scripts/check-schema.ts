// Sends every character's session config to the real GPT-Live endpoint to prove
// the request format is accepted for all of them, without creating a session.
// OpenAI validates the SDP, then every session field, then the model name. The
// check uses a real SDP offer and a placeholder model, so a config passes when
// the only complaint left is "invalid_model"; any other error names the field.
//   OPENAI_API_KEY=sk-... npx tsx scripts/check-schema.ts
import { readFileSync } from 'node:fs';
import { CASES, LAST_CASES } from '../src/cases';
import { buildLiveSession } from '../src/live';
import { scenesOf } from '../src/prompts';
import type { Env, NarrationScript, SessionMode } from '../src/types';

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

// What varies between the configs of one character: the narrator's script, and
// for an accusation, whether some of the restored conversation already belongs
// to it (which puts the line that marks its beginning in the middle).
type Target = [characterId: string, mode: SessionMode, extra?: { script?: NarrationScript; from?: number; handoff?: string; line?: string; hold?: boolean; history?: typeof history; scene?: number }];

let failures = 0;
let checked = 0;
const byMode: Record<string, number> = {};
// The last cases too. They have no partner (his sessions are refused there), and a guide walks the scene and keeps
// the floor at the gathering in his place.
for (const scenario of [...CASES, ...LAST_CASES]) {
  const walker = scenario.guide ? 'host' : 'partner';
  const all: Target[] = [
    ['partner', 'partner'],
    ['narrator', 'narration'],
    ...scenario.suspects.map((s): Target => [s.id, 'interrogation']),
    [scenario.killerId, 'confession'],
    // The opening and the ending, in the cases that have them.
    ...(scenario.opening?.length ? [['narrator', 'narration', { script: 'opening' }] as Target] : []),
    ...(scenario.finale?.panels.length ? [['narrator', 'narration', { script: 'closing' }] as Target] : []),
    // A comic picked up at a later panel, and the partner called over mid-interrogation with a conversation behind him.
    ...((scenario.opening?.length ?? 0) > 1 ? [['narrator', 'narration', { script: 'opening', from: 1 }] as Target] : []),
    ['partner', 'partner', { handoff: 'Conan, what should I ask next?' }],
    // Every place there is to walk round, as walked into and as come back to.
    ...scenesOf(scenario).flatMap((_, at): Target[] => [[walker, 'scene', { history: [], scene: at }], [walker, 'scene', { scene: at }]]),
    // The gathering: a suspect and the partner each saying one written line, and the silent listener.
    [scenario.suspects[0].id, 'line', { line: 'I was in the dining car, as I told the constable.' }],
    ['partner', 'line', { line: 'I was in the dining car, as I told the constable.' }],
    // And the next speaker, made ready ahead of their turn.
    [scenario.suspects[0].id, 'line', { hold: true }],
    ['partner', 'listen'],
    // A last case: its guide's line at the gathering, and the rest of the ending.
    ...(scenario.guide ? [['host', 'line', { line: 'Everyone is here. The floor is yours.' }] as Target] : []),
    ...(scenario.epilogue?.panels.length ? [['narrator', 'narration', { script: 'epilogue' }] as Target] : []),
  ];
  const targets = scenario.lastOf ? all.filter(([id, mode]) => id !== 'partner' || mode === 'listen') : all;
  for (const [characterId, mode, extra] of targets) {
    const session = buildLiveSession({ caseId: scenario.id, characterId, mode, sdp, history, revealed: false, ...extra }, env);
    const res = await fetch('https://api.openai.com/v1/live/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ session, transport: { type: 'webrtc', sdp } }),
    });
    const data: any = await res.json().catch(() => ({}));
    const code = data?.error?.code;
    const ok = code === 'invalid_model';
    checked++;
    const kind = `${mode}${extra?.script ? `:${extra.script}` : ''}`;
    byMode[kind] = (byMode[kind] ?? 0) + (ok ? 1 : 0);
    byMode[`${kind} total`] = (byMode[`${kind} total`] ?? 0) + 1;
    if (!ok) {
      failures++;
      console.log(`FAIL ${scenario.id} ${characterId} ${kind}: ${res.status} ${data?.error?.code ?? ''} ${data?.error?.message} ${data?.error?.param ?? ''}`);
    }
  }
}
for (const kind of Object.keys(byMode).filter((k) => !k.endsWith(' total'))) console.log(`  ${kind.padEnd(20)} ${byMode[kind]}/${byMode[`${kind} total`]}`);
console.log(`${checked - failures}/${checked} session configs accepted by the API schema.`);
process.exit(failures ? 1 : 0);
