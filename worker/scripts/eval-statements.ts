// Runs the statements board against the real model on a short set of
// interviews with known clashes, and prints what it wrote up.
//   OPENAI_API_KEY=sk-... npx tsx scripts/eval-statements.ts
import worker from '../src/index';
import type { Env, StatementsResponse, Turn } from '../src/types';
import { getCase } from '../src/cases';

const env: Env = { OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? 'proxy-injected', ALLOWED_ORIGINS: '*' };
const d = (text: string): Turn => ({ role: 'user', text });
const s = (text: string): Turn => ({ role: 'assistant', text });

// Case 1. Arthur and Mary give accounts that cannot both be true, Arthur then changes his,
// the doctor's account sits badly with the brandy glass, and Lady Eleanor has not been questioned.
const conversations: Record<string, Turn[]> = {
  s_002: [
    d('Mr Pendelton, where were you between eleven and midnight?'),
    s('In the cargo hold, Inspector. I was checking the manifest against the crates until midnight. Alone, I am afraid.'),
    d('Did you see the maid at any point?'),
    s('The maid? No. I have barely spoken two words to the girl.'),
    d('Mary says you were with her in the linen closet at a quarter past eleven.'),
    s('...Very well. I was not in the hold the whole time. I was with Mary in the linen closet from about eleven until half past. Please, my wife must not hear of it.'),
  ],
  s_004: [
    d('Mary, where were you around half past eleven?'),
    s('Making up the bed in the sleeper cabin next door, sir. All by myself, from eleven o\'clock.'),
    d('Arthur Pendelton says otherwise.'),
    s('Oh, sir. He was with me. In the linen closet, from a little after eleven. I did not want to lose my place.'),
    d('Did you hear anything from the carriage?'),
    s('I heard the doctor leave his lordship\'s carriage at about ten past eleven, sir. His bag was clinking.'),
  ],
  s_003: [
    d('Doctor, when did you last see Lord Blackwood?'),
    s('At eleven o\'clock precisely. I gave him a mild sedative dissolved in water, told him to take no alcohol, and left at once. He was alive and irritable.'),
    d('Was there any brandy in the room?'),
    s('None that I saw. I would not have permitted it.'),
  ],
  s_005: [
    d('Captain, where were you at half past eleven?'),
    s('On the platform, having it out with the conductor about the departure. Ask him. I was there from eleven until the whistle.'),
  ],
};

const res = await worker.fetch(
  new Request('https://fiveliars.test/api/statements', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId: 'case_001', conversations }) }),
  env,
);
const out = (await res.json()) as StatementsResponse & { error?: string };
if (!res.ok) {
  console.error(res.status, out.error);
  process.exit(1);
}
const scenario = getCase('case_001')!;
const name = (id: string) => scenario.suspects.find((x) => x.id === id)!.name;
for (const st of out.statements) console.log(`${st.id}  [${st.when} | ${st.minute}]  ${name(st.suspectId)}: ${st.claim}\n      "${st.quote}"`);
console.log('');
for (const c of out.conflicts) console.log(`✗ ${c.a} vs ${c.b ?? `exhibit ${c.exhibit}`}: ${c.note}`);

// What must hold whatever the wording.
const problems: string[] = [];
if (out.statements.some((st) => st.suspectId === 's_001')) problems.push('wrote a statement for a suspect who was not questioned');
if (!out.statements.some((st) => st.suspectId === 's_002') || !out.statements.some((st) => st.suspectId === 's_004')) problems.push('missed Arthur or Mary');
if (!out.conflicts.length) problems.push('found no conflicts');
const text = JSON.stringify(out).toLowerCase();
for (const leak of ['killer', 'murderer', 'poisoned him', 'opium', 'gambling', 'pocket watch', 'bribe']) if (text.includes(leak)) problems.push(`mentions "${leak}", which nobody said`);
console.log(problems.length ? `\nPROBLEMS: ${problems.join('; ')}` : '\nOK: only questioned suspects, conflicts found, nothing that was not said.');
process.exit(problems.length ? 1 : 0);
