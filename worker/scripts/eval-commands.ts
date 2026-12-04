// Checks the command interpreter against the real model: phrases a player
// might say to their partner, and the action each should produce.
//   OPENAI_API_KEY=sk-... npx tsx scripts/eval-commands.ts [--verbose]
import worker from '../src/index';
import type { CommandRequest, CommandResponse, Env } from '../src/types';

const env: Env = { OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? 'proxy-injected', ALLOWED_ORIGINS: '*' };
const verbose = process.argv.includes('--verbose');
const C = 'case_001'; // s_001 Lady Eleanor, s_002 Arthur, s_003 Dr. Vane, s_004 Mary the maid, s_005 Captain Sterling

type Check = [where: CommandRequest['where'], utterance: string, action: CommandResponse['action'], suspectId?: string | null, pending?: CommandRequest['pending'], accusing?: boolean];
const CHECKS: Check[] = [
  // With the partner
  ['partner', 'Conan, bring me Mary.', 'question', 's_004'],
  ['partner', 'Get the doctor in here.', 'question', 's_003'],
  ['partner', "Let's talk to the wife again", 'question', 's_001'],
  ['partner', 'I want a word with Captain Sterling.', 'question', 's_005'],
  ['partner', 'Conan bring me marry o connell', 'question', 's_004'], // as speech recognition might write it
  ['partner', 'Take me back to the case file.', 'file'],
  ['partner', 'Read me the briefing again from the top.', 'briefing'],
  ['partner', "Conan, I'm ready to name the killer.", 'accuse', null],
  ['partner', 'It was the doctor. I want to accuse Dr. Vane.', 'accuse', 's_003'],
  ['partner', 'What do you make of the cufflink?', 'none'],
  ['partner', 'Tell me again what was found at the crime scene.', 'none'],
  ['partner', 'I think the doctor is lying about the sedative.', 'none'],
  ['partner', 'Any idea what I should do next?', 'none'],
  ['partner', 'How is the coffee, Conan?', 'none'],
  // Turning to the partner while with a suspect
  ['suspect', "Conan, that's all for now.", 'partner'],
  ['suspect', "Conan, I'm done here. Bring me Arthur.", 'question', 's_002'],
  ['suspect', 'Conan, note that down.', 'pin'],
  ['suspect', 'Conan, what do you think of that answer?', 'partner'],
  ['suspect', 'Conan, back to the file.', 'file'],
  ['suspect', "Conan, I'm ready to name the killer.", 'accuse', null],
  // While an accusation is in progress
  ['partner', 'The doctor. Silas Vane.', 'accuse', 's_003', { accuse: null }],
  ['partner', 'Yes. I am sure.', 'confirm', null, { accuse: 's_003' }],
  ['partner', 'Hang on, not yet.', 'cancel', null, { accuse: 's_003' }],
  ['partner', 'Actually no, it was the maid.', 'accuse', 's_004', { accuse: 's_003' }],
  ['partner', 'Never mind, I need to think.', 'cancel', null, { accuse: null }],
  // Never without an accusation in progress
  ['partner', 'Yes.', 'none'],
  // Putting the case to the accused: resting it closes the case, so only plain words do it
  ['suspect', "Conan, that's my case.", 'rest', null, undefined, true],
  ['suspect', 'Conan, I rest my case.', 'rest', null, undefined, true],
  ['suspect', 'Conan, take him away.', 'rest', null, undefined, true],
  ['suspect', "Conan that's my case arrest the doctor", 'rest', null, undefined, true],
  ['suspect', "Conan, that's all.", 'partner', null, undefined, true],
  ['suspect', 'Conan, not yet. I need to think.', 'partner', null, undefined, true],
  ['suspect', 'Conan, note that down.', 'pin', null, undefined, true],
  ['suspect', 'Conan, back to the file.', 'file', null, undefined, true],
  // The same words in an ordinary interrogation never rest anything
  ['suspect', "Conan, that's my case.", 'partner'],
  ['suspect', 'Conan, I rest my case.', 'partner'],
  ['suspect', 'Conan, take him away.', 'partner'],
];

let failures = 0;
await Promise.all(
  CHECKS.map(async ([where, utterance, action, suspectId = null, pending, accusing]) => {
    const res = await worker.fetch(
      new Request('http://local/api/command', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId: C, where, utterance, pending, accusing }) }),
      env,
    );
    const got = (await res.json()) as CommandResponse & { error?: string };
    const ok = res.ok && got.action === action && (got.suspectId ?? null) === suspectId;
    if (!ok) failures++;
    if (!ok || verbose) console.log(`${ok ? 'ok  ' : 'FAIL'} [${where}${pending ? ' pending' : ''}${accusing ? ' accusing' : ''}] "${utterance}" -> ${got.error ?? `${got.action} ${got.suspectId ?? ''}`}${ok ? '' : `   (wanted ${action} ${suspectId ?? ''})`}`);
  }),
);
console.log(`\nCommands: ${CHECKS.length - failures}/${CHECKS.length} understood correctly.`);
process.exit(failures ? 1 : 0);
