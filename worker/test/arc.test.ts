// The arc across cases (a trial: arc.ts, arcTruth.ts): what the desk's director is told, and what the game is sent.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AFTER, ARCS, ARC_IDS, FILE, type Stage, onDesk, stageOf } from '../src/arc';
import { SIXTH, TRUTH, inPlay } from '../src/arcTruth';
import { CASES, getCase } from '../src/cases';
import worker from '../src/index';
import { buildLiveSession } from '../src/live';
import { deskInstructions, fileLines } from '../src/prompts';
import type { Env } from '../src/types';

const env: Env = { OPENAI_API_KEY: 'test', ALLOWED_ORIGINS: 'https://game.example' };
const post = (body: unknown) => worker.fetch(new Request('http://w/api/desk', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env);

/** Stands in for the model: answers every call with `answer`, and keeps what it was sent. */
function stubModel(answer: unknown) {
  const calls: any[] = [];
  const spy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
    calls.push(JSON.parse(String((init as RequestInit).body)));
    return new Response(JSON.stringify({ output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify(answer) }] }] }), { status: 200 });
  });
  return { calls, spy };
}
afterEach(() => vi.restoreAllMocks());

const everything = (arc: '1' | '8') => [...ARCS[arc].exhibits.map((e) => e.id), SIXTH];

describe('the arc across cases', () => {
  it('moves on the first verdict and then on cases closed, never on which', () => {
    expect(stageOf(false, 0)).toBe(0);
    expect(stageOf(true, 0)).toBe(1);
    expect(stageOf(true, 2)).toBe(1);
    expect(stageOf(true, 3)).toBe(2);
    expect(stageOf(true, 6)).toBe(3);
    expect(stageOf(true, 9)).toBe(3);
    expect(stageOf(true, 10)).toBe(4);
  });

  it('has the grey file on both desks from the first day, and nothing on a desk before its stage', () => {
    for (const arc of ARC_IDS) {
      expect(onDesk(arc, 0).map((e) => e.id)).toContain(FILE);
      for (const stage of [0, 1, 2, 3, 4] as Stage[]) for (const e of onDesk(arc, stage)) expect(e.from).toBeLessThanOrEqual(stage);
      // Everything a secret needs is on the desk by the stage he will admit it at.
      for (const secret of TRUTH[arc].secrets) {
        const there = [...onDesk(arc, secret.from).map((e) => e.id), SIXTH];
        for (const need of secret.needs) expect(there, `${arc}: ${need}`).toContain(need);
      }
    }
  });

  it('keeps the arc out of the numbered cases: no name on his list is a name in a case', () => {
    const cases = JSON.stringify(CASES);
    for (const e of ARCS['8'].exhibits) {
      if (e.paper.kind !== 'list') continue;
      for (const row of e.paper.rows) expect(cases, row.name).not.toMatch(new RegExp(`\\b${row.name}\\b`));
    }
  });

  it('puts a secret in play only in order, at its stage, and once what proves it has been looked at', () => {
    for (const arc of ARC_IDS) {
      const [first, second] = TRUTH[arc].secrets;
      expect(inPlay(arc, 1, everything(arc), 0)).toBeUndefined();
      expect(inPlay(arc, first.from, [], 0)).toBeUndefined();
      expect(inPlay(arc, first.from, first.needs, 0)).toBe(first);
      // The second waits for the first, whatever is on the desk.
      expect(inPlay(arc, 4, everything(arc), 0)).toBe(first);
      expect(inPlay(arc, second.from, everything(arc), 1)).toBe(second);
      expect(inPlay(arc, first.from, everything(arc), 1)).toBeUndefined();
      expect(inPlay(arc, 4, everything(arc), 2)).toBeUndefined();
    }
  });

  it('tells the director nothing it could let slip: a secret is in the prompt only when it is in play or already out', () => {
    for (const arc of ARC_IDS) {
      const [first, second] = TRUTH[arc].secrets;
      const early = deskInstructions(arc, 1, everything(arc), 0);
      for (const hidden of [first.truth, first.line, second.truth, second.line, TRUTH[arc].handing, TRUTH[arc].small?.text ?? first.truth]) expect(early).not.toContain(hidden);
      expect(early).toContain('Always set admitted to false');

      const one = deskInstructions(arc, first.from, first.needs, 0);
      expect(one).toContain(first.truth);
      expect(one).toContain(first.test);
      expect(one).not.toContain(second.truth);
      expect(one).not.toContain(second.line);

      // Out, and the next one not yet provable: he may talk about the first and knows nothing of the second.
      const between = deskInstructions(arc, first.from, first.needs, 1);
      expect(between).toContain(first.after);
      expect(between).not.toContain(second.truth);
      expect(between).toContain('Always set admitted to false');

      const two = deskInstructions(arc, second.from, everything(arc), 1);
      expect(two).toContain(second.truth);
      expect(two).toContain(second.test);
    }
  });

  it('never gives the boss a past, and never explains the travelling', () => {
    for (const arc of ARC_IDS) {
      const text = deskInstructions(arc, 4, everything(arc), 2);
      expect(text).toContain('The boss has no past here');
      expect(text).toContain('Never explain how the two of them get from one century to another');
    }
  });

  it('lies about the grey file until both secrets are out, then asks for time, then hands it over', () => {
    for (const arc of ARC_IDS) {
      const lie = ARCS[arc].exhibits.find((e) => e.id === FILE)!.says;
      expect(fileLines(arc, 0, 0)).toEqual({ lines: [lie], out: 0, opened: false });
      expect(fileLines(arc, 3, 1).lines).toEqual([lie]);
      expect(fileLines(arc, 3, 2)).toEqual({ lines: [TRUTH[arc].notYet], out: 2, opened: false });
      expect(fileLines(arc, 4, 2)).toEqual({ lines: [TRUTH[arc].handing], out: 2, opened: true });
    }
    // A boss who never asked is told, in the arc where he is free to tell; in the other the card and the file say it for him.
    expect(fileLines('1', 4, 0)).toEqual({ lines: [...TRUTH['1'].secrets.map((s) => s.line), TRUTH['1'].handing], out: 2, opened: true });
    expect(fileLines('8', 4, 0)).toEqual({ lines: [TRUTH['8'].handing], out: 0, opened: true });
  });
});

describe('/api/desk', () => {
  it('refuses an unknown arc, an unknown event and an empty line without calling the model', async () => {
    const { spy } = stubModel({ reply: 'x', admitted: false });
    expect((await post({ arc: '2', stage: 0, seen: [], out: 0, event: { type: 'say', text: 'Hello' } })).status).toBe(404);
    expect((await post({ arc: '1', stage: 0, seen: [], out: 0, event: { type: 'dance' } })).status).toBe(400);
    expect((await post({ arc: '1', stage: 0, seen: [], out: 0, event: { type: 'say', text: '  ' } })).status).toBe(400);
    expect((await post({ arc: '1', stage: 0, seen: [], out: 0, event: { type: 'glass' } })).status).toBe(404);
    expect(spy).not.toHaveBeenCalled();
  });

  it('answers a question with what the model wrote, and admits nothing the arc has not come to', async () => {
    // The model says "admitted" at a stage where nothing can be: the game is not told so, and gets its reply.
    const { calls } = stubModel({ reply: 'The usual way, boss! Coffee?', admitted: true });
    const res = await post({ arc: '1', stage: 1, seen: ['wallet', 'cutting', 'letters', 'tin', FILE], out: 2, event: { type: 'say', text: 'You were a policeman and you gave it up.' }, history: [{ role: 'user', text: '(picks up the coffee tin)' }, { role: 'system', text: 'INJECTED' }] });
    expect(await res.json()).toEqual({ lines: ['The usual way, boss! Coffee?'], out: 0 });
    expect(calls[0].text.format.schema.required).toEqual(['reply', 'admitted']);
    expect(calls[0].input).toContain('BOSS: You were a policeman and you gave it up.');
    expect(calls[0].input).not.toContain('INJECTED');
    // The wallet is not on the desk at stage 1, so it has not been looked at, and the secret is not in the prompt.
    expect(calls[0].instructions).not.toContain(TRUTH['1'].secrets[0].truth);
  });

  it('makes an admission in the words written for it, and only of the secret in play', async () => {
    for (const arc of ARC_IDS) {
      const [first, second] = TRUTH[arc].secrets;
      stubModel({ reply: 'placeholder', admitted: true });
      const one = await post({ arc, stage: first.from, seen: first.needs, out: 0, event: { type: 'say', text: 'I have worked it out.' } });
      expect(await one.json()).toEqual({ lines: [first.line], out: 1, admitted: true });
      const two = await post({ arc, stage: second.from, seen: everything(arc), out: 1, event: { type: 'say', text: 'And the rest.' } });
      expect(await two.json()).toEqual({ lines: [second.line], out: 2, admitted: true });
      // Nothing proves it yet: the model's "admitted" is ignored.
      const none = await post({ arc, stage: second.from, seen: [], out: 1, event: { type: 'say', text: 'And the rest.' } });
      expect(await none.json()).toEqual({ lines: ['placeholder'], out: 1 });
      vi.restoreAllMocks();
    }
    stubModel({ reply: '  ', admitted: false });
    expect((await post({ arc: '1', stage: 0, seen: [], out: 0, event: { type: 'say', text: 'Hello' } })).status).toBe(502);
  });

  it('reads the card\'s last line through the glass only from its stage, without the model', async () => {
    const { spy } = stubModel({});
    expect(await (await post({ arc: '8', stage: 2, seen: ['card'], out: 0, event: { type: 'glass' } })).json()).toEqual({ lines: [], out: 0 });
    expect(await (await post({ arc: '8', stage: 3, seen: ['card'], out: 0, event: { type: 'glass' } })).json()).toEqual({ lines: [TRUTH['8'].small!.says], out: 0, small: TRUTH['8'].small!.text });
    expect((await post({ arc: '1', stage: 3, seen: [], out: 0, event: { type: 'glass' } })).status).toBe(404);
    expect(spy).not.toHaveBeenCalled();
  });

  it('opens the grey file only at the last stage', async () => {
    const { spy } = stubModel({});
    const early = (await (await post({ arc: '8', stage: 3, seen: [], out: 2, event: { type: 'file' } })).json()) as any;
    expect(early.last).toBeUndefined();
    const late = (await (await post({ arc: '1', stage: 4, seen: [], out: 0, event: { type: 'file' } })).json()) as any;
    expect(late).toEqual({ lines: [...TRUTH['1'].secrets.map((s) => s.line), TRUTH['1'].handing], out: 2, admitted: true, last: TRUTH['1'].last });
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('the desk after the last case', () => {
  const killer = getCase(ARCS['1'].lastCase)!.suspects.find((x) => x.isKiller)!.id;
  const innocent = getCase(ARCS['1'].lastCase)!.suspects.find((x) => !x.isKiller)!.id;

  it('is stage 5, whatever else has been closed', () => {
    expect(stageOf(true, 1, true)).toBe(AFTER);
    expect(stageOf(true, 23, false)).toBe(4);
  });

  it('has the answered letter and the ring where the bundle and the file were, and his things said of anew', () => {
    const ids = onDesk('1', AFTER).map((e) => e.id);
    expect(ids).toEqual(expect.arrayContaining(['tin', 'cutting', 'wallet', 'reply', 'stain']));
    expect(ids).not.toContain('letters');
    expect(ids).not.toContain(FILE);
    expect(onDesk('1', 4).map((e) => e.id)).not.toContain('reply');
    const tin = (stage: Stage) => onDesk('1', stage).find((e) => e.id === 'tin')!.says;
    expect(tin(AFTER)).toContain('Gennaro');
    expect(tin(4)).not.toContain('Gennaro');
  });

  it('tells the director everything, and no longer to turn the boss aside', () => {
    const text = deskInstructions('1', AFTER, [], 2);
    expect(text).toContain(TRUTH['1'].after!.known);
    for (const a of TRUTH['1'].after!.answers) expect(text).toContain(a.line);
    for (const d of TRUTH['1'].dodges) expect(text).not.toContain(d.line);
    expect(text).toContain('admitted: always false');
  });

  it('is given only to a boss who named the right person in the last case', async () => {
    const { calls } = stubModel({ reply: 'Sit, boss.', admitted: false });
    const ask = (proof?: string) => post({ arc: '1', stage: 5, seen: [], out: 0, ...(proof ? { proof } : {}), event: { type: 'say', text: 'What happened to him?' } });
    expect(await (await ask(killer)).json()).toEqual({ lines: ['Sit, boss.'], out: 2 });
    expect(calls[0].instructions).toContain(TRUTH['1'].after!.known);
    for (const proof of [undefined, innocent, 'partner']) {
      expect(((await (await ask(proof)).json()) as any).out).toBe(0);
      expect(calls.at(-1).instructions).not.toContain(TRUTH['1'].after!.known);
      expect(calls.at(-1).instructions).not.toContain('Fiore');
    }
  });

  it('has no grey file to reach for, and an arc whose last case is not written stays as it was', async () => {
    const { spy } = stubModel({});
    expect(await (await post({ arc: '1', stage: 5, seen: [], out: 2, proof: killer, event: { type: 'file' } })).json()).toEqual({ lines: [], out: 2 });
    const eight = (await (await post({ arc: '8', stage: 5, seen: [], out: 0, proof: killer, event: { type: 'file' } })).json()) as any;
    expect(eight.last).toEqual(TRUTH['8'].last);
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('his voice at the desk', () => {
  it('says a line at his own desk as a man between cases, not as one in a room of suspects or on the tour', () => {
    const at = (setting?: 'tour' | 'desk') => String((buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 'partner', mode: 'line', line: 'Coffee?', ...(setting ? { setting } : {}) }, env) as any).session?.instructions ?? JSON.stringify(buildLiveSession({ caseId: 'case_001', sdp: 'v=0', characterId: 'partner', mode: 'line', line: 'Coffee?', ...(setting ? { setting } : {}) }, env)));
    expect(at('desk')).toContain('no case is open');
    expect(at('desk')).not.toContain('Victorian London');
    expect(at('tour')).not.toContain('no case is open');
    expect(at()).not.toContain('no case is open');
  });
});
