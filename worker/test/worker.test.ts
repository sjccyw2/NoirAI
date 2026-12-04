import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/cases';
import { CASTING, voiceFor } from '../src/casting';
import worker from '../src/index';
import { buildLiveSession } from '../src/live';
import { hintTarget, suspectActorInstructions, suspectDirectorInstructions, trimHistory } from '../src/prompts';
import type { Env } from '../src/types';

const env: Env = { OPENAI_API_KEY: 'test', ALLOWED_ORIGINS: 'https://game.example', ACCESS_CODE: 'letmein' };
const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  worker.fetch(new Request(`http://w${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }), env);

describe('case data', () => {
  it('has thirteen cases, each with five suspects, one killer and full casting', () => {
    expect(CASES).toHaveLength(13);
    for (const c of CASES) {
      expect(c.suspects).toHaveLength(5);
      expect(c.suspects.filter((s) => s.isKiller).map((s) => s.id)).toEqual([c.killerId]);
      for (const s of c.suspects) expect(CASTING[c.id].cast[s.id], `${c.id}/${s.id}`).toBeTruthy();
    }
  });

  it('gives every suspect in a case a different built-in voice', () => {
    for (const c of CASES) {
      const voices = c.suspects.map((s) => JSON.stringify(voiceFor(c.id, s.id)));
      expect(new Set(voices).size, c.id).toBe(5);
    }
  });
});

describe('prompts', () => {
  it('keeps the secret out of the actor until it has been earned', () => {
    for (const c of CASES) {
      for (const s of c.suspects) {
        const hidden = suspectActorInstructions(c, s, { mode: 'backend', revealed: false });
        expect(hidden, `${c.id}/${s.id}`).not.toContain(s.truthPayload);
        expect(hidden).not.toContain(s.secret);
        expect(hidden).not.toContain(s.postGameReveal);
        expect(hidden).toContain(s.timeline);
        const open = suspectActorInstructions(c, s, { mode: 'backend', revealed: true });
        expect(open).toContain(s.truthPayload);
        expect(open).not.toContain(s.postGameReveal);
      }
    }
  });

  it('gives the director the truth and tells it the killer never confesses', () => {
    const c = CASES[0];
    const killer = c.suspects.find((s) => s.isKiller)!;
    const prompt = suspectDirectorInstructions(c, killer, { mode: 'backend', revealed: false });
    expect(prompt).toContain(killer.truthPayload);
    expect(prompt).toContain('IS the killer');
    expect(prompt).toContain('never confess');
  });

  it('fits within the 16,384-token instruction limit with room to spare', () => {
    for (const c of CASES) {
      for (const s of c.suspects) {
        // Worst case one token per character (Chinese cases).
        expect(suspectActorInstructions(c, s, { mode: 'inline', revealed: false }).length).toBeLessThan(12000);
      }
    }
  });

  it('trims history to the most recent turns within the budget', () => {
    const history = Array.from({ length: 300 }, (_, i) => ({ role: i % 2 ? ('assistant' as const) : ('user' as const), text: `line ${i} ${'x'.repeat(100)}` }));
    const trimmed = trimHistory(history, 2000);
    expect(trimmed.length).toBeGreaterThan(5);
    expect(trimmed.at(-1)!.text).toContain('line 299');
    expect(trimmed.reduce((n, t) => n + t.text.length, 0)).toBeLessThanOrEqual(2000);
  });
});

describe('session config', () => {
  const base = { caseId: 'case_001', sdp: 'v=0' };

  it('hides events that echo the prompts from the browser', () => {
    const session = buildLiveSession({ ...base, characterId: 's_001', mode: 'interrogation' }, env) as any;
    const allowed = session.client.data_channel.allowed_server_events.map((e: { type: string }) => e.type);
    expect(allowed).toContain('session.output_transcript.delta');
    expect(allowed).not.toContain('session.started');
    expect(allowed).not.toContain('session.closed');
    expect(allowed).not.toContain('response.event');
  });

  it('makes suspects wait for the detective and lets the partner greet first', () => {
    const suspect = buildLiveSession({ ...base, characterId: 's_001', mode: 'interrogation' }, env) as any;
    expect(suspect.wake_policy).toEqual({ type: 'speech' });
    const partner = buildLiveSession({ ...base, characterId: 'partner', mode: 'partner' }, env) as any;
    expect(partner.wake_policy).toBeUndefined();
    expect(partner.input[0].role).toBe('developer');
    expect(partner.instructions).toContain('Lou Kessler');
    const returning = buildLiveSession({ ...base, characterId: 'partner', mode: 'partner', history: [{ role: 'user', text: 'Any ideas?' }] }, env) as any;
    expect(returning.wake_policy).toEqual({ type: 'speech' });
  });

  it('never gives the partner the solution, only its hint engine', () => {
    for (const c of CASES) {
      const session = buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'partner' }, env) as any;
      for (const s of c.suspects) {
        expect(session.instructions, c.id).not.toContain(s.secret);
        expect(session.instructions).not.toContain(s.truthPayload);
      }
      expect(session.delegation.responses.instructions).toContain('Never name the killer');
    }
  });

  it('walks hints through suspects in an order unrelated to guilt', () => {
    // With nothing done yet, the first hint names a suspect to question. It must not systematically be the killer.
    const firstIsKiller = CASES.filter((c) => {
      const killer = c.suspects.find((s) => s.isKiller)!;
      return hintTarget(c, undefined).includes(`questioned ${killer.name}.`);
    }).length;
    expect(firstIsKiller).toBeLessThanOrEqual(5);

    const c = CASES[0];
    const everyone = c.suspects.map((s) => s.id);
    // Once everyone has been questioned, hints turn to whoever is still holding back, then to the timeline.
    expect(hintTarget(c, { questioned: everyone, secretsFound: [], pins: [] })).toContain('still holding something back');
    expect(hintTarget(c, { questioned: everyone, secretsFound: everyone, pins: [] })).toContain('Do not single anyone out');
  });

  it('only lets the killer confess', () => {
    expect(() => buildLiveSession({ ...base, characterId: 's_001', mode: 'confession' }, env)).toThrow();
    expect(() => buildLiveSession({ ...base, characterId: 's_003', mode: 'confession' }, env)).not.toThrow();
  });
});

describe('http', () => {
  it('rejects a missing or wrong access code', async () => {
    expect((await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' })).status).toBe(401);
    expect((await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' }, { 'X-Noir-Key': 'nope' })).status).toBe(401);
  });

  it('returns the verdict for an accusation', async () => {
    const res = await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' }, { 'X-Noir-Key': 'letmein' });
    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.correct).toBe(false);
    expect(body.killer.id).toBe('s_003');
    expect(body.suspects).toHaveLength(5);
  });

  it('only allows configured origins', async () => {
    const res = await worker.fetch(new Request('http://w/api/health', { headers: { Origin: 'https://evil.example' } }), env);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://game.example');
    const ok = await worker.fetch(new Request('http://w/api/health', { headers: { Origin: 'https://game.example' } }), env);
    expect(ok.headers.get('Access-Control-Allow-Origin')).toBe('https://game.example');
    expect(((await ok.json()) as any).locked).toBe(true);
  });

  it('refuses malformed session requests before calling OpenAI', async () => {
    const res = await post('/api/session', { caseId: 'case_001', characterId: 's_001', mode: 'interrogation', sdp: 'nope' }, { 'X-Noir-Key': 'letmein' });
    expect(res.status).toBe(400);
  });
});

describe('deployment config', () => {
  // Two Wrangler configs exist so a deploy works from the repository root or
  // from worker/. They must not drift apart.
  const load = (path: string) => {
    const text = readFileSync(new URL(path, import.meta.url), 'utf8');
    const withoutComments = text.split('\n').filter((line) => !line.trim().startsWith('//')).join('\n');
    return JSON.parse(withoutComments) as Record<string, unknown>;
  };

  it('keeps the root and worker Wrangler configs identical apart from the entry path', () => {
    const inner = load('../wrangler.jsonc');
    const outer = load('../../wrangler.jsonc');
    expect(inner.main).toBe('src/index.ts');
    expect(outer.main).toBe('worker/src/index.ts');
    expect({ ...outer, main: null }).toEqual({ ...inner, main: null });
  });
});
