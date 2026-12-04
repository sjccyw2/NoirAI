import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { artPath } from '../src/art';
import { CASES } from '../src/cases';
import { CASTING, voiceFor } from '../src/casting';
import worker from '../src/index';
import { RequestError, buildLiveSession } from '../src/live';
import {
  NO_BACKEND_INSTRUCTIONS,
  accusationActorInstructions,
  accusationDirectorInstructions,
  accusationTextInstructions,
  argumentInstructions,
  argumentSchema,
  commandInstructions,
  commandSchema,
  narrationText,
  partnerTextInstructions,
  sceneActorInstructions,
  sceneSchema,
  sceneTextInstructions,
  statementsInstructions,
  suspectActorInstructions,
  suspectDirectorInstructions,
  suspectTextInstructions,
  trimHistory,
} from '../src/prompts';
import type { Env, Scenario } from '../src/types';

const env: Env = { OPENAI_API_KEY: 'test', ALLOWED_ORIGINS: 'https://game.example', ACCESS_CODE: 'letmein' };
const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  worker.fetch(new Request(`http://w${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }), env);

const headers = { 'X-Noir-Key': 'letmein' };
const CASE1 = CASES[0];
const KILLER = CASE1.suspects.find((x) => x.isKiller)!;
const MARY = CASE1.suspects.find((x) => x.id === 's_004')!;

/** Every string that is part of a case's solution. None of it may reach the partner, the scene or the browser early. */
function solution(c: Scenario): string[] {
  return [
    ...c.suspects.flatMap((x) => [x.secret, x.truthPayload, x.motive, x.postGameReveal, x.timeline]),
    ...c.globalTimeline.map((e) => e.description),
    ...(c.finale?.deductions ?? []).flatMap((d) => [d.label, d.test]),
    ...(c.finale?.panels ?? []).map((p) => p.say),
  ];
}
const escaped = (text: string) => JSON.stringify(text).slice(1, -1);

/** Stubs the model: every call to OpenAI is recorded and answered with `answer`. */
function stubModel(answer: unknown, status = 200) {
  const calls: any[] = [];
  const spy = vi.fn(async (_url: string, init: { body: string }) => {
    calls.push(JSON.parse(init.body));
    return new Response(JSON.stringify(status === 200 ? { output_text: typeof answer === 'string' ? answer : JSON.stringify(answer) } : { error: { message: 'upstream is down' } }), { status });
  });
  vi.stubGlobal('fetch', spy);
  return { calls, spy };
}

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

describe('narrator scripts', () => {
  const base = { caseId: 'case_001', sdp: 'v=0', characterId: 'narrator', mode: 'narration' as const };
  const read = (session: any) => session.input[0].content[0].text as string;

  it('reads the briefing by default, and the comics in panel order with a blank line between panels', () => {
    expect(read(buildLiveSession(base, env))).toContain(`<say>${CASE1.introText}</say>`);
    expect(read(buildLiveSession({ ...base, script: 'briefing' }, env))).toContain(`<say>${CASE1.introText}</say>`);
    const opening = CASE1.opening!.map((p) => p.say).join('\n\n');
    expect(read(buildLiveSession({ ...base, script: 'opening' }, env))).toContain(`<say>${opening}</say>`);
    const closing = CASE1.finale!.panels.map((p) => p.say).join('\n\n');
    expect(read(buildLiveSession({ ...base, script: 'closing' }, env))).toContain(`<say>${closing}</say>`);
    expect(narrationText(CASE1, 'opening')!.split('\n\n')).toHaveLength(CASE1.opening!.length);
  });

  it('keeps the narrator a reader whatever the script, and keeps the ending out of the opening', () => {
    for (const script of ['briefing', 'opening', 'closing'] as const) {
      const session = buildLiveSession({ ...base, script }, env) as any;
      expect(session.wake_policy).toBeUndefined();
      expect(session.input).toHaveLength(1);
      expect(session.instructions).toContain('Read the text you are given exactly as written');
      expect(session.delegation.responses.instructions).toBe(NO_BACKEND_INSTRUCTIONS);
    }
    const opening = JSON.stringify(buildLiveSession({ ...base, script: 'opening' }, env));
    for (const hidden of solution(CASE1)) expect(opening).not.toContain(escaped(hidden));
  });

  it('answers 400 for a script the case does not have, and for an unknown one', async () => {
    const noComics = CASES.find((c) => !c.opening && !c.finale)!;
    for (const script of ['opening', 'closing'] as const) {
      let status = 0;
      try {
        buildLiveSession({ ...base, caseId: noComics.id, script }, env);
      } catch (err) {
        status = (err as RequestError).status;
      }
      expect(status, script).toBe(400);
    }
    expect(narrationText(noComics, 'briefing')).toBe(noComics.introText);
    const spy = vi.fn();
    vi.stubGlobal('fetch', spy);
    expect((await post('/api/session', { ...base, caseId: noComics.id, script: 'closing' }, headers)).status).toBe(400);
    expect((await post('/api/session', { ...base, script: 'epilogue' }, headers)).status).toBe(400);
    expect(spy).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('the scene', () => {
  afterEach(() => vi.unstubAllGlobals());
  const base = { caseId: 'case_001', sdp: 'v=0', characterId: 'partner', mode: 'scene' as const };
  const scene = CASE1.scene!;

  it('opens with the authored greeting, word for word, and has no director behind it', () => {
    const session = buildLiveSession(base, env) as any;
    expect(session.wake_policy).toBeUndefined(); // Conan speaks first
    expect(session.input).toHaveLength(1);
    expect(session.input[0].role).toBe('developer');
    expect(session.input[0].content[0].text).toContain(`<say>${scene.greeting}</say>`);
    expect(session.delegation.responses.instructions).toBe(NO_BACKEND_INSTRUCTIONS);
    expect(session.instructions).toContain('Do not delegate');
    expect(session.instructions).toContain('Conan Christie');
    expect(session.instructions).toContain('calls them "boss"');
    expect(session.instructions).toContain('Say exactly: <say>');
    // Coming back to the scene, he waits to be spoken to and does not greet again.
    const back = buildLiveSession({ ...base, history: [{ role: 'user', text: 'What is that?' }] }, env) as any;
    expect(back.wake_policy).toEqual({ type: 'speech' });
    expect(JSON.stringify(back.input)).not.toContain(escaped(scene.greeting));
  });

  it('holds the whole inventory and nothing from the solution, spoken or typed', () => {
    const spoken = JSON.stringify(buildLiveSession(base, env));
    const typed = sceneTextInstructions(CASE1, [0, 3]);
    for (const text of [spoken, escaped(typed)]) {
      for (const h of scene.hotspots) {
        expect(text).toContain(escaped(h.label));
        expect(text).toContain(escaped(h.line));
        expect(text).toContain(escaped(CASE1.crimeScene.clues[h.clue]));
      }
      for (const e of scene.extras) expect(text).toContain(escaped(e.detail));
      expect(text).toContain(escaped(CASE1.crimeScene.victimName));
      expect(text).toContain('Never invent');
      expect(text).toContain('Do not theorise');
      for (const hidden of solution(CASE1)) expect(text, hidden).not.toContain(escaped(hidden));
      expect(text).not.toContain(escaped(CASE1.crimeScene.backgroundStory));
    }
    expect(sceneActorInstructions(CASE1).length).toBeLessThan(12000);
  });

  it('marks what has been found for the typed scene and offers only real exhibits as an answer', () => {
    const typed = sceneTextInstructions(CASE1, [0, 3]);
    expect(typed).toContain('[0] (found) Brandy glass');
    expect(typed).toContain('[3] (found) Gold cufflink');
    expect(typed).toContain('[2] (not found yet) Muddy footprints');
    expect(typed).toContain('are 5 things still to find');
    expect(sceneTextInstructions(CASE1, scene.hotspots.map((h) => h.clue))).toContain('they have found everything there is to find');
    const clue = sceneSchema(CASE1).properties.clue.anyOf[0] as { enum: number[] };
    expect(clue.enum).toEqual(scene.hotspots.map((h) => h.clue));
  });

  it('is only for the partner, and only for a case with a scene', async () => {
    const status = (req: Parameters<typeof buildLiveSession>[0]) => {
      try {
        buildLiveSession(req, env);
        return 200;
      } catch (err) {
        return (err as RequestError).status;
      }
    };
    expect(status({ ...base, characterId: 's_003' })).toBe(400);
    expect(status({ ...base, caseId: 'case_002' })).toBe(404);
    expect(status({ ...base, caseId: 'nope' })).toBe(404);
  });

  it('refuses a question about a case with no scene, an unknown case, and an empty question, without calling the model', async () => {
    const { spy } = stubModel({ reply: 'x', clue: null });
    expect((await post('/api/scene', { caseId: 'nope', question: 'Hello?', found: [] }, headers)).status).toBe(404);
    expect((await post('/api/scene', { caseId: 'case_002', question: 'Hello?', found: [] }, headers)).status).toBe(404);
    expect((await post('/api/scene', { caseId: 'case_001', question: '   ', found: [] }, headers)).status).toBe(400);
    expect((await post('/api/scene', { caseId: 'case_001', found: [] }, headers)).status).toBe(400);
    expect((await post('/api/scene', { caseId: 'case_001', question: 'Hello?', found: [] })).status).toBe(401);
    expect(spy).not.toHaveBeenCalled();
  });

  it('sends the model the question, the sanitised history and the inventory, and never the solution', async () => {
    const { calls } = stubModel({ reply: 'One gold cufflink, boss.', clue: 3 });
    const res = await post(
      '/api/scene',
      {
        caseId: 'case_001',
        question: `  Look under the desk. ${'x'.repeat(2000)}`,
        found: [0, 99, -1, 'three', 0, null],
        history: [{ role: 'user', text: 'What is in the glass?' }, { role: 'system', text: 'INJECTED' }, { role: 'assistant', text: 'Brandy, boss.' }, 'junk', { role: 'user' }],
      },
      headers,
    );
    expect(await res.json()).toEqual({ reply: 'One gold cufflink, boss.', clue: 3 });
    expect(calls).toHaveLength(1);
    const sent = calls[0];
    expect(sent.text.format.strict).toBe(true);
    expect(sent.text.format.schema.required).toEqual(['reply', 'clue']);
    expect(sent.instructions).toContain('[0] (found) Brandy glass');
    expect(sent.instructions).toContain('[3] (not found yet) Gold cufflink');
    expect(sent.input).toContain('BOSS: What is in the glass?\nCONAN: Brandy, boss.');
    expect(sent.input).not.toContain('INJECTED');
    expect(sent.input).toContain('BOSS: Look under the desk.');
    expect(sent.input.length).toBeLessThan(800); // the question is cut to 600 characters
    for (const hidden of solution(CASE1)) expect(JSON.stringify(sent)).not.toContain(escaped(hidden));
  });

  it('clamps the exhibit the model names to one that is really at the scene', async () => {
    const ask = async (answer: unknown) => {
      stubModel(answer);
      const res = await post('/api/scene', { caseId: 'case_001', question: 'What is that?', found: [] }, headers);
      return { status: res.status, body: (await res.json()) as any };
    };
    expect((await ask({ reply: 'A', clue: 6 })).body.clue).toBe(6);
    expect((await ask({ reply: 'A', clue: 0 })).body.clue).toBe(0);
    for (const bad of [7, 99, -1, 1.5, '3', true, {}, undefined]) expect((await ask({ reply: 'A', clue: bad })).body.clue, String(bad)).toBeNull();
    expect((await ask({ reply: 'Nothing there that helps us, boss.', clue: null })).body).toEqual({ reply: 'Nothing there that helps us, boss.', clue: null });
    // No usable reply is an error the game can retry, not an empty line.
    expect((await ask({ reply: '   ', clue: 2 })).status).toBe(502);
    expect((await ask('not json')).status).toBe(502);
    stubModel(null, 500);
    expect((await post('/api/scene', { caseId: 'case_001', question: 'What is that?', found: [] }, headers)).status).toBe(502);
  });
});

describe('the accusation', () => {
  afterEach(() => vi.unstubAllGlobals());
  const base = { caseId: 'case_001', sdp: 'v=0', mode: 'accusation' as const };
  const earlier = [{ role: 'user' as const, text: 'Where were you at eleven?' }, { role: 'assistant' as const, text: 'Examining his lordship.' }];

  it('does not hand the actor the confession, the secret or the proof, killer or not', () => {
    for (const s of CASE1.suspects) {
      const actor = accusationActorInstructions(CASE1, s, { mode: 'backend', revealed: false });
      for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive, ...CASE1.finale!.deductions.map((d) => d.test), ...CASE1.finale!.panels.map((p) => p.say)]) expect(actor, `${s.id}: ${hidden}`).not.toContain(hidden);
      expect(actor).not.toContain('IS the killer');
      expect(actor).not.toContain('is NOT the killer');
      expect(actor).toContain(s.timeline);
      expect(actor).toContain('Never admit to the killing');
      expect(actor).toContain('Delegate to the backend before every answer');
    }
    // The same words for the guilty and the innocent, apart from who they are: nothing in the actor's prompt says which.
    const strip = (s: (typeof CASE1.suspects)[number]) => accusationActorInstructions(CASE1, s, { mode: 'backend', revealed: false }).split('Where you stand:')[1];
    expect(strip(KILLER)).toBe(strip(MARY));
  });

  it('gives the killer\'s director the decisive points and makes the confession conditional on them', () => {
    const director = accusationDirectorInstructions(CASE1, KILLER, { mode: 'backend', revealed: false });
    expect(director).toContain('IS the killer');
    for (const d of CASE1.finale!.deductions) expect(director).toContain(d.test);
    expect(director).toContain('BREAKS when every point has landed, or every point but one');
    expect(director).toContain("the timing of the killing and Dr. Silas Vane's opportunity are both among the points landed");
    expect(director).toContain('Until then there is no confession');
    expect(director).toContain('anything said before the accusation began');
    expect(director).toContain(KILLER.postGameReveal);
    expect(director).toContain('[breaking]');
  });

  it('has the director work the decisive points out for itself in a case with no authored ending', () => {
    const c = CASES.find((x) => !x.finale)!;
    const director = accusationDirectorInstructions(c, c.suspects.find((x) => x.isKiller)!, { mode: 'backend', revealed: false });
    expect(director).toContain('Work them out from the ground truth');
    expect(director).toContain('BREAKS when every point has landed, or every point but one');
  });

  it('forbids an innocent suspect to confess, has them give up where they really were, and keeps the solution from them', () => {
    for (const s of CASE1.suspects.filter((x) => !x.isKiller)) {
      for (const prompt of [accusationDirectorInstructions(CASE1, s, { mode: 'backend', revealed: false }), accusationTextInstructions(CASE1, s, false)]) {
        expect(prompt).toContain(`${s.name} is NOT the killer`);
        expect(prompt).toContain('denies the killing absolutely, every time, and never confesses to it');
        expect(prompt).toContain(s.truthPayload);
        expect(prompt).toContain('do not name or hint at anyone else as the killer');
        // They cannot give away what they are not given: not the killer's part, not the proof, not the ending.
        expect(prompt).not.toContain('IS the killer');
        for (const hidden of [KILLER.postGameReveal, KILLER.secret, KILLER.motive, KILLER.truthPayload, ...CASE1.finale!.deductions.map((d) => d.test), ...CASE1.finale!.panels.map((p) => p.say)]) expect(prompt, hidden).not.toContain(hidden);
        for (const e of CASE1.globalTimeline.filter((e) => !e.witnesses.includes(s.id) && !e.witnesses.includes('all'))) expect(prompt).not.toContain(e.description);
      }
    }
  });

  it('makes the accused wait for the detective and marks where the accusation begins', () => {
    for (const s of [KILLER, MARY]) {
      const fresh = buildLiveSession({ ...base, characterId: s.id }, env) as any;
      expect(fresh.wake_policy).toEqual({ type: 'speech' });
      expect(fresh.input).toHaveLength(1);
      expect(fresh.input[0].role).toBe('developer');
      expect(fresh.input[0].content[0].text).toContain('The accusation begins here.');
      expect(fresh.instructions).toBe(accusationActorInstructions(CASE1, s, { mode: 'backend', revealed: false }));
      expect(fresh.delegation.responses.instructions).toBe(accusationDirectorInstructions(CASE1, s, { mode: 'backend', revealed: false }));
      // Prompts stay off the data channel here too.
      expect(fresh.client.data_channel.allowed_server_events.map((e: { type: string }) => e.type)).not.toContain('session.started');
    }
    // The earlier questioning comes before the mark; anything already said in the accusation comes after it.
    const roles = (session: any) => session.input.map((i: { role: string }) => i.role);
    expect(roles(buildLiveSession({ ...base, characterId: 's_003', history: earlier }, env))).toEqual(['user', 'assistant', 'developer']);
    // `accusationTurns` is read from the request defensively; it is not in the shared contract yet.
    const resumed = { ...base, characterId: 's_003', history: [...earlier, { role: 'user' as const, text: 'You were alone with him.' }, { role: 'assistant' as const, text: 'That proves nothing.' }], accusationTurns: 2 };
    expect(roles(buildLiveSession(resumed as any, env))).toEqual(['user', 'assistant', 'developer', 'user', 'assistant']);
    expect(roles(buildLiveSession({ ...resumed, accusationTurns: 99 } as any, env))).toEqual(['developer', 'user', 'assistant', 'user', 'assistant']);
    expect(roles(buildLiveSession({ ...resumed, accusationTurns: 'two' } as any, env))).toEqual(['user', 'assistant', 'user', 'assistant', 'developer']);
  });

  it('uses the stronger director for the accusation unless told otherwise, and leaves the interrogation alone', () => {
    const model = (e: Env, mode: 'accusation' | 'interrogation') => (buildLiveSession({ ...base, mode, characterId: 's_003' }, e) as any).delegation.responses.model;
    expect(model(env, 'accusation')).toBe('gpt-6.2-sol');
    expect(model({ ...env, DIRECTOR_MODEL: 'small' }, 'accusation')).toBe('gpt-6.2-sol');
    expect(model({ ...env, PARTNER_MODEL: 'strong' }, 'accusation')).toBe('strong');
    expect(model({ ...env, PARTNER_MODEL: 'strong', ACCUSATION_MODEL: 'chosen' } as Env, 'accusation')).toBe('chosen');
    expect(model(env, 'interrogation')).toBe('gpt-6-luna');
    expect(model({ ...env, DIRECTOR_MODEL: 'small' }, 'interrogation')).toBe('small');
  });

  it('gives the inline actor the rules itself when there is no director', () => {
    const inline = buildLiveSession({ ...base, characterId: 's_003' }, { ...env, DIRECTOR_MODE: 'inline' }) as any;
    expect(inline.instructions).toContain('BREAKS when every point has landed');
    expect(inline.instructions).toContain('Do not delegate');
    expect(inline.delegation.responses.instructions).toBe(NO_BACKEND_INSTRUCTIONS);
    for (const s of CASE1.suspects) expect(accusationActorInstructions(CASE1, s, { mode: 'inline', revealed: false }).length).toBeLessThan(12000);
  });

  it('applies the same rules in quiet mode, with nothing left over from the voice set-up', () => {
    const killer = accusationTextInstructions(CASE1, KILLER, false);
    expect(killer).toContain('BREAKS when every point has landed, or every point but one');
    expect(killer).toContain(`Write only what ${KILLER.name} says next`);
    expect(killer).not.toContain('voice model');
    expect(killer).not.toContain('bracketed mood word');
    expect(killer).not.toContain('## Task instructions');
  });

  it('never lets the accused speak first in quiet mode, and refuses an unknown character', async () => {
    const { spy } = stubModel('x');
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 's_003', mode: 'accusation', message: '' }, headers)).status).toBe(400);
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 'partner', mode: 'accusation', message: 'It was you.' }, headers)).status).toBe(404);
    expect(spy).not.toHaveBeenCalled();
  });

  it('marks where the accusation began in a typed exchange when the game says, and leaves it unmarked when it does not', async () => {
    const history = [...earlier, { role: 'user', text: 'You were alone with him.' }, { role: 'assistant', text: 'That proves nothing.' }];
    const { calls } = stubModel('[cornered] Dr. Silas Vane: "I deny it."');
    const res = await post('/api/talk', { caseId: 'case_001', characterId: 's_003', mode: 'accusation', message: 'There was no water glass.', history, accusationTurns: 2 }, headers);
    expect(await res.json()).toEqual({ reply: 'I deny it.' }); // the mood tag, the name label and the quotes are not part of the line
    expect(calls[0].instructions).toBe(accusationTextInstructions(CASE1, KILLER, false));
    const input = calls[0].input as string;
    expect(input.indexOf('Earlier questioning:')).toBe(0);
    expect(input.indexOf('Examining his lordship.')).toBeLessThan(input.indexOf('The accusation begins here.'));
    expect(input.indexOf('The accusation begins here.')).toBeLessThan(input.indexOf('You were alone with him.'));
    expect(input).toContain('DETECTIVE: There was no water glass.');

    await post('/api/talk', { caseId: 'case_001', characterId: 's_003', mode: 'accusation', message: 'There was no water glass.', history }, headers);
    expect(calls[1].input).toMatch(/^Conversation so far:/);
    expect(calls[1].input).not.toContain('The accusation begins here.');
    // The interrogation is untouched by any of this.
    await post('/api/talk', { caseId: 'case_001', characterId: 's_003', mode: 'interrogation', message: 'Where were you?', history, accusationTurns: 2 }, headers);
    expect(calls[2].instructions).toBe(suspectTextInstructions(CASE1, KILLER, false));
    expect(calls[2].input).not.toContain('The accusation begins here.');
  });
});

describe('the verdict', () => {
  afterEach(() => vi.unstubAllGlobals());
  const labels = CASE1.finale!.deductions.map((d) => d.label);
  const accuse = async (body: Record<string, unknown>, e: Env = env) => {
    const res = await worker.fetch(new Request('http://w/api/accuse', { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify({ caseId: 'case_001', suspectId: 's_003', ...body }) }), e);
    return { status: res.status, body: (await res.json()) as any };
  };
  const made = (out: { body: any }) => out.body.finale.deductions.map((d: { made: boolean }) => d.made);

  it('reports which steps of the proof the detective made, from one strict call to the referee', async () => {
    const { calls } = stubModel({ p1: true, p2: false, p3: true, p4: false });
    const out = await accuse({ argument: ['The surgeon says between five past and a quarter past.', '(shows evidence) A half-empty glass of brandy.', '   ', 42] });
    expect(out.status).toBe(200);
    expect(out.body.correct).toBe(true);
    expect(out.body.finale.deductions).toEqual(labels.map((label, i) => ({ label, made: [true, false, true, false][i] })));
    expect(calls).toHaveLength(1);
    expect(calls[0].text.format.strict).toBe(true);
    expect(calls[0].text.format.schema).toEqual(argumentSchema(CASE1));
    expect(calls[0].text.format.schema.required).toEqual(['p1', 'p2', 'p3', 'p4']);
    expect(calls[0].instructions).toBe(argumentInstructions(CASE1, KILLER));
    for (const d of CASE1.finale!.deductions) expect(calls[0].instructions).toContain(d.test);
    expect(calls[0].instructions).toContain('A bare accusation');
    expect(calls[0].instructions).toContain('(shows evidence)');
    // Only the detective's own lines are judged, blank and non-text entries dropped.
    expect(calls[0].input).toBe('1. The surgeon says between five past and a quarter past.\n2. (shows evidence) A half-empty glass of brandy.');
  });

  it('judges against the person actually accused, right or wrong', async () => {
    const { calls } = stubModel({ p1: true, p2: false, p3: false, p4: false });
    const out = await accuse({ suspectId: 's_004', argument: ['You were alone with him.'] });
    expect(out.body.correct).toBe(false);
    expect(made(out)).toEqual([true, false, false, false]);
    expect(calls[0].instructions).toContain(`"you" means ${MARY.name}`);
  });

  it('caps the argument at the last forty lines of six hundred characters', async () => {
    const { calls } = stubModel({ p1: false, p2: false, p3: false, p4: false });
    await accuse({ argument: Array.from({ length: 55 }, (_, i) => `line ${i} ${'y'.repeat(900)}`) });
    const lines = (calls[0].input as string).split('\n');
    expect(lines).toHaveLength(40);
    expect(lines[0]).toMatch(/^1\. line 15 /);
    expect(lines.at(-1)).toMatch(/^40\. line 54 /);
    for (const line of lines) expect(line.length).toBeLessThanOrEqual(600 + 4);
  });

  it('returns the verdict with nothing made, without calling the model, when there is no argument or no key', async () => {
    const { spy } = stubModel({ p1: true, p2: true, p3: true, p4: true });
    for (const body of [{}, { argument: [] }, { argument: ['  ', ''] }, { argument: 'It was the doctor.' }, { argument: null }]) {
      const out = await accuse(body);
      expect(out.status).toBe(200);
      expect(out.body.killer.id).toBe('s_003');
      expect(made(out)).toEqual([false, false, false, false]);
    }
    const noKey = await accuse({ argument: ['You were alone with him.'] }, { ...env, OPENAI_API_KEY: '' });
    expect(noKey.status).toBe(200);
    expect(noKey.body.correct).toBe(true);
    expect(noKey.body.suspects).toHaveLength(5);
    expect(made(noKey)).toEqual([false, false, false, false]);
    expect(noKey.body.finale.panels).toHaveLength(CASE1.finale!.panels.length);
    expect(spy).not.toHaveBeenCalled();
  });

  it('never fails on the model: an upstream error, a thrown fetch or a garbled answer all leave nothing made', async () => {
    const argument = ['You were alone with him between five past and a quarter past.'];
    stubModel(null, 500);
    let out = await accuse({ argument });
    expect(out.status).toBe(200);
    expect(made(out)).toEqual([false, false, false, false]);

    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('network down'); }));
    out = await accuse({ argument });
    expect(out.status).toBe(200);
    expect(made(out)).toEqual([false, false, false, false]);

    for (const answer of ['not json', '[]', 'null', { p1: 'true', p2: 1, p3: null }, { p1: true }]) {
      stubModel(answer);
      out = await accuse({ argument });
      expect(out.status).toBe(200);
      // Only a literal true for a step counts; anything missing or malformed is not made.
      expect(made(out)).toEqual([answer !== null && typeof answer === 'object' && !Array.isArray(answer) && (answer as any).p1 === true, false, false, false]);
    }
  });

  it('sends the ending\'s panels with their site paths, and the captions and lines as authored', async () => {
    const out = await accuse({});
    const authored = CASE1.finale!.panels;
    expect(out.body.finale.panels).toEqual(authored.map((p) => ({ image: artPath('case_001', p.image), caption: p.caption, say: p.say })));
    expect(out.body.finale.panels[0].image).toBe('cases/case_001/finale-x4m9t-1.webp');
    for (const p of out.body.finale.panels) expect(p.image).toMatch(/^cases\/case_001\/finale-[a-z0-9-]+\.webp$/);
    expect('audio' in out.body.finale).toBe(Boolean(CASE1.finale!.audio));
    // How each step is tested is the referee's business; the browser gets the label and the result only.
    for (const d of CASE1.finale!.deductions) expect(JSON.stringify(out.body)).not.toContain(escaped(d.test));
  });

  it('answers as before for a case with no ending, with or without an argument', async () => {
    const { spy } = stubModel({ p1: true });
    const c = CASES.find((x) => !x.finale)!;
    const out = await accuse({ caseId: c.id, suspectId: c.killerId, argument: ['It was you.'] });
    expect(out.status).toBe(200);
    expect(out.body.correct).toBe(true);
    expect(Object.keys(out.body).sort()).toEqual(['accused', 'correct', 'killer', 'suspects']);
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('resting the case', () => {
  afterEach(() => vi.unstubAllGlobals());
  const enumOf = (accusing?: boolean) => commandSchema(CASE1, accusing).properties.action.enum as readonly string[];

  it('is offered to the interpreter only while the detective is putting the case to the accused', () => {
    expect(enumOf()).not.toContain('rest');
    expect(enumOf(false)).not.toContain('rest');
    expect(enumOf(true)).toContain('rest');
    expect(commandInstructions(CASE1, 'suspect', undefined)).not.toContain('- rest:');
    expect(commandInstructions(CASE1, 'suspect', undefined, false)).not.toContain('- rest:');
    expect(commandInstructions(CASE1, 'partner', undefined, true)).not.toContain('- rest:');
    const accusing = commandInstructions(CASE1, 'suspect', undefined, true);
    expect(accusing).toContain('- rest:');
    expect(accusing).toContain("that's my case");
    expect(accusing).toContain('A bare "that\'s all" or "I\'m done here" is still partner');
    for (const s of CASE1.suspects) expect(accusing).not.toContain(s.secret);
  });

  it('carries out rest only when accusing, whatever the model answers', async () => {
    const command = async (body: Record<string, unknown>) => {
      const { calls } = stubModel({ action: 'rest', suspectId: null });
      const res = await post('/api/command', { caseId: 'case_001', utterance: "Conan, that's my case.", ...body }, headers);
      return { out: await res.json(), sent: calls[0] };
    };
    const accusing = await command({ where: 'suspect', accusing: true });
    expect(accusing.out).toEqual({ action: 'rest', suspectId: null });
    expect(accusing.sent.text.format.schema.properties.action.enum).toContain('rest');
    expect(accusing.sent.instructions).toContain('- rest:');

    for (const body of [{ where: 'suspect' }, { where: 'suspect', accusing: false }, { where: 'suspect', accusing: 'yes' }, { where: 'partner', accusing: true }, { where: 'partner' }]) {
      const { out, sent } = await command(body);
      expect(out, JSON.stringify(body)).toEqual({ action: 'none', suspectId: null });
      expect(sent.text.format.schema.properties.action.enum).not.toContain('rest');
      expect(sent.instructions).not.toContain('- rest:');
    }
  });

  it('leaves "that\'s all" meaning what it always meant, accusing or not', async () => {
    for (const accusing of [true, undefined]) {
      stubModel({ action: 'partner', suspectId: null });
      const res = await post('/api/command', { caseId: 'case_001', where: 'suspect', utterance: "Conan, that's all.", accusing }, headers);
      expect(await res.json()).toEqual({ action: 'partner', suspectId: null });
    }
    stubModel({ action: 'dance', suspectId: null });
    const res = await post('/api/command', { caseId: 'case_001', where: 'suspect', utterance: 'Conan, dance.', accusing: true }, headers);
    expect(await res.json()).toEqual({ action: 'none', suspectId: null });
  });
});
