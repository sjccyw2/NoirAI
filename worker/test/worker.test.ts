import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { artPath } from '../src/art';
import { CASES, LAST_CASES, getCase } from '../src/cases';
import { CASTING, accentFor, voiceFor } from '../src/casting';
import worker from '../src/index';
import { RequestError, buildLiveSession } from '../src/live';
import {
  GATHERING_SCHEMA,
  NO_BACKEND_INSTRUCTIONS,
  commandInstructions,
  commandSchema,
  gatheringInstructions,
  lineActorInstructions,
  narrationText,
  partnerActorInstructions,
  partnerDirectorInstructions,
  partnerTextInstructions,
  scenesOf,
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

const headers = { 'X-Five-Liars-Key': 'letmein' };
const CASE1 = CASES[0];
const KILLER = CASE1.suspects.find((x) => x.isKiller)!;
const MARY = CASE1.suspects.find((x) => x.id === 's_004')!;

/** Every string that is part of a case's solution. None of it may reach the partner, the scene or the browser early. */
function solution(c: Scenario): string[] {
  return [
    ...c.suspects.flatMap((x) => [x.secret, x.truthPayload, x.motive, x.postGameReveal, x.timeline, x.playbook ?? '']),
    ...c.globalTimeline.map((e) => e.description),
    ...(c.finale?.panels ?? []).map((p) => p.say),
  ].filter(Boolean);
}
const escaped = (text: string) => JSON.stringify(text).slice(1, -1);

/**
 * A case with no opening, scene or closing comic, for as long as `run` takes.
 * Every real case has all three, so the paths for a case without them are
 * tested on a copy of one with the three taken out.
 */
async function withBareCase<T>(run: (c: Scenario) => T | Promise<T>): Promise<T> {
  const bare: Scenario = { ...CASES[1], id: 'case_bare', opening: undefined, scene: undefined, finale: undefined };
  CASES.push(bare);
  try {
    return await run(bare);
  } finally {
    CASES.splice(CASES.indexOf(bare), 1);
  }
}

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
  it('has twenty-three cases, each with five suspects, one killer and full casting', () => {
    expect(CASES).toHaveLength(23);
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
        // Worst case one token per character (the Chinese cases); English runs at about four characters a token.
        const room = CASTING[c.id].language === 'en' ? 40000 : 12000;
        expect(suspectActorInstructions(c, s, { mode: 'inline', revealed: false }).length, `${c.id}/${s.id}`).toBeLessThan(room);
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
    const headers = { 'X-Five-Liars-Key': 'letmein' };
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 's_001', mode: 'interrogation', message: '' }, headers)).status).toBe(400);
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 'nobody', mode: 'interrogation', message: 'Hello' }, headers)).status).toBe(404);
    expect((await post('/api/talk', { caseId: 'case_001', characterId: 's_001', mode: 'confession', message: '' }, headers)).status).toBe(400);
  });

  it('treats an empty remark as no command without calling the model', async () => {
    const res = await post('/api/command', { caseId: 'case_001', where: 'partner', utterance: '   ' }, { 'X-Five-Liars-Key': 'letmein' });
    expect(await res.json()).toEqual({ action: 'none', suspectId: null });
  });
});

describe('statements board', () => {
  afterEach(() => vi.unstubAllGlobals());
  const headers = { 'X-Five-Liars-Key': 'letmein' };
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

describe('the gathering', () => {
  afterEach(() => vi.unstubAllGlobals());
  const headers = { 'X-Five-Liars-Key': 'letmein' };
  const fresh = { cleared: [], accused: null, why: false, how: false };
  const director = (beat: Record<string, unknown>) => {
    const spy = vi.fn(async (_url: string, _init?: RequestInit) => new Response(JSON.stringify({ output_text: JSON.stringify({ addressed: null, lines: [], cleared: [], why: false, how: false, naming: null, breaks: false, ...beat }) }), { status: 200 }));
    vi.stubGlobal('fetch', spy);
    return spy;
  };
  const gather = async (state: unknown, event: unknown, found: string[] = []) => {
    const res = await post('/api/gathering', { caseId: 'case_001', transcript: [], found, state, event }, headers);
    return { status: res.status, body: (await res.json()) as any };
  };

  it('gives the stage director the truth, what was admitted in private, and the scene so far', () => {
    const c = CASES[0];
    const text = gatheringInstructions(c, ['s_002'], { ...fresh, cleared: ['s_002'] }, [{ speaker: 'detective', text: 'UNIQUE-SPEECH-1' }], { type: 'say', text: 'UNIQUE-SPEECH-2', to: 's_004' });
    expect(text).toContain('THE KILLER');
    expect(text).toContain('UNIQUE-SPEECH-1');
    expect(text).toContain('UNIQUE-SPEECH-2');
    expect(text.match(/admitted the secret to the detective in private: yes/g)).toHaveLength(1);
    expect(text).toContain('the killer does not confess in this beat');
  });

  it('scores a secret by what the detective said, not by who was given a line', async () => {
    const text = gatheringInstructions(CASES[0], [], fresh, [], { type: 'say', text: 'All four of you lied to me.', to: null });
    expect(text).toContain('Never hold someone back from cleared because they did not speak');
    // One speech that brings out four secrets: three people answer, and all four are cleared.
    const innocent = ['s_001', 's_002', 's_004', 's_005'];
    director({ cleared: innocent, lines: innocent.map((speaker) => ({ speaker, text: 'It is true.' })) });
    const out = await gather(fresh, { type: 'say', text: 'All four of you lied to me, and here is how.', to: null });
    expect(out.body.state.cleared).toEqual(innocent);
    expect(out.body.lines).toHaveLength(3);
  });

  it('counts what the detective establishes, never clears the killer, and never takes back a point', async () => {
    director({ cleared: ['s_002', 's_003', 'nobody'], how: true, addressed: 's_002', lines: [{ speaker: 's_002', text: '"All right. (sighs) It is true."' }, { speaker: 'detective', text: 'not a suspect' }] });
    const first = await gather(fresh, { type: 'say', text: 'You were in the linen closet.', to: null });
    expect(first.body.state).toEqual({ cleared: ['s_002'], accused: null, why: false, how: true, passed: [], tries: 0 });
    expect(first.body.lines).toEqual([{ speaker: 's_002', text: 'All right. It is true.' }]); // stage directions and quotation marks removed
    expect(first.body.spotlight).toBe('s_002');
    expect(first.body.outcome).toBe('continue');
    director({});
    const second = await gather(first.body.state, { type: 'say', text: 'Let me think.', to: null });
    expect(second.body.state).toEqual(first.body.state);
  });

  it('treats naming as a question to confirm: only Conan speaks, and nobody is accused yet', async () => {
    director({ naming: 's_003', lines: [{ speaker: 's_003', text: 'I confess.' }, { speaker: 'conan', text: 'Dr. Vane. Is that your accusation, boss?' }] });
    const out = await gather({ ...fresh, why: true, how: true }, { type: 'say', text: 'It was you, doctor.', to: null });
    expect(out.body.naming).toBe('s_003');
    expect(out.body.spotlight).toBe('s_003');
    expect(out.body.state.accused).toBeNull();
    expect(out.body.outcome).toBe('continue');
    expect(out.body.lines.map((l: { speaker: string }) => l.speaker)).toEqual(['conan']);
  });

  it('breaks the killer only when accused with both why and how, and collapses on an innocent', async () => {
    director({ breaks: true, why: true, how: true });
    expect((await gather(fresh, { type: 'accuse', suspectId: 's_003' })).body).toMatchObject({ outcome: 'continue', state: { accused: 's_003', why: false, how: false } }); // an accusation proves nothing by itself
    expect((await gather({ ...fresh, why: true }, { type: 'accuse', suspectId: 's_003' })).body.outcome).toBe('continue');
    expect((await gather({ ...fresh, why: true, how: true }, { type: 'accuse', suspectId: 's_003' })).body.outcome).toBe('broken');
    expect((await gather({ ...fresh, why: true, how: true }, { type: 'accuse', suspectId: 's_004' })).body.outcome).toBe('wrong');
    director({ how: true });
    expect((await gather({ ...fresh, accused: 's_003', why: true }, { type: 'say', text: 'The cyanide went in the brandy at eleven.', to: 's_003' })).body.outcome).toBe('broken');
    director({});
    expect((await gather({ ...fresh, accused: 's_003' }, { type: 'close' })).body.outcome).toBe('unproven');
  });

  it('has Conan ask for how and then why once the killer is accused, a couple of tries each, and closes the case either way', async () => {
    const accused = { ...fresh, accused: 's_003' };
    const say = (state: unknown) => gather(state, { type: 'say', text: 'Something or other.', to: 's_003' });
    // The questions are put to the director in order, and it is told which try this is.
    const c = CASES[0];
    const ask = (state: Record<string, unknown>) => gatheringInstructions(c, [], { ...fresh, ...state } as never, [], { type: 'say', text: 'X', to: 's_003' });
    expect(gatheringInstructions(c, [], fresh, [], { type: 'accuse', suspectId: 's_003' })).toContain('tell the room how it was done');
    expect(gatheringInstructions(c, [], { ...fresh, how: true }, [], { type: 'accuse', suspectId: 's_003' })).toContain('tell the room why they did it');
    expect(ask({ accused: 's_003' })).toContain('the question in hand is how it was done.\n');
    expect(ask({ accused: 's_003', tries: 1 })).toContain("the question in hand is how it was done. This is the detective's last try at it.");
    expect(ask({ accused: 's_003', how: true })).toContain('the question in hand is why they did it.');
    expect(ask({ accused: 's_003', passed: ['how'] })).toContain('the question in hand is why they did it.');
    expect(ask({ accused: 's_003', passed: ['how'], tries: 1 })).toContain('The scene ends here.'); // nothing left to ask after this
    expect(ask({ accused: 's_003' })).not.toContain('The scene ends here.');

    // Two misses at how, and he moves on to why; two misses at why, and the scene ends with the case closed.
    director({});
    const one = await say(accused);
    expect(one.body).toMatchObject({ outcome: 'continue', state: { how: false, passed: [], tries: 1 } });
    const two = await say(one.body.state);
    expect(two.body).toMatchObject({ outcome: 'continue', state: { passed: ['how'], tries: 0 } });
    const three = await say(two.body.state);
    expect(three.body).toMatchObject({ outcome: 'continue', state: { passed: ['how'], tries: 1 } });
    const four = await say(three.body.state);
    expect(four.body).toMatchObject({ outcome: 'unproven', state: { accused: 's_003', how: false, why: false, passed: ['how', 'why'] } });

    // A speech that shows something new costs no try, whichever question was in hand.
    director({ why: true });
    expect((await say({ ...accused, tries: 1 })).body).toMatchObject({ outcome: 'continue', state: { why: true, how: false, passed: [], tries: 0 } });
    // How shown, then why missed twice: the case closes with why unshown.
    director({ how: true });
    const shown = await say(accused);
    expect(shown.body).toMatchObject({ outcome: 'continue', state: { how: true, tries: 0 } });
    director({ how: true });
    const missed = await say((await say(shown.body.state)).body.state);
    expect(missed.body).toMatchObject({ outcome: 'unproven', state: { how: true, why: false, passed: ['why'] } });
    // A point Conan had moved on from still counts if it is shown later, and with both the killer breaks.
    director({ how: true, why: true });
    expect((await say({ ...accused, passed: ['how'] })).body).toMatchObject({ outcome: 'broken', state: { how: true, why: true } });
    // Nothing a browser sends can skip the questions: a made-up state is put right.
    director({});
    // ("who" is not a question; 99 tries is one short of the limit, so this miss is the last at how, and why was passed already.)
    expect((await say({ ...accused, passed: ['who', 'why'], tries: 99 })).body).toMatchObject({ outcome: 'unproven', state: { passed: ['why', 'how'], tries: 0 } });
  });

  it('refuses a second accusation, an empty speech, an unknown person, and closing with nobody accused', async () => {
    const spy = director({});
    expect((await gather({ ...fresh, accused: 's_004' }, { type: 'accuse', suspectId: 's_003' })).status).toBe(400);
    expect((await gather(fresh, { type: 'say', text: '  ', to: null })).status).toBe(400);
    expect((await gather(fresh, { type: 'accuse', suspectId: 's_999' })).status).toBe(404);
    expect((await gather(fresh, { type: 'close' })).status).toBe(400);
    expect((await gather(fresh, { type: 'dance' })).status).toBe(400);
    expect(spy).not.toHaveBeenCalled();
  });

  it('has one character say one written line, and the listener say nothing', () => {
    const line = buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 's_004', mode: 'line', line: 'I took the <watch>, sir.' }, env) as any;
    expect(line.wake_policy).toBeUndefined(); // speaks at once
    expect(line.input[0].content[0].text).toContain('<say>I took the watch, sir.</say>');
    expect(line.instructions).toContain('Do not add, drop or change a word');
    // The actor reading a line is given the words and the character's manner, never the secret behind them.
    for (const s of CASES[0].suspects) for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive]) expect(JSON.stringify(line)).not.toContain(JSON.stringify(hidden).slice(1, -1));
    expect(() => buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 's_004', mode: 'line' }, env)).toThrow();
    // An actor made ready ahead of their turn has no line yet. It waits, silent, and is handed the words on the
    // session when the turn comes, so nothing in the request is said.
    const held = buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 's_004', mode: 'line', hold: true }, env) as any;
    expect(held.wake_policy).toEqual({ type: 'speech' }); // nobody speaks to it, so it does not start by itself
    expect(JSON.stringify(held.input)).not.toContain('<say>');
    expect(held.input[0].content[0].text).toContain('Say nothing until');
    expect(held.instructions).toContain('Say exactly: <say>the words</say>');
    expect(held.instructions).toContain('Do not add, drop or change a word');
    expect(held.audio.output.voice).toEqual(line.audio.output.voice);
    for (const s of CASES[0].suspects) for (const hidden of [s.secret, s.truthPayload, s.postGameReveal, s.motive]) expect(JSON.stringify(held)).not.toContain(JSON.stringify(hidden).slice(1, -1));
    const listener = buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 'partner', mode: 'listen' }, env) as any;
    expect(listener.instructions).toContain('Stay silent');
    expect(JSON.stringify(listener)).not.toContain(CASES[0].suspects[2].truthPayload);
    expect(() => buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 's_004', mode: 'listen' }, env)).toThrow();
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

  it('gives the narrator a reading voice of his own and Conan a different, Italian one', () => {
    const narrator = buildLiveSession({ ...base, characterId: 'narrator', mode: 'narration' }, env) as any;
    const partner = buildLiveSession({ ...base, characterId: 'partner', mode: 'partner' }, env) as any;
    const scene = buildLiveSession({ ...base, characterId: 'partner', mode: 'scene' }, env) as any;
    expect(narrator.audio.output.voice.id).toMatch(/^voice_/);
    expect(partner.audio.output.voice.id).toMatch(/^voice_/);
    expect(partner.audio.output.voice).not.toEqual(narrator.audio.output.voice);
    expect(scene.audio.output.voice).toEqual(partner.audio.output.voice);
    expect(narrator.instructions).toContain('soft, warm English accent');
    expect(narrator.instructions).not.toContain('Italian');
    for (const conan of [partner, scene]) {
      expect(conan.instructions).toContain('warm Italian accent');
      expect(conan.instructions).toContain('Naples');
      expect(conan.instructions).toContain('His father was a Scot');
    }
    // A line he is given to say at the gathering is said as written: the accent, without the habit of adding a word.
    const line = lineActorInstructions(CASE1, 'partner');
    expect(line).toContain('warm Italian accent');
    expect(line).not.toContain('mamma mia');
    // On the tour of the first case he is showing a newcomer round, not addressing a room full of suspects. Only he gives the tour.
    const tour = buildLiveSession({ ...base, characterId: 'partner', mode: 'line', line: 'Drag to look around, boss.', setting: 'tour' }, env) as any;
    expect(tour.instructions).toContain('showing them round');
    expect(tour.instructions).not.toContain('Tension is high');
    expect(tour.instructions).toContain('Do not add, drop or change a word');
    // He is the lively one: the tour is not read in a calm voice, and neither is anything he says for himself.
    expect(tour.instructions).toContain('never a calm, even reading voice');
    expect(tour.instructions).not.toContain('unhurried');
    for (const mode of ['partner', 'scene'] as const) {
      expect((buildLiveSession({ ...base, characterId: 'partner', mode }, env) as any).instructions).toContain('Delivery: animated and full of colour');
    }
    expect(tour.audio.output.voice).toEqual(partner.audio.output.voice);
    expect((buildLiveSession({ ...base, characterId: 's_004', mode: 'line', line: 'I took the watch, sir.', setting: 'tour' }, env) as any).instructions).toContain('Tension is high');
    expect(line).toContain('Tension is high');
    // The Chinese-language cases have no designed voices: one built-in voice reads and speaks, and nobody is Italian.
    for (const c of CASES.filter((x) => CASTING[x.id].language !== 'en')) {
      expect(voiceFor(c.id, 'narrator')).toBe(CASTING[c.id].partner);
      expect(voiceFor(c.id, 'partner')).toBe(CASTING[c.id].partner);
      expect(partnerActorInstructions(c)).not.toContain('Italian');
    }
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
    expect((await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' }, { 'X-Five-Liars-Key': 'nope' })).status).toBe(401);
  });

  it('returns the verdict for an accusation', async () => {
    // A copy of the game loaded before the rename still sends the code under the old header name.
    expect((await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' }, { 'X-Noir-Key': 'letmein' })).status).toBe(200);
    const res = await post('/api/accuse', { caseId: 'case_001', suspectId: 's_001' }, { 'X-Five-Liars-Key': 'letmein' });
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
    const res = await post('/api/session', { caseId: 'case_001', characterId: 's_001', mode: 'interrogation', sdp: 'nope' }, { 'X-Five-Liars-Key': 'letmein' });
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

  it('keeps the root and worker Wrangler configs identical apart from their paths', () => {
    const inner = load('../wrangler.jsonc');
    const outer = load('../../wrangler.jsonc');
    expect(inner.main).toBe('src/index.ts');
    expect(outer.main).toBe('worker/src/index.ts');
    // Both gather the same site, each from where it stands.
    expect(inner.build).toEqual({ command: 'node scripts/site.mjs' });
    expect(outer.build).toEqual({ command: 'node worker/scripts/site.mjs' });
    expect(inner.assets).toEqual({ directory: './site' });
    expect(outer.assets).toEqual({ directory: './worker/site' });
    const rest = (c: Record<string, unknown>) => ({ ...c, main: null, build: null, assets: null });
    expect(rest(outer)).toEqual(rest(inner));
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

  it('reads a comic from a later panel on when the pictures were turned by hand', () => {
    const says = CASE1.opening!.map((p) => p.say);
    const from2 = read(buildLiveSession({ ...base, script: 'opening', from: 2 }, env));
    expect(from2).toContain(`<say>${says.slice(2).join('\n\n')}</say>`);
    expect(from2).not.toContain(says[0]);
    const last = read(buildLiveSession({ ...base, script: 'closing', from: CASE1.finale!.panels.length - 1 }, env));
    expect(last).toContain(`<say>${CASE1.finale!.panels.at(-1)!.say}</say>`);
    // One panel by itself, for a recording made a take at a time: the first, one in the middle, and never the briefing.
    expect(read(buildLiveSession({ ...base, script: 'opening', only: true }, env))).toContain(`<say>${says[0]}</say>`);
    expect(read(buildLiveSession({ ...base, script: 'opening', from: 2, only: true }, env))).toContain(`<say>${says[2]}</say>`);
    expect(read(buildLiveSession({ ...base, script: 'briefing', only: true }, env))).toContain(`<say>${CASE1.introText}</say>`);
    expect(() => buildLiveSession({ ...base, script: 'opening', from: says.length, only: true }, env)).toThrow();
    // Anything that is not a later panel reads from the top; the briefing is not in panels at all.
    for (const from of [0, -1, 1.5, Number.NaN, '2' as unknown as number]) {
      expect(read(buildLiveSession({ ...base, script: 'opening', from }, env))).toContain(`<say>${says.join('\n\n')}</say>`);
    }
    expect(read(buildLiveSession({ ...base, script: 'briefing', from: 3 }, env))).toContain(`<say>${CASE1.introText}</say>`);
    // Past the last panel there is nothing to read.
    expect(() => buildLiveSession({ ...base, script: 'opening', from: says.length }, env)).toThrow();
  });

  it('gives Conan what was said before as a note, not as turns of his own, when he is called over to answer at once', () => {
    const partner = { caseId: 'case_001', sdp: 'v=0', characterId: 'partner', mode: 'partner' as const };
    const history = [
      { role: 'user' as const, text: 'Any ideas?' },
      { role: 'assistant' as const, text: 'Start with the valet, boss.' },
    ];
    const called = buildLiveSession({ ...partner, history, handoff: 'Conan, what should I ask <her> next?' }, env) as any;
    expect(called.wake_policy).toBeUndefined(); // he speaks first
    expect(called.input).toHaveLength(1);
    expect(called.input[0].role).toBe('developer');
    const note = called.input[0].content[0].text as string;
    expect(note).toContain('BOSS: Any ideas?');
    expect(note).toContain('YOU: Start with the valet, boss.');
    expect(note).toContain('"Conan, what should I ask her next?"');
    expect(note).toContain('out loud');
    // With nothing said before, there is only the remark to answer.
    const fresh = buildLiveSession({ ...partner, handoff: 'Conan, a word.' }, env) as any;
    expect(fresh.input).toHaveLength(1);
    expect(fresh.input[0].content[0].text).not.toContain('BOSS:');
    // Visited the ordinary way, he waits to be spoken to and has the conversation as turns, as before.
    const visited = buildLiveSession({ ...partner, history }, env) as any;
    expect(visited.wake_policy).toEqual({ type: 'speech' });
    expect(visited.input.map((i: any) => i.role)).toEqual(['user', 'assistant']);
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
    await withBareCase(async (noComics) => {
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
      expect(text).toContain('never fall back on one stock line');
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
    await withBareCase((bare) => expect(status({ ...base, caseId: bare.id })).toBe(404));
    expect(status({ ...base, caseId: 'nope' })).toBe(404);
  });

  it('refuses a question about a case with no scene, an unknown case, and an empty question, without calling the model', async () => {
    const { spy } = stubModel({ reply: 'x', clue: null });
    expect((await post('/api/scene', { caseId: 'nope', question: 'Hello?', found: [] }, headers)).status).toBe(404);
    await withBareCase(async (bare) => expect((await post('/api/scene', { caseId: bare.id, question: 'Hello?', found: [] }, headers)).status).toBe(404));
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

describe('every case with an opening, a scene or a closing comic', () => {
  it('keeps the solution out of the opening and the scene', () => {
    for (const c of CASES) {
      if (c.opening) {
        const opening = JSON.stringify(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration', script: 'opening' }, env));
        for (const hidden of solution(c)) expect(opening, `${c.id} opening: ${hidden}`).not.toContain(escaped(hidden));
        expect(c.opening.some((p) => p.image === 'lineup'), `${c.id} shows the suspects`).toBe(true);
      }
      if (c.scene) {
        const spoken = JSON.stringify(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'scene' }, env));
        const typed = escaped(sceneTextInstructions(c, []));
        for (const text of [spoken, typed]) {
          for (const hidden of solution(c)) expect(text, `${c.id} scene: ${hidden}`).not.toContain(escaped(hidden));
          expect(text, `${c.id} scene: background story`).not.toContain(escaped(c.crimeScene.backgroundStory));
        }
        expect(sceneActorInstructions(c).length, `${c.id} scene instructions`).toBeLessThan(CASTING[c.id].language === 'en' ? 20000 : 12000);
      }
    }
  });

  it('points every hotspot at a different real exhibit, within the panorama', () => {
    for (const c of CASES) {
      const spots = c.scene?.hotspots ?? [];
      const clues = spots.map((h) => h.clue);
      expect(new Set(clues).size, `${c.id}: one hotspot per exhibit`).toBe(clues.length);
      for (const h of spots) {
        expect(Number.isInteger(h.clue) && h.clue >= 0 && h.clue < c.crimeScene.clues.length, `${c.id}: ${h.label}`).toBe(true);
        expect(Math.abs(h.yaw) <= 180 && Math.abs(h.pitch) <= 80, `${c.id}: ${h.label} is in view`).toBe(true);
      }
    }
  });

  it('gives each closing comic file names that cannot be guessed, different for every case', () => {
    const prefixes = new Set<string>();
    for (const c of CASES) {
      if (!c.finale) continue;
      const own = new Set(c.finale.panels.map((p) => /^finale\/([a-z0-9]{5})-\d\.png$/.exec(p.image)?.[1]));
      expect(own.size, `${c.id}: one prefix`).toBe(1);
      const [prefix] = own;
      expect(prefix, `${c.id}: file names`).toBeTruthy();
      expect(prefixes.has(prefix!), `${c.id}: prefix used by another case`).toBe(false);
      prefixes.add(prefix!);
    }
  });
});

describe('the verdict', () => {
  const accuse = async (body: Record<string, unknown>) => {
    const res = await worker.fetch(new Request('http://w/api/accuse', { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify({ caseId: 'case_001', suspectId: 's_003', ...body }) }), env);
    return { status: res.status, body: (await res.json()) as any };
  };

  it('judges against the person actually accused, right or wrong', async () => {
    expect((await accuse({})).body.correct).toBe(true);
    const wrong = await accuse({ suspectId: 's_001' });
    expect(wrong.body.correct).toBe(false);
    expect(wrong.body.accused.id).toBe('s_001');
    expect(wrong.body.killer.id).toBe('s_003');
  });

  it('sends the closing comic with its site paths, and the captions and lines as authored', async () => {
    const out = await accuse({});
    const authored = CASE1.finale!.panels;
    expect(out.body.finale.panels).toEqual(authored.map((p) => ({ image: artPath('case_001', p.image), caption: p.caption, say: p.say })));
    expect(out.body.finale.panels[0].image).toBe('cases/case_001/finale-x4m9t-1.webp');
    for (const p of out.body.finale.panels) expect(p.image).toMatch(/^cases\/case_001\/finale-[a-z0-9-]+\.webp$/);
    expect('audio' in out.body.finale).toBe(Boolean(CASE1.finale!.audio));
  });

  it('answers as before for a case with no closing comic', async () => {
    await withBareCase(async (c) => {
      const out = await accuse({ caseId: c.id, suspectId: c.killerId });
      expect(out.status).toBe(200);
      expect(out.body.correct).toBe(true);
      expect(Object.keys(out.body).sort()).toEqual(['accused', 'correct', 'killer', 'suspects']);
    });
  });
});

describe('a case that does not tell the time by the clock', () => {
  it('tells the keeper of the statements board how its hours run, and nobody else', () => {
    const timekeeping = "The bell that opens the hot room rings at 2:00 PM; 'the half hour' is 2:30 PM.";
    const c: Scenario = { ...CASE1, timekeeping };
    expect(statementsInstructions(c, {})).toContain(timekeeping);
    expect(statementsInstructions(CASE1, {})).not.toContain('How time is told');
    expect(partnerActorInstructions(c)).not.toContain(timekeeping);
    expect(suspectActorInstructions(c, c.suspects[0], { mode: 'inline', revealed: false })).not.toContain(timekeeping);
  });
});

describe('a paper the detective reads for themselves', () => {
  const c = CASES.find((x) => x.scene?.hotspots.some((h) => h.unread))!;

  it('is named at the scene but its text is kept from Conan there', () => {
    expect(c).toBeDefined();
    const unread = c.scene!.hotspots.filter((h) => h.unread);
    for (const text of [sceneActorInstructions(c), sceneTextInstructions(c, [])]) {
      for (const h of unread) {
        expect(text).toContain(h.label);
        expect(text).toContain(h.line);
        expect(text).not.toContain(c.crimeScene.clues[h.clue]);
      }
      // An exhibit that is not marked is still given in full.
      const read = c.scene!.hotspots.find((h) => !h.unread)!;
      expect(text).toContain(c.crimeScene.clues[read.clue]);
    }
  });
});

describe('a case with two places to walk and a host for its cold open', () => {
  afterEach(() => vi.unstubAllGlobals());
  const one = CASE1.scene!;
  const second = {
    ...one,
    name: 'The cloak room',
    place: 'the cloak compartment down the corridor',
    greeting: 'And this is where the coats hang, boss.',
    panorama: 'scene2/panorama.png',
    hotspots: one.hotspots.slice(5),
    extras: [{ name: 'The coat rail', detail: 'Brass, with a dozen coats on it.' }],
  };
  const first = { ...one, name: 'The carriage', place: "Lord Blackwood's private carriage", hotspots: one.hotspots.slice(0, 5) };

  /** Case 1 with its exhibits split over two rooms and somebody of its own to tell the opening, for as long as `run` takes. */
  async function withTwoPlaces<T>(run: (c: Scenario) => T | Promise<T>): Promise<T> {
    const two: Scenario = {
      ...CASE1,
      id: 'case_two',
      scene: undefined,
      scenes: [first, second],
      host: { name: 'Inspector Lestrade', role: 'the inspector who sent for the detective', manner: 'Fifty, brisk and thoroughly put out.' },
    };
    CASES.push(two);
    try {
      return await run(two);
    } finally {
      CASES.splice(CASES.indexOf(two), 1);
    }
  }

  it('gives each place its own greeting and its own inventory, and says nothing in one of what is in the other', async () => {
    await withTwoPlaces((two) => {
      const base = { caseId: two.id, sdp: 'v=0', characterId: 'partner', mode: 'scene' as const };
      const here = buildLiveSession(base, env) as any;
      const there = buildLiveSession({ ...base, scene: 1 }, env) as any;
      expect(here.input[0].content[0].text).toContain(`<say>${first.greeting}</say>`);
      expect(there.input[0].content[0].text).toContain(`<say>${second.greeting}</say>`);
      expect(here.instructions).toContain("standing in Lord Blackwood's private carriage");
      expect(there.instructions).toContain('standing in the cloak compartment down the corridor');
      expect(there.instructions).toContain('Brass, with a dozen coats on it.');
      // Each knows that the other place is there, and nothing of what is in it.
      expect(here.instructions).toContain('There is one other place to see in this case: the cloak compartment down the corridor.');
      expect(there.instructions).toContain("There is one other place to see in this case: Lord Blackwood's private carriage.");
      for (const [text, mine, theirs] of [
        [JSON.stringify(here), first, second],
        [JSON.stringify(there), second, first],
        [escaped(sceneTextInstructions(two, [], 0)), first, second],
        [escaped(sceneTextInstructions(two, [], 1)), second, first],
      ] as const) {
        for (const h of mine.hotspots) expect(text).toContain(escaped(h.line));
        for (const h of theirs.hotspots) expect(text, h.label).not.toContain(escaped(h.line));
        for (const hidden of solution(two)) expect(text, hidden).not.toContain(escaped(hidden));
      }
      // A place the case does not have is its first.
      for (const scene of [2, -1, 1.5, '1' as unknown as number]) {
        expect((buildLiveSession({ ...base, scene }, env) as any).input[0].content[0].text).toContain(first.greeting);
      }
    });
  });

  it('answers a typed question from the place it was asked in, and only ever names an exhibit that is there', async () => {
    await withTwoPlaces(async (two) => {
      const { calls } = stubModel({ reply: 'A fat envelope, boss.', clue: 6 });
      const asked = await post('/api/scene', { caseId: two.id, scene: 1, question: 'What is in the coat?', found: [0, 5] }, headers);
      expect(await asked.json()).toEqual({ reply: 'A fat envelope, boss.', clue: 6 });
      expect(calls[0].text.format.schema.properties.clue.anyOf[0].enum).toEqual([5, 6]);
      expect(calls[0].instructions).toContain('[5] (found)');
      expect(calls[0].instructions).not.toContain('[0] (');
      expect(calls[0].instructions).toContain('is one thing still to find');
      // The same answer in the first room is about nothing that is there.
      const wrong = await post('/api/scene', { caseId: two.id, question: 'What is in the coat?', found: [] }, headers);
      expect(await wrong.json()).toEqual({ reply: 'A fat envelope, boss.', clue: null });
      expect(calls[1].text.format.schema.properties.clue.anyOf[0].enum).toEqual([0, 1, 2, 3, 4]);
      expect(sceneSchema(two, 1).properties.clue.anyOf[0]).toEqual({ type: 'integer', enum: [5, 6] });
    });
  });

  it('has the host tell the opening as himself, and leaves the briefing and the ending to the narrator', async () => {
    await withTwoPlaces((two) => {
      const base = { caseId: two.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration' as const };
      const opening = buildLiveSession({ ...base, script: 'opening' }, env) as any;
      expect(opening.instructions).toContain('You are Inspector Lestrade, the inspector who sent for the detective');
      expect(opening.instructions).toContain('Fifty, brisk and thoroughly put out.');
      expect(opening.instructions).toContain('exactly as written');
      expect(opening.instructions).not.toContain('film-noir narrator');
      expect(opening.input[0].content[0].text).toContain(two.opening![0].say);
      for (const script of ['briefing', 'closing'] as const) {
        const read = buildLiveSession({ ...base, script }, env) as any;
        expect(read.instructions).toContain('film-noir narrator');
        expect(read.instructions).not.toContain('Lestrade');
      }
      for (const hidden of solution(two)) expect(JSON.stringify(opening), hidden).not.toContain(escaped(hidden));
    });
    // A case without a host is read by the narrator from first to last.
    const plain = buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 'narrator', mode: 'narration', script: 'opening' }, env) as any;
    expect(plain.instructions).toContain('film-noir narrator');
  });
});

describe('a suspect with a playbook', () => {
  it('gives the direction to the model that decides what they say, typed or spoken, and to nobody else', () => {
    const note = 'If the detective says the guard saw him leave at a quarter past, he agrees at once and adds that he nodded to the maid.';
    const vane = { ...KILLER, playbook: note };
    const c: Scenario = { ...CASE1, suspects: CASE1.suspects.map((x) => (x.id === vane.id ? vane : x)) };
    const opts = { mode: 'backend' as const, revealed: false };
    expect(suspectDirectorInstructions(c, vane, opts)).toContain(note);
    expect(suspectDirectorInstructions(c, vane, opts).indexOf(note)).toBeLessThan(suspectDirectorInstructions(c, vane, opts).indexOf('## Rules of the game'));
    expect(suspectTextInstructions(c, vane, false)).toContain(note);
    expect(suspectActorInstructions(c, vane, { mode: 'inline', revealed: false })).toContain(note);
    // The voice has the manner and the cover story, never the direction; nor has anyone else in the case.
    expect(suspectActorInstructions(c, vane, opts)).not.toContain(note);
    expect(suspectDirectorInstructions(c, MARY, opts)).not.toContain(note);
    expect(partnerActorInstructions(c)).not.toContain(note);
    expect(sceneActorInstructions(c)).not.toContain(note);
    // A suspect without one is directed exactly as before.
    expect(suspectDirectorInstructions(CASE1, KILLER, opts)).not.toContain('handles the questions that matter');
  });
});

describe('relationships', () => {
  it('name the victim when a suspect has an entry for them, for the voice and for the director', () => {
    const entry = { targetId: 'victim', type: 'Patient', description: 'His most important patient, and a demanding one.' };
    const vane = { ...KILLER, relationships: [entry, ...KILLER.relationships] };
    const c: Scenario = { ...CASE1, suspects: CASE1.suspects.map((x) => (x.id === vane.id ? vane : x)) };
    const line = `- ${CASE1.crimeScene.victimName}, the victim, now dead (Patient): ${entry.description} Speak of them in the past tense.`;
    expect(suspectActorInstructions(c, vane, { mode: 'backend', revealed: false })).toContain(line);
    expect(suspectDirectorInstructions(c, vane, { mode: 'backend', revealed: false })).toContain(line);
    expect(suspectActorInstructions(c, vane, { mode: 'backend', revealed: false })).not.toContain('- victim (');
  });

  it('point only at another suspect in the same case or at the victim', () => {
    for (const c of CASES) {
      const ids = new Set(c.suspects.map((s) => s.id));
      for (const s of c.suspects) {
        for (const r of s.relationships) {
          expect(r.targetId === 'victim' || (ids.has(r.targetId) && r.targetId !== s.id), `${c.id} ${s.id} -> ${r.targetId}`).toBe(true);
        }
      }
    }
  });
});

describe("the partner's one question", () => {
  it('is given to his thinking, typed or spoken, with its condition, and only in a case that has one', () => {
    const question = { when: 'a suspect has told the detective that the carriage window was open', ask: 'Has anyone told you who opened that window?' };
    const c: Scenario = { ...CASE1, partnerQuestion: question };
    for (const text of [partnerDirectorInstructions(c, undefined), partnerTextInstructions(c, undefined)]) {
      expect(text).toContain(question.ask);
      expect(text).toContain(`only once the notes above show that ${question.when}`);
      for (const hidden of solution(c)) expect(text, hidden).not.toContain(hidden);
    }
    // The voice does not have it: the question comes from his thinking, when it is time.
    expect(partnerActorInstructions(c)).not.toContain(question.ask);
    expect(partnerDirectorInstructions(CASE1, undefined)).not.toContain('one plain question of your own');
  });
});

/**
 * Every prompt and session a numbered case can produce, boiled down to one short fingerprint.
 * The values were taken before the last cases were added, so a change for them that leaks into
 * the numbered cases fails here, not in front of a player.
 */
function fingerprint(c: Scenario): string {
  const s0 = c.suspects[0];
  const items: unknown[] = [];
  for (const s of c.suspects) {
    items.push(suspectActorInstructions(c, s, { mode: 'backend', revealed: false }), suspectDirectorInstructions(c, s, { mode: 'backend', revealed: true }), suspectTextInstructions(c, s, false));
    items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: s.id, mode: 'line', line: 'Hello there.' }, env));
  }
  items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'partner' }, env));
  if (scenesOf(c).length) items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'scene' }, env), sceneTextInstructions(c, [0]));
  items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'line', line: 'Hi.' }, env));
  items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration' }, env));
  if (c.finale) items.push(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'narrator', mode: 'narration', script: 'closing' }, env));
  const st = { cleared: [], accused: null, why: false, how: false };
  items.push(gatheringInstructions(c, [], st, [{ speaker: 'conan', text: 'Boss.' }], { type: 'open' }));
  items.push(gatheringInstructions(c, [], st, [], { type: 'say', text: 'It was you', to: s0.id }));
  items.push(gatheringInstructions(c, [], { ...st, accused: c.killerId }, [], { type: 'say', text: 'Because', to: null }));
  items.push(gatheringInstructions(c, [], st, [], { type: 'accuse', suspectId: c.killerId }));
  items.push(gatheringInstructions(c, [], st, [], { type: 'accuse', suspectId: c.suspects.find((s) => !s.isKiller)!.id }));
  items.push(gatheringInstructions(c, [], { ...st, accused: c.killerId }, [], { type: 'close' }));
  items.push(GATHERING_SCHEMA(c), commandInstructions(c, 'suspect', undefined), partnerTextInstructions(c, undefined), statementsInstructions(c, {}));
  return createHash('sha256').update(JSON.stringify(items)).digest('hex').slice(0, 16);
}

describe('numbered cases are untouched by the last cases', () => {
  const BEFORE: Record<string, string> = {
    case_001: 'a8be71bee528ad8c', case_002: 'e46a5301af67dd06', case_003: 'd1ef76f265c04ba1', case_004: '24eae7666a0ff6a5',
    case_005: '2cebc779fe336d09', case_006: '321139bcfb0825fb', case_007: 'b32e0283d189e80a', case_008: '2c94ba753d0bcb0d',
    case_009: '266a7aa68a03a6df', case_010: 'ec9f87987019d734', case_011: 'e4ceed95555f0be0', case_012: '819cb8854fdaba4c',
    case_013: 'd68702dc3af36b21', case_014: 'f591159fd7eaaaf5', case_015: '3b7e581e428ed569', case_016: 'b2f8abead8495d25',
    case_017: 'e0d9c84aa2c1763b', case_018: 'd7b975a4992957bc', case_019: '34119bf2d425de46', case_020: '87155884ffec8de7',
    case_021: '7efe6cb3aebb81ee', case_022: '65feb68ad7484175', case_023: '101feb64190c3064',
  };
  it('gives every numbered case byte for byte the prompts and sessions it had before', () => {
    expect(Object.fromEntries(CASES.map((c) => [c.id, fingerprint(c)]))).toEqual(BEFORE);
  });
});

describe('last cases', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('are kept apart from the numbered list, but found by id', () => {
    expect(CASES).toHaveLength(23);
    expect(LAST_CASES.length).toBeGreaterThan(0);
    for (const c of LAST_CASES) {
      expect(c.lastOf, c.id).toBeTruthy();
      expect(CASES.some((n) => n.id === c.id)).toBe(false);
      expect(getCase(c.id)).toBe(c);
    }
  });

  it('each have five suspects, one killer and full casting, a guide and the host cast', () => {
    for (const c of LAST_CASES) {
      expect(c.suspects).toHaveLength(5);
      expect(c.suspects.filter((s) => s.isKiller).map((s) => s.id)).toEqual([c.killerId]);
      for (const s of c.suspects) expect(CASTING[c.id].cast[s.id], `${c.id}/${s.id}`).toBeTruthy();
      expect(CASTING[c.id].host, `${c.id}/host`).toBeTruthy();
      expect(c.guide?.name && c.guide.first && c.guide.address && c.guide.persona && c.guide.manner && c.guide.portraitUrl).toBeTruthy();
    }
  });

  it("give the Conan suspect the partner's own voice and accent, and everyone else a voice of their own", () => {
    for (const c of LAST_CASES) {
      const slots = Object.entries(CASTING[c.id].cast).filter(([id]) => id.startsWith('s_'));
      const conan = slots.filter(([, cast]) => cast.same === 'partner').map(([id]) => id);
      expect(conan, c.id).toHaveLength(1);
      expect(voiceFor(c.id, conan[0])).toEqual(voiceFor(c.id, 'partner'));
      expect(accentFor(c.id, conan[0])).toBe(accentFor(c.id, 'partner'));
      const others = c.suspects.filter((s) => s.id !== conan[0]).map((s) => JSON.stringify(voiceFor(c.id, s.id)));
      expect(new Set([...others, JSON.stringify(voiceFor(c.id, 'partner'))]).size, c.id).toBe(others.length + 1);
    }
  });

  it('have no partner to call: no partner session, no partner scene, no partner chat and no commands', async () => {
    for (const c of LAST_CASES) {
      for (const mode of ['partner', 'scene', 'line'] as const) {
        expect(() => buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode, line: 'Hi.' }, env), mode).toThrow(RequestError);
      }
      // The silent listener at the gathering still runs.
      expect(() => buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'partner', mode: 'listen' }, env)).not.toThrow();
      const { spy } = stubModel({ reply: 'x' });
      expect((await post('/api/talk', { caseId: c.id, characterId: 'partner', mode: 'partner', message: 'Hello' }, headers)).status).toBe(400);
      expect((await post('/api/command', { caseId: c.id, where: 'board', utterance: 'Conan, who did it?' }, headers)).status).toBe(400);
      expect(spy).not.toHaveBeenCalled();
    }
  });

  it("tell no suspect about a partner, and never hand them the partner's persona", () => {
    for (const c of LAST_CASES) {
      for (const s of c.suspects) {
        const texts = [
          suspectActorInstructions(c, s, { mode: 'backend', revealed: false }),
          suspectDirectorInstructions(c, s, { mode: 'backend', revealed: true }),
          suspectTextInstructions(c, s, false),
          JSON.stringify(buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: s.id, mode: 'interrogation' }, env)),
        ];
        for (const text of texts) {
          expect(text, `${c.id}/${s.id}`).not.toContain("partner is called Conan");
          expect(text, `${c.id}/${s.id}`).not.toContain("You are Detective Conan Christie, the detective's partner");
        }
      }
    }
  });

  it('walk the scene with the guide, in her words and her voice, and never the solution', () => {
    for (const c of LAST_CASES) {
      if (!scenesOf(c).length) continue;
      const session = buildLiveSession({ caseId: c.id, sdp: 'v=0', characterId: 'host', mode: 'scene' }, env) as any;
      const text = JSON.stringify(session);
      expect(session.instructions).toContain(c.guide!.persona);
      expect(session.instructions).toContain(c.guide!.address);
      expect(session.instructions).not.toMatch(/\bboss\b/i);
      expect(session.instructions).not.toContain("the detective's partner");
      expect(session.audio.output.voice).toEqual(voiceFor(c.id, 'host'));
      for (const hidden of solution(c)) expect(text).not.toContain(escaped(hidden));
      const typed = sceneTextInstructions(c, [0]);
      expect(typed).toContain(c.guide!.persona);
      for (const hidden of solution(c)) expect(typed).not.toContain(hidden);
    }
  });

  it('let the guide keep the floor at the gathering, as "host" and never as "conan"', () => {
    for (const c of LAST_CASES) {
      const speakers = [...GATHERING_SCHEMA(c).properties.lines.items.properties.speaker.enum] as string[];
      expect(speakers).toContain('host');
      expect(speakers).not.toContain('conan');
      const text = gatheringInstructions(c, [], { cleared: [], accused: null, why: false, how: false }, [], { type: 'open' });
      expect(text).toContain(c.guide!.name);
    }
  });

  it('never give Conan the uneasy line as the gathering opens, and say a fixed confession in its own words', () => {
    const fresh = { cleared: [], accused: null, why: false, how: false };
    for (const c of LAST_CASES) {
      expect(gatheringInstructions(c, [], fresh, [], { type: 'open' })).toContain('(never Conan Christie, who says nothing until he is spoken to)');
      const killer = c.suspects.find((x) => x.isKiller)!;
      const breaks = [
        gatheringInstructions(c, [], { ...fresh, why: true, how: true }, [], { type: 'accuse', suspectId: killer.id }),
        gatheringInstructions(c, [], { ...fresh, accused: killer.id, why: true }, [], { type: 'say', text: 'X', to: killer.id }),
      ];
      for (const text of breaks) {
        if (killer.confession) expect(text).toContain(`breaks, in exactly these words and no others: "${killer.confession}"`);
        else expect(text).toContain('the start of a confession');
      }
    }
    expect(getCase('last_8')!.suspects.find((x) => x.isKiller)!.confession).toContain('He was alive when I pulled that door to.');
    // A numbered case has neither.
    const one = getCase('case_001')!;
    expect(gatheringInstructions(one, [], fresh, [], { type: 'open' })).not.toContain('never Conan');
  });

  it("ask the accusation in the case's own fixed words, and keep the guide's own lines word for word", async () => {
    const gather = async (c: Scenario, beat: Record<string, unknown>, event: unknown, state: Record<string, unknown> = {}) => {
      stubModel({ addressed: null, lines: [], cleared: [], why: false, how: false, naming: null, breaks: false, ...beat });
      const res = await post('/api/gathering', { caseId: c.id, transcript: [], found: [], state: { cleared: [], accused: null, why: true, how: true, ...state }, event }, headers);
      expect(res.status).toBe(200);
      return (await res.json()) as any;
    };
    for (const c of LAST_CASES) {
      const written = [{ speaker: 'host', text: 'Something the model wrote.' }, { speaker: c.killerId, text: 'I did it.' }];
      if (c.confirm) {
        for (const s of c.suspects) {
          const body = await gather(c, { lines: written, naming: s.id }, { type: 'say', text: 'It was you.', to: null });
          expect(body.naming).toBe(s.id);
          expect(body.state.accused).toBeNull();
          // Every line for naming this one, in order and each by its own speaker; or else the one default line.
          const said = c.confirm.when?.[s.id] ?? [c.confirm];
          expect(body.lines, `${c.id}/${s.id}`).toEqual(said.map((l) => ({ speaker: l.speaker, text: l.line })));
        }
      }
      if (c.guide?.open) {
        const body = await gather(c, { lines: [{ speaker: 'host', text: 'An opening the model wrote.' }, { speaker: 's_001', text: 'Why are we here?' }] }, { type: 'open' });
        expect(body.lines).toEqual([{ speaker: 'host', text: c.guide.open }, { speaker: 's_001', text: 'Why are we here?' }]);
      }
      if (c.guide?.wrong) {
        const innocent = c.suspects.find((s) => !s.isKiller)!;
        const body = await gather(c, { lines: [{ speaker: innocent.id, text: 'I was nowhere near him.' }, { speaker: 'host', text: 'Something the model wrote.' }] }, { type: 'accuse', suspectId: innocent.id });
        expect(body.outcome).toBe('wrong');
        expect(body.lines).toEqual([{ speaker: innocent.id, text: 'I was nowhere near him.' }, { speaker: 'host', text: c.guide.wrong }]);
      }
    }
  });

  it('keep the case open on a wrong name, and send nothing of the solution with it', async () => {
    for (const c of LAST_CASES) {
      for (const innocent of c.suspects.filter((s) => !s.isKiller)) {
        const res = await post('/api/accuse', { caseId: c.id, suspectId: innocent.id }, headers);
        expect(res.status).toBe(200);
        const wrong = (await res.json()) as any;
        // Who was named, and nothing else: not even the innocent's own reveal, which can give a link of the chain away.
        expect(wrong, `${c.id}/${innocent.id}`).toEqual({ correct: false, open: true, accused: { id: innocent.id, name: innocent.name } });
        const text = JSON.stringify(wrong);
        for (const hidden of solution(c)) expect(text).not.toContain(escaped(hidden));
        expect(text).not.toContain(c.suspects.find((s) => s.isKiller)!.name);
      }
    }
  });

  it('close the case on the right name, with the ending and then the epilogue', async () => {
    for (const c of LAST_CASES) {
      const right = (await (await post('/api/accuse', { caseId: c.id, suspectId: c.killerId }, headers)).json()) as any;
      expect(right.correct).toBe(true);
      expect(right.open).toBeUndefined();
      expect(right.killer.id).toBe(c.killerId);
      expect(right.suspects).toHaveLength(5);
      if (c.finale) expect(right.finale.panels).toHaveLength(c.finale.panels.length);
      if (c.epilogue) {
        expect(right.epilogue.panels).toHaveLength(c.epilogue.panels.length);
        expect(right.epilogue.voice).toBe(c.epilogue.voice ?? 'narrator');
      }
    }
  });

  it('leave a numbered case as it was: a wrong name closes it and tells all', async () => {
    const innocent = CASE1.suspects.find((s) => !s.isKiller)!;
    const wrong = (await (await post('/api/accuse', { caseId: CASE1.id, suspectId: innocent.id }, headers)).json()) as any;
    expect(wrong.correct).toBe(false);
    expect(wrong.open).toBeUndefined();
    expect(wrong.killer).toEqual({ id: KILLER.id, name: KILLER.name, reveal: KILLER.postGameReveal });
    expect(wrong.accused).toEqual({ id: innocent.id, name: innocent.name, reveal: innocent.postGameReveal });
    expect(wrong.suspects).toHaveLength(5);
    expect(wrong.finale.panels).toHaveLength(CASE1.finale!.panels.length);
    expect(wrong.epilogue).toBeUndefined();
  });
});

describe('the playtester', () => {
  const tester: Env = { ...env, CLAUDE_TESTER: 'sk-ant-test' };
  const turn = { model: 'claude-opus-5-5', max_tokens: 4000, system: 'You are playtesting.', tools: [{ name: 'say', input_schema: { type: 'object' } }], messages: [{ role: 'user', content: 'Go.' }], fallbacks: 'default' };
  const send = (body: unknown, e: Env = tester, h: Record<string, string> = headers) =>
    worker.fetch(new Request('http://w/api/playtest', { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(body) }), e);
  afterEach(() => vi.unstubAllGlobals());

  it('sends a turn on to Anthropic with the server\'s key, and hands back the answer as it came', async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      return new Response(JSON.stringify({ id: 'msg_1', content: [] }), { status: 200, headers: { 'content-type': 'application/json' } });
    });
    const res = await send({ betas: ['server-side-fallback-2026-07-01'], body: turn });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ id: 'msg_1', content: [] });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://api.anthropic.com/v1/messages');
    const sentHeaders = calls[0].init.headers as Record<string, string>;
    expect(sentHeaders['x-api-key']).toBe('sk-ant-test');
    expect(sentHeaders['anthropic-beta']).toBe('server-side-fallback-2026-07-01');
    expect(JSON.parse(String(calls[0].init.body))).toEqual(turn);
  });

  it('passes an error from Anthropic back with its status', async () => {
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ type: 'error', error: { type: 'rate_limit_error', message: 'slow down' } }), { status: 429 }));
    const res = await send({ body: turn });
    expect(res.status).toBe(429);
  });

  it('needs the access code and the key, and sends nothing that is not shaped like a playtest', async () => {
    const spy = vi.fn();
    vi.stubGlobal('fetch', spy);
    expect((await send({ body: turn }, tester, {})).status).toBe(401);
    expect((await send({ body: turn }, env)).status).toBe(503);
    expect((await send({ body: { ...turn, model: 'claude-fable-5-2' } })).status).toBe(400);
    expect((await send({ body: { ...turn, max_tokens: 64000 } })).status).toBe(400);
    expect((await send({ body: { ...turn, mcp_servers: [] } })).status).toBe(400);
    expect((await send({ body: { ...turn, tools: [{ type: 'web_search_20260318', name: 'web_search' }] } })).status).toBe(400);
    expect((await send({ betas: ['mcp-client-2025-11-20'], body: turn })).status).toBe(400);
    expect((await send({})).status).toBe(400);
    expect(spy).not.toHaveBeenCalled();
  });
});
