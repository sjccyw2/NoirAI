import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CASES } from '../src/cases';
import { CASTING, voiceFor } from '../src/casting';
import worker from '../src/index';
import { buildLiveSession } from '../src/live';
import {
  commandInstructions,
  commandSchema,
  partnerTextInstructions,
  statementsInstructions,
  suspectActorInstructions,
  suspectDirectorInstructions,
  suspectTextInstructions,
  trimHistory,
} from '../src/prompts';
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

describe('quiet mode and commands', () => {
  it('gives the typed suspect the same rules as the spoken one', () => {
    for (const c of CASES) {
      for (const s of c.suspects) {
        const text = suspectTextInstructions(c, s, false);
        expect(text, `${c.id}/${s.id}`).toContain(s.truthPayload);
        expect(text).toContain('The detective must EARN the secret');
        expect(text).toContain(`Write only what ${s.name} says next`);
        // Nothing left over from the voice set-up.
        expect(text).not.toContain('voice model');
        expect(text).not.toContain('bracketed mood word');
      }
    }
  });

  it('never gives the typed partner the solution', () => {
    for (const c of CASES) {
      const text = partnerTextInstructions(c, { conversations: {}, pins: [], secretsFound: c.suspects.map((s) => s.id) });
      expect(text).toContain('Conan Christie');
      for (const s of c.suspects) for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive, s.timeline]) expect(text, `${c.id}/${s.id}`).not.toContain(hidden);
    }
  });

  it('only lets a command name people in the case, and never leaks the solution into the interpreter', () => {
    const c = CASES[0];
    expect((commandSchema(c).properties.suspectId.anyOf[0] as { enum: string[] }).enum).toEqual(c.suspects.map((s) => s.id));
    const text = commandInstructions(c, 'suspect', { accuse: 's_003' });
    expect(text).toContain('Dr. Silas Vane');
    for (const s of c.suspects) expect(text).not.toContain(s.secret);
  });

  it('refuses a typed exchange with nothing in it, and an unknown character', async () => {
    const headers = { 'X-Noir-Key': 'letmein' };
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 's_001', mode: 'interrogation', message: '' }, headers)).status).toBe(400);
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 'nobody', mode: 'interrogation', message: 'Hello' }, headers)).status).toBe(404);
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 's_001', mode: 'confession', message: '' }, headers)).status).toBe(400);
  });

  it('treats an empty remark as no command without calling the model', async () => {
    const res = await post('/api/command', { caseId: 'case_001', where: 'partner', utterance: '   ' }, { 'X-Noir-Key': 'letmein' });
    expect(await res.json()).toEqual({ action: 'none', suspectId: null });
  });
});

describe('statements board', () => {
  afterEach(() => vi.unstubAllGlobals());
  const headers = { 'X-Noir-Key': 'letmein' };
  const talk = { s_002: [{ role: 'user', text: 'Where were you?' }, { role: 'assistant', text: 'In the cargo hold until midnight, alone.' }] };

  it('is written from the interviews and the public file only, never the solution', () => {
    for (const c of CASES) {
      const text = statementsInstructions(c, { [c.suspects[0].id]: [{ role: 'assistant', text: 'I was at home.' }] });
      expect(text).toContain('I was at home.');
      for (const s of c.suspects) for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive, s.timeline]) expect(text, `${c.id}/${s.id}`).not.toContain(hidden);
    }
  });

  it('returns nothing, without calling the model, until a suspect has spoken', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const res = await post('/api/statements', { caseId: 'case_001', conversations: { s_002: [{ role: 'user', text: 'Hello?' }] } }, headers);
    expect(await res.json()).toEqual({ statements: [], conflicts: [] });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('drops entries for people who have not spoken, quotes nobody said, and conflicts that point nowhere', async () => {
    const answer = {
      statements: [
        { suspectId: 's_002', when: 'until midnight', minute: 1440, claim: 'Says he was alone in the cargo hold until midnight.', quote: 'In the cargo hold until midnight, alone.' },
        { suspectId: 's_004', when: '11 PM', minute: 1380, claim: 'Says she was in the sleeper cabin.', quote: 'I was in the cabin.' }, // never questioned
        { suspectId: 's_002', when: 'later', minute: null, claim: 'Says he saw nobody.', quote: 'I made this line up.' }, // not his words
      ],
      conflicts: [
        { a: 0, b: 1, exhibit: null, note: 'Points at an entry that was dropped.' },
        { a: 0, b: 2, exhibit: null, note: 'His two accounts differ.' },
        { a: 0, b: null, exhibit: 99, note: 'No such exhibit.' },
        { a: 2, b: null, exhibit: 1, note: 'Does not fit the glass.' },
      ],
    };
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ output_text: JSON.stringify(answer) }), { status: 200 })));
    const out = (await (await post('/api/statements', { caseId: 'case_001', conversations: talk }, headers)).json()) as { statements: { id: string; suspectId: string; quote: string }[]; conflicts: unknown[] };
    expect(out.statements.map((st) => [st.id, st.suspectId, st.quote])).toEqual([
      ['st1', 's_002', 'In the cargo hold until midnight, alone.'],
      ['st2', 's_002', ''],
    ]);
    expect(out.conflicts).toEqual([
      { a: 'st1', b: 'st2', exhibit: null, note: 'His two accounts differ.' },
      { a: 'st2', b: null, exhibit: 1, note: 'Does not fit the glass.' },
    ]);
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
    expect(partner.instructions).toContain('Conan Christie');
    expect(partner.instructions).toContain('Inverness cape');
    const returning = buildLiveSession({ ...base, characterId: 'partner', mode: 'partner', history: [{ role: 'user', text: 'Any ideas?' }] }, env) as any;
    expect(returning.wake_policy).toEqual({ type: 'speech' });
  });

  it('gives the partner the evidence in hand and never the solution', () => {
    for (const c of CASES) {
      const everyone = c.suspects.map((s) => s.id);
      // Even when the player has uncovered every secret, the server adds nothing from the answer key.
      const progress = { conversations: { [everyone[0]]: [{ role: 'user' as const, text: 'Where were you?' }, { role: 'assistant' as const, text: 'UNIQUE-STATEMENT-123' }] }, pins: [{ source: 'x', text: 'PINNED-456' }], secretsFound: everyone };
      const session = buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'partner', progress }, env) as any;
      const all = JSON.stringify(session);
      for (const s of c.suspects) {
        for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive, s.timeline]) expect(all, `${c.id}/${s.id}`).not.toContain(JSON.stringify(hidden).slice(1, -1));
      }
      for (const e of c.globalTimeline) if (!c.introText.includes(e.description) && !c.commonKnowledge.includes(e.description)) expect(all).not.toContain(JSON.stringify(e.description).slice(1, -1));
      const backend = session.delegation.responses.instructions as string;
      expect(backend).toContain('UNIQUE-STATEMENT-123');
      expect(backend).toContain('PINNED-456');
      expect(backend).toContain('You do NOT know the solution');
    }
  });

  it('sets the narrator up to read the briefing and nothing else', () => {
    for (const c of CASES) {
      const session = buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration' }, env) as any;
      expect(session.wake_policy, c.id).toBeUndefined(); // starts reading without waiting to be spoken to
      expect(session.input).toHaveLength(1);
      expect(session.input[0].content[0].text).toContain(`<say>${c.introText}</say>`);
      expect(session.instructions).toContain('Do not delegate');
      // The briefing is public text; nothing from the solution may ride along.
      for (const s of c.suspects) expect(JSON.stringify(session)).not.toContain(s.truthPayload);
    }
    expect(() => buildLiveSession({ ...base, characterId: 's_001', mode: 'narration' }, env)).toThrow();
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
