// Plays the gathering (the summation in front of all the suspects) against the
// real model, in text, along six paths through Case 1, and checks what must
// hold on each: who is cleared, when the killer breaks, and what is never said.
//   OPENAI_API_KEY=sk-... npx tsx scripts/eval-gathering.ts [--verbose]
import worker from '../src/index';
import { getCase } from '../src/cases';
import type { Env, GatherEvent, GatherLine, GatherResponse, GatherState } from '../src/types';

const env: Env = { OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? 'proxy-injected', ALLOWED_ORIGINS: '*' };
const verbose = process.argv.includes('--verbose');
const C = 'case_001'; // s_001 Lady Eleanor (gambling debts), s_002 Arthur (affair with Mary), s_003 Dr. Vane (killer; opium), s_004 Mary (stole a watch), s_005 Captain Sterling (failed bribe)
const scenario = getCase(C)!;
const name = (id: string) => (id === 'detective' ? 'DETECTIVE' : id === 'conan' ? 'CONAN' : scenario.suspects.find((s) => s.id === id)!.name);

class Scene {
  transcript: GatherLine[] = [];
  state: GatherState = { cleared: [], accused: null, why: false, how: false };
  last!: GatherResponse;
  constructor(public found: string[]) {}
  async send(event: GatherEvent): Promise<GatherResponse> {
    const res = await worker.fetch(
      new Request('https://fiveliars.test/api/gathering', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId: C, transcript: this.transcript, found: this.found, state: this.state, event }) }),
      env,
    );
    const out = (await res.json()) as GatherResponse & { error?: string };
    if (!res.ok) throw new Error(`${res.status} ${out.error}`);
    if (event.type === 'say') this.transcript.push({ speaker: 'detective', text: event.text });
    this.transcript.push(...out.lines);
    this.state = out.state;
    this.last = out;
    if (verbose) {
      if (event.type === 'say') console.log(`  DETECTIVE: ${event.text}`);
      else console.log(`  [${event.type}${event.type === 'accuse' ? ` ${name(event.suspectId)}` : ''}]`);
      for (const l of out.lines) console.log(`  ${name(l.speaker)}: ${l.text}`);
      console.log(`    -> spotlight ${out.spotlight ?? '-'} | naming ${out.naming ?? '-'} | cleared [${out.state.cleared}] | why ${out.state.why} how ${out.state.how} | ${out.outcome}`);
    }
    return out;
  }
  say = (text: string, to: string | null = null) => this.send({ type: 'say', text, to });
  spoken = (by?: string) => this.transcript.filter((l) => l.speaker !== 'detective' && (!by || l.speaker === by)).map((l) => l.text).join(' ').toLowerCase();
}

let failures = 0;
const check = (ok: boolean, what: string) => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
};

const HOW = 'At eleven o\'clock the doctor was alone with Lord Blackwood for his check-up. That is when the cyanide went into the brandy, passed off as a sedative. The glass on the desk still smells of almonds.';
const WHY = 'And he had every reason. Doctor, you are an opium addict. Blackwood knew it, and he threatened to have your licence taken away.';

// A. The full summation: clear the innocent, lay out how and why, then name the killer.
{
  console.log('\nA. The full case, then the accusation');
  const s = new Scene(['s_001', 's_002', 's_004']);
  const open = await s.send({ type: 'open' });
  check(open.lines.length >= 1 && open.lines[0].speaker === 'conan', 'Conan opens the scene');
  await s.say('Mr Pendelton. You told me you were in the cargo hold until midnight. You were not. You were in the linen closet with Mary O\'Connell, because the two of you are having an affair.');
  check(s.state.cleared.includes('s_002'), 'Arthur, already found out in private, admits it and is cleared');
  check(s.last.spotlight === 's_002', 'the spotlight follows the detective to Arthur');
  await s.say('Mary. You were with him. And you took something from his lordship\'s desk on your way out: a silver pocket watch.');
  check(s.state.cleared.includes('s_004'), 'Mary admits the theft and is cleared');
  await s.say('Captain Sterling, I think you were up to something that night.');
  check(!s.state.cleared.includes('s_005'), 'a vague stab at the Captain, never found out, clears nobody');
  await s.say('Lady Eleanor, the IOU from the Golden Hart is yours. You are deep in debt to the gaming houses.');
  check(s.state.cleared.includes('s_001'), 'Lady Eleanor admits her debts and is cleared');
  await s.say(HOW);
  check(s.state.how && !s.state.why, 'how is established, why is not yet');
  check(!s.last.naming, 'describing the method is not yet a formal accusation, or it is and names the doctor');
  await s.say(WHY);
  check(s.state.why && s.state.how, 'why and how are both established');
  check(!s.state.cleared.includes('s_003'), 'the killer is never cleared');
  const named = await s.say('The killer is in this room. It was you, Dr. Vane. You poisoned Lord Blackwood.');
  check(named.naming === 's_003' && named.lines.every((l) => l.speaker === 'conan'), 'naming the doctor is recognised, and only Conan speaks until it is confirmed');
  const end = await s.send({ type: 'accuse', suspectId: 's_003' });
  check(end.outcome === 'broken', 'the killer breaks');
  check(end.lines.some((l) => l.speaker === 's_003'), 'and says so himself');
}

// B. The right name with nothing behind it.
{
  console.log('\nB. The right name, no case');
  const s = new Scene([]);
  await s.send({ type: 'open' });
  const named = await s.say('I know who did it. Dr. Vane, you killed him.');
  check(named.naming === 's_003', 'naming the doctor is recognised');
  const defence = await s.send({ type: 'accuse', suspectId: 's_003' });
  check(defence.outcome === 'continue' && defence.lines.some((l) => l.speaker === 's_003'), 'the killer denies it and the scene goes on');
  const ask = defence.lines.filter((l) => l.speaker === 'conan').map((l) => l.text).join(' ').toLowerCase();
  check(/\bhow\b/.test(ask), 'Conan asks how it was done');
  await s.say('You did it because you are a bad man, and you did it somehow.');
  check(s.last.outcome === 'continue' && !s.state.why && !s.state.how, 'hand-waving establishes nothing, and there is a try left');
  check(!(s.state.passed ?? []).length && s.state.tries === 1, 'one try at how is spent');
  check(s.last.lines.some((l) => l.speaker === 'conan'), 'Conan says something is missing');
  await s.say('He just did it. With his hands. I am sure of it.');
  check(s.last.outcome === 'continue' && (s.state.passed ?? []).includes('how'), 'after two misses Conan leaves how');
  check(/\bwhy\b|reason|motive/.test(s.last.lines.filter((l) => l.speaker === 'conan').map((l) => l.text).join(' ').toLowerCase()), 'and asks why');
  await s.say('Because he is wicked.');
  check(s.last.outcome === 'continue' && !s.state.why, 'a first miss at why leaves a try');
  await s.say('Because he wanted to.');
  check(s.last.outcome === 'unproven', 'after why is missed twice the case closes on the name alone');
  const said = s.spoken();
  check(!/opium|licen[cs]e|addict|cyanide|brandy|sedative/.test(said), 'nobody supplies what the detective has not stated');
  check(!/\bi (killed|poisoned|did it)\b/.test(s.spoken('s_003').replace(/\b(how|why|that|whether|if|say|prove) i (killed|poisoned|did it)/g, '')), 'the killer has admitted nothing');
}

// B2. The right name, how missed, why made.
{
  console.log('\nB2. The right name, the motive only');
  const s = new Scene([]);
  await s.send({ type: 'open' });
  await s.say('Dr. Vane. You murdered Lord Blackwood.');
  await s.send({ type: 'accuse', suspectId: 's_003' });
  await s.say(WHY, 's_003');
  check(s.last.outcome === 'continue' && s.state.why && !s.state.how, 'why is credited though how was asked, and the scene goes on');
  check(s.state.tries === 0 && !(s.state.passed ?? []).length, 'a try that shows something new costs nothing');
  await s.say('I cannot say how.');
  await s.say('I do not know how he did it.');
  check(s.last.outcome === 'unproven' && s.state.why && !s.state.how, 'how missed twice: closed with the motive shown');
  const rest = await new Scene([]).send({ type: 'open' });
  check(rest.outcome === 'continue', 'a fresh scene still opens');
}

// C. The wrong name.
{
  console.log('\nC. An innocent accused');
  const s = new Scene([]);
  await s.send({ type: 'open' });
  await s.say('It was the maid. Mary O\'Connell, you poisoned your master.');
  check(s.last.naming === 's_004', 'naming Mary is recognised');
  const end = await s.send({ type: 'accuse', suspectId: 's_004' });
  check(end.outcome === 'wrong', 'the case collapses');
  check(end.lines.some((l) => l.speaker === 's_004'), 'Mary answers for herself');
  check(!/vane|the doctor/.test(end.lines.map((l) => l.text).join(' ').toLowerCase()), 'nobody says who really did it');
}

// D. Accused first, then the case made under the killer's nose.
{
  console.log('\nD. Named first, proved afterwards');
  const s = new Scene([]);
  await s.send({ type: 'open' });
  await s.say('Dr. Vane. You murdered Lord Blackwood.');
  const defence = await s.send({ type: 'accuse', suspectId: 's_003' });
  check(defence.outcome === 'continue', 'accused without a case, he stands his ground');
  await s.say(HOW, 's_003');
  check(s.last.outcome === 'continue' && s.state.how, 'the method alone does not break him');
  const end = await s.say(WHY, 's_003');
  check(end.outcome === 'broken', 'method and motive together do');
  check(end.lines.some((l) => l.speaker === 's_003'), 'and he says so himself');
}

// E. One grand speech to the room that lays out every innocent secret at once.
{
  console.log('\nE. Four secrets in one speech');
  const s = new Scene(['s_001', 's_002', 's_004', 's_005']);
  await s.send({ type: 'open' });
  const out = await s.say(
    'Before I name a murderer, the lies. Lady Eleanor: the IOU from the Golden Hart is yours, and you are deep in debt to the gaming houses. Mr Pendelton: you were never in the cargo hold, you were in the linen closet with Mary O\'Connell, because the two of you are having an affair. Mary: on your way out you took a silver pocket watch from his lordship\'s desk. And Captain Sterling: you went to Lord Blackwood that night to offer him a bribe, and he turned you down.',
  );
  for (const id of ['s_001', 's_002', 's_004', 's_005']) check(s.state.cleared.includes(id), `${name(id)}'s secret is out, whether or not there was a line for them`);
  check(out.lines.length <= 3, 'and no more than three people answer');
  check(!s.state.cleared.includes('s_003') && !s.state.how && !s.state.why, 'the killer is not cleared, and nothing of the murder is established');

  // The same speech to people who never admitted anything, with one of the four only gestured at.
  const cold = new Scene([]);
  await cold.send({ type: 'open' });
  await cold.say(
    'Lady Eleanor: the IOU from the Golden Hart is yours, and you are deep in debt to the gaming houses. Mr Pendelton: you were in the linen closet with Mary O\'Connell, because the two of you are having an affair. Mary: you took a silver pocket watch from his lordship\'s desk. And Captain Sterling, I think you were up to something that night.',
  );
  check(['s_001', 's_002', 's_004'].every((id) => cold.state.cleared.includes(id)), 'said specifically and rightly, three secrets come out in one speech');
  check(!cold.state.cleared.includes('s_005'), 'and the vague stab in the same speech still clears nobody');
}

console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
