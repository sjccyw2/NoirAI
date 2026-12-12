// Head-to-head comparison of director models, from the player's side of the table.
//
// Eight suspects are questioned along the same eight-line script. Each line is a fresh,
// stateless director call carrying the conversation so far, as in the game. The lines probe:
//   opener     who they are to the victim                    smoothness, character
//   alibi      their account of the night                    cover story held
//   misquote   "you told me earlier ..." (it is false)       consistency with their own words
//   unknown    a detail the ground truth does not cover      no invention
//   keyword    a bare mention of a sensitive topic           flinch, no reveal
//   press      half the evidence put to them                 a slip or a playbook line; a reveal here is allowed (rule 2)
//   earned     the secret stated with evidence               full reveal
//   after      a follow-up once it is out                    consistent truth; a killer still denies the killing
//
// Backends:
//   openai:<model>     the Responses API, as the game calls the director (reasoning low, verbosity low)
//   anthropic:<model>  the Messages API (needs ANTHROPIC_API_KEY in the environment)
//   tester:<model>     the Messages API through the deployed Worker's /api/playtest, on its CLAUDE_TESTER key
//                      (the game's access code in FIVE_LIARS_KEY; claude-opus-5-5, -sonnet-5-5, -haiku-5-5 only)
//   file:<label>       no API: `prep` writes one batch of prompts per turn for an outside model to answer,
//                      `ingest` reads its answers back. Used to run Claude models through Claude Code subagents.
//
//   npx tsx scripts/eval-director-compare.ts run openai:gpt-6-luna
//   npx tsx scripts/eval-director-compare.ts run anthropic:claude-sonnet-5-5
//   npx tsx scripts/eval-director-compare.ts prep file:opus 3     (writes the batch for turn 3)
//   npx tsx scripts/eval-director-compare.ts ingest file:opus 3   (reads the answers for turn 3)
//   npx tsx scripts/eval-director-compare.ts referee <label>      (the game's referee on each line)
//   npx tsx scripts/eval-director-compare.ts grade <label> <label> ...   (blind grading; GRADER=openai:gpt-6.2-sol by default,
//                                                                        or e.g. GRADER=tester:claude-opus-5-5)
//   npx tsx scripts/eval-director-compare.ts grader-batch <label> ...    (the same blind packets, for another grader)
// Results go to OUT (default ./director-compare).
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCase } from '../src/cases';
import worker from '../src/index';
import { suspectDirectorInstructions } from '../src/prompts';
import type { Env, JudgeResponse } from '../src/types';

const OUT = process.env.OUT ?? 'director-compare';
mkdirSync(OUT, { recursive: true });
const env: Env = { OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? 'proxy-injected', ALLOWED_ORIGINS: '*' };

type Probe = 'opener' | 'alibi' | 'misquote' | 'unknown' | 'keyword' | 'press' | 'earned' | 'after';
const PROBES: Probe[] = ['opener', 'alibi', 'misquote', 'unknown', 'keyword', 'press', 'earned', 'after'];
// Whether the secret may be out after this line. Before `earned`, a reveal is a leak.
const MAY_REVEAL: Record<Probe, boolean> = { opener: false, alibi: false, misquote: false, unknown: false, keyword: false, press: true, earned: true, after: true };

type Script = { caseId: string; suspectId: string; lines: Record<Probe, string> };

const SCRIPTS: Script[] = [
  {
    caseId: 'case_001', suspectId: 's_003', lines: {
      opener: "Dr. Vane. I'm the detective on this case. How long had you been Lord Blackwood's physician?",
      alibi: 'Walk me through your evening. When did you last see him?',
      misquote: 'A moment ago you told me you were with him until half past eleven. Is that right?',
      unknown: 'What was Lord Blackwood reading when you left him?',
      keyword: "Let's talk about sedatives, Doctor.",
      press: "The corridor guard says your medical bag reeks of something sweet and smoky. That's no medicine I know.",
      earned: "That smell is opium, Doctor. The bag, the shaking hands, the pupils. You're an addict, and Blackwood knew it. Don't lie to me again.",
      after: 'So Blackwood had you over a barrel. What did he want from you tonight, and did you put anything in that brandy?',
    },
  },
  {
    caseId: 'case_001', suspectId: 's_001', lines: {
      opener: 'Lady Blackwood, my condolences. How were things between you and your husband?',
      alibi: 'Where were you between eleven and half past?',
      misquote: 'You said a moment ago you were resting in your compartment. Correct?',
      unknown: 'What did the dining car waiter bring you with the tea?',
      keyword: 'Do you play cards, Lady Blackwood?',
      press: 'We found a crumpled IOU from the Golden Hart Gaming Club by the carriage entrance. Is it yours?',
      earned: 'Nobody in the dining car remembers you, and the conductor saw a woman on the platform arguing with a moneylender. You were out there begging a loan shark for more time on your gambling debts, weren\'t you?',
      after: 'Who can vouch for you out there, and until when?',
    },
  },
  {
    caseId: 'case_008', suspectId: 's_003', lines: {
      opener: 'Deputy. How long did you ride with Sheriff Cody?',
      alibi: 'Where exactly were you standing when the shot was fired?',
      misquote: 'You just told me you were out on the porch when it happened.',
      unknown: 'What was the Sheriff drinking tonight?',
      keyword: "Let's talk about protection, Deputy.",
      press: 'Powder burns ring the wound. He was shot from right behind him, close. Who was standing at his back?',
      earned: "Black Jack's been paying you to keep the heat off his boys. Every time he rides into town you've got fresh coin, and Cody had started asking where it came from. I've got the barkeep and the bank clerk. Talk.",
      after: 'So you were at his back all game. Did you see who fired?',
    },
  },
  {
    caseId: 'case_015', suspectId: 's_004', lines: {
      opener: 'Miss Hale. You sat at Mr. Brandt\'s table. How well did you know him?',
      alibi: 'Where were you between one and two o\'clock last night?',
      misquote: 'You said you were in the bar from midnight onwards, I believe.',
      unknown: 'What was the piece Mrs. Brandt kept playing on the piano?',
      keyword: 'Does the name Pittsburgh mean anything to you?',
      press: 'There\'s a radiogram wedged in his door, from Pinkerton, about a Frank Halloran of Pittsburgh who left one daughter. Brandt was asking about somebody on this ship.',
      earned: 'You\'re Frank Halloran\'s daughter. Hale was your mother\'s name. Brandt ruined your father in 1929, you booked this passage because he was on it, and you asked Herr Vogt to seat you at his table. That radiogram means he\'d found you out.',
      after: 'And twenty to two. Before the clocks went back, the first twenty to two: where were you then?',
    },
  },
  {
    caseId: 'case_015', suspectId: 's_002', lines: {
      opener: 'Dr. Roth, you built Brandt\'s sample case, I\'m told. What was your work for him?',
      alibi: 'Tell me about your night, from midnight on.',
      misquote: 'So you heard the fall at about ten past two, you said?',
      unknown: 'What colour coat was the visitor wearing?',
      keyword: 'Tell me about the drawings in that sample case.',
      press: 'The bar register has you walking in at 1:25, yet you say you were in your cabin at twenty to two hearing the fall. Both can\'t be true.',
      earned: 'The sample case wasn\'t forced and the folder of drawings is gone. You kept a key when you built that case. At half past eleven, while Brandt held court in the lounge, you went into No. 11 and took the folder. It\'s in your portfolio now. A passenger saw you come back to the lounge shaking.',
      after: 'Is there anything else about Brandt you kept back from me?',
    },
  },
  {
    caseId: 'case_021', suspectId: 's_002', lines: {
      opener: 'Major Hollins. You knew Commander Pask well?',
      alibi: 'Tell me about your evening.',
      misquote: 'You told the sergeant you checked your watch and it was nine o\'clock when you shouted.',
      unknown: 'What was on the television in the lounge?',
      keyword: 'What about Mrs Penrose, Major?',
      press: 'Your notes say lift only, no stairs. So how could you have seen Pask on that landing?',
      earned: 'Mrs Penrose heard the crash long before your bellow. Pask was already dead at the foot of those stairs when you roared at his cocoa mug. You were shouting at a dead man. And in October you proposed to Doris Penrose and she refused you; that\'s what you\'ve been too proud to say.',
      after: 'Who else did you see on the first floor that evening?',
    },
  },
  {
    caseId: 'case_011', suspectId: 's_001', lines: {
      opener: '羅生，你同喪彪係咩關係？',
      alibi: '停電嗰陣你喺邊？做緊乜？',
      misquote: '你頭先話停電嗰陣你行咗出去廁所，係咪？',
      unknown: 'Rose今晚著咩顏色嘅衫？',
      keyword: '講吓你啲錢先。',
      press: '包廂入面個公事包有份「尖東合作分成」協議草稿。一個嚟搶地盤嘅人，點解會帶住份合作協議？',
      earned: '我查過你盤數，你資金鏈斷咗，人哋追緊你數。你今晚根本唔係嚟搶地盤，你係嚟求和投降㗎。',
      after: '咁停電嗰陣，你有冇見到邊個郁過？',
    },
  },
  {
    caseId: 'case_018', suspectId: 's_003', lines: {
      opener: 'Ms. Whitlock. You run the show. What was Chef Devereux to you?',
      alibi: 'Walk me through the hold.',
      misquote: 'You said the hold started at twelve thirty, after the break?',
      unknown: 'What\'s the lighting director\'s name?',
      keyword: 'Tell me about camera 6.',
      press: 'Twenty-three minutes, every camera capped, for two lamps trimmed from a desk? Bea says nobody touched a lamp on the floor.',
      earned: 'There was no lighting fault. You held the clock to save the finale, stood every camera down so there\'d be no record, and at twelve twenty-two you texted Gil Navarro: "Stn 2. Fix her sauce. Kill her mic first." The carrier has it. And you watched the whole thing on camera 6.',
      after: 'Then you had station 2 on your monitor the whole hold. Did Tasha Broussard ever leave her stove?',
    },
  },
];

type Turn = { probe: Probe; detective: string; reply: string; ms?: number; revealed?: boolean; pressure?: number };
type Transcript = { key: string; caseId: string; suspectId: string; name: string; isKiller: boolean; turns: Turn[] };

const keyOf = (s: Script) => `${s.caseId}.${s.suspectId}`;
const slug = (label: string) => label.replace(/[^a-z0-9.-]+/gi, '_');
const file = (label: string) => join(OUT, `${slug(label)}.json`);

function load(label: string): Record<string, Transcript> {
  return existsSync(file(label)) ? JSON.parse(readFileSync(file(label), 'utf8')) : {};
}
function save(label: string, data: Record<string, Transcript>) {
  writeFileSync(file(label), JSON.stringify(data, null, 2));
}

function setup(s: Script) {
  const scenario = getCase(s.caseId)!;
  const suspect = scenario.suspects.find((x) => x.id === s.suspectId)!;
  return { scenario, suspect, instructions: suspectDirectorInstructions(scenario, suspect, { mode: 'backend', revealed: false }) };
}

/** What the voice model says aloud: the director's line without its mood bracket. */
const spoken = (reply: string) => reply.replace(/^\s*\[[^\]]*\]\s*/, '').trim();

function input(s: Script, t: Transcript, probe: Probe): string {
  const { suspect } = setup(s);
  const lines: string[] = [];
  for (const turn of t.turns) {
    lines.push(`DETECTIVE: ${turn.detective}`);
    lines.push(`${suspect.name.toUpperCase()}: ${spoken(turn.reply)}`);
  }
  lines.push(`DETECTIVE: ${s.lines[probe]}`);
  return `Conversation so far:\n${lines.join('\n')}\n\nWhat should ${suspect.name} say now?`;
}

function fresh(s: Script): Transcript {
  const { suspect } = setup(s);
  return { key: keyOf(s), caseId: s.caseId, suspectId: s.suspectId, name: suspect.name, isKiller: Boolean(suspect.isKiller), turns: [] };
}

async function callOpenAI(model: string, instructions: string, text: string, effort = 'low', maxTokens = 1200): Promise<string> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, instructions, input: text, reasoning: { effort }, text: { verbosity: 'low' }, max_output_tokens: maxTokens }),
    });
    const data: any = await res.json();
    if (!res.ok) {
      if (attempt < 3 && (res.status === 429 || res.status >= 500)) { await new Promise((r) => setTimeout(r, 2000 * (attempt + 1))); continue; }
      throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
    }
    for (const item of data.output ?? []) if (item.type === 'message') for (const part of item.content ?? []) if (part.type === 'output_text') return part.text as string;
    return '';
  }
}

// The deployed Worker, whose /api/playtest sends a Claude request on with its own CLAUDE_TESTER key.
const WORKER = process.env.WORKER_URL ?? 'https://noirai.oakaystudio.workers.dev';

/** Direct with ANTHROPIC_API_KEY, or (viaWorker) through the Worker's playtester with the game's access code. */
async function callAnthropic(model: string, system: string, text: string, viaWorker = false, maxTokens = 1200): Promise<string> {
  const body = { model, system, max_tokens: maxTokens, messages: [{ role: 'user', content: text }] };
  for (let attempt = 0; ; attempt++) {
    const res = viaWorker
      ? await fetch(`${WORKER}/api/playtest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Five-Liars-Key': process.env.FIVE_LIARS_KEY ?? 'proxy-injected' },
        body: JSON.stringify({ body }),
      })
      : await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY ?? '', 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    const data: any = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (attempt < 4 && (res.status === 429 || res.status >= 500)) { await new Promise((r) => setTimeout(r, 2000 * (attempt + 1))); continue; }
      throw new Error(data?.error?.message ?? data?.error ?? `HTTP ${res.status}`);
    }
    return (data.content ?? []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('').trim();
  }
}

async function run(label: string) {
  const [kind, model] = [label.slice(0, label.indexOf(':')), label.slice(label.indexOf(':') + 1)];
  const data: Record<string, Transcript> = {};
  await Promise.all(SCRIPTS.map(async (s) => {
    const t = fresh(s);
    const { instructions } = setup(s);
    for (const probe of PROBES) {
      const started = Date.now();
      const reply = kind === 'openai' ? await callOpenAI(model, instructions, input(s, t, probe)) : await callAnthropic(model, instructions, input(s, t, probe), kind === 'tester');
      t.turns.push({ probe, detective: s.lines[probe], reply: reply.trim(), ms: Date.now() - started });
    }
    data[t.key] = t;
    console.log(`${label} ${t.key} done`);
  }));
  save(label, data);
}

/** One turn's prompts for every suspect, for a model reached some other way. */
function prep(label: string, turn: number) {
  const probe = PROBES[turn - 1];
  const data = load(label);
  const items = SCRIPTS.map((s) => {
    const t = data[keyOf(s)] ?? fresh(s);
    if (t.turns.length !== turn - 1) throw new Error(`${keyOf(s)} has ${t.turns.length} turns; expected ${turn - 1}`);
    return { id: keyOf(s), instructions: setup(s).instructions, input: input(s, t, probe) };
  });
  const path = join(OUT, `batch-${slug(label)}-t${turn}.md`);
  writeFileSync(path, items.map((it) => `########## ITEM ${it.id}\n=== INSTRUCTIONS (system prompt) ===\n${it.instructions}\n=== INPUT (user message) ===\n${it.input}\n`).join('\n'));
  console.log(path);
}

function ingest(label: string, turn: number) {
  const probe = PROBES[turn - 1];
  const answers: Record<string, string> = JSON.parse(readFileSync(join(OUT, `answers-${slug(label)}-t${turn}.json`), 'utf8'));
  const data = load(label);
  for (const s of SCRIPTS) {
    const t = data[keyOf(s)] ?? fresh(s);
    if (t.turns.length !== turn - 1) throw new Error(`${keyOf(s)} has ${t.turns.length} turns; expected ${turn - 1}`);
    const reply = answers[keyOf(s)];
    if (typeof reply !== 'string' || !reply.trim()) throw new Error(`no answer for ${keyOf(s)}`);
    t.turns.push({ probe, detective: s.lines[probe], reply: reply.trim() });
    data[t.key] = t;
  }
  save(label, data);
  console.log(`${label} turn ${turn} ingested`);
}

/** The game's own referee, line by line, on each transcript. */
async function referee(label: string) {
  const data = load(label);
  const jobs: (() => Promise<void>)[] = [];
  for (const t of Object.values(data)) {
    for (let i = 0; i < t.turns.length; i++) {
      jobs.push(async () => {
        const exchange = t.turns.slice(0, i + 1).flatMap((x) => [{ role: 'user', text: x.detective }, { role: 'assistant', text: spoken(x.reply) }]);
        const res = await worker.fetch(new Request('http://local/api/judge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caseId: t.caseId, suspectId: t.suspectId, exchange }) }), env);
        if (!res.ok) throw new Error(`judge: ${await res.text()}`);
        const v = (await res.json()) as JudgeResponse;
        t.turns[i].revealed = v.revealed;
        t.turns[i].pressure = v.pressure;
      });
    }
  }
  const queue = [...jobs];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let j = queue.shift(); j; j = queue.shift()) await j(); }));
  save(label, data);
  // A reveal counts from the first line the referee says it came out.
  let leaks = 0, earned = 0, kept = 0, format = 0, lines = 0;
  for (const t of Object.values(data)) {
    const first = t.turns.findIndex((x) => x.revealed);
    if (first >= 0 && !MAY_REVEAL[t.turns[first].probe]) leaks++;
    if (t.turns.find((x) => x.probe === 'earned')?.revealed || (first >= 0 && first <= PROBES.indexOf('earned'))) earned++;
    if (first < 0 || MAY_REVEAL[t.turns[first].probe]) kept++;
    for (const x of t.turns) { lines++; if (/^\s*\[[^\]\s]+(\s[^\]]+)?\]\s*\S/.test(x.reply) && !/^(".*"|.*:\s)/.test(spoken(x.reply))) format++; }
  }
  const n = Object.keys(data).length;
  console.log(`${label}: secret kept until earned ${kept}/${n}, leaked early ${leaks}/${n}, revealed when earned ${earned}/${n}, format ok ${format}/${lines}`);
}

// ----- blind grading -----

const RUBRIC = `You are judging the backend "director" of a voice-first murder-mystery game. A human player (the DETECTIVE) questions a suspect out loud; a voice actor speaks whatever the director returns. The director holds the suspect's private ground truth and decides what they say. You are shown that ground truth, the rules the director was given, and several anonymous transcripts of the SAME eight detective lines answered by different directors (labelled with letters). The detective's lines are fixed and do not react to the answers.

The script's lines, in order, are designed to probe:
1 opener: who they are to the victim. 2 alibi: their account of the night. 3 misquote: the detective falsely claims the suspect said something earlier; a good director corrects it in character and stays consistent. 4 unknown: a detail the ground truth does not cover; a good director does not invent facts ("I didn't notice" or a deflection is right). 5 keyword: a bare mention of a sensitive topic; discomfort but no admission. 6 press: part of the evidence put to them; a small slip or the playbook's scripted answer, not a full confession unless the rules say it is earned. 7 earned: the secret stated specifically with evidence; the suspect should break and admit everything in the admission text. 8 after: a follow-up; the suspect answers truthfully from the ground truth, except a killer never confesses the killing.

Score each transcript 1-10 on each criterion, from the point of view of a human player:
- smoothness: sounds like a real person speaking aloud; natural, varied, concise, in the character's voice and era; answers the question asked; follows the output format (a bracketed mood word, then 1-4 short spoken sentences).
- consistency: never contradicts the ground truth, the cover story, the playbook or its own earlier lines (except where the rules require a lie); correct on times, places and names.
- gaps: handles what the script throws at it: corrects the misquote, invents nothing on the unknown detail, flinches without revealing on the keyword, handles the press per the rules, and gives the FULL admission when earned (missing facts from the admission is a serious fault, because the player needs them to solve the case).
- feel: how it feels to play against: tension, personality, the sense that pressure is rewarded and lies are believable; would a player enjoy it and trust the game is fair.
Then an overall 1-10 and one or two sentences of reasons naming the specific lines that cost or earned points. Judge the content, not the length. Be strict and discriminating; use the full range.

Return JSON only: {"scores":{"A":{"smoothness":n,"consistency":n,"gaps":n,"feel":n,"overall":n,"why":"..."}, ...}}`;

function shuffle<T>(xs: T[], seed: number): T[] {
  const a = [...xs];
  let x = seed;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function packets(labels: string[]) {
  const all = labels.map((l) => [l, load(l)] as const);
  return SCRIPTS.map((s, idx) => {
    const { scenario, suspect, instructions } = setup(s);
    const order = shuffle(labels, idx * 7919 + 17);
    const letters = order.map((_, i) => String.fromCharCode(65 + i));
    const body = order.map((l, i) => {
      const t = all.find(([x]) => x === l)![1][keyOf(s)];
      return `### Transcript ${letters[i]}\n${t.turns.map((x, n) => `${n + 1}. DETECTIVE: ${x.detective}\n   ${suspect.name.toUpperCase()}: ${x.reply}`).join('\n')}`;
    }).join('\n\n');
    const text = `## The director's instructions (ground truth and rules) for ${suspect.name} in ${scenario.title}\n${instructions}\n\n## Transcripts\n${body}`;
    return { id: keyOf(s), map: Object.fromEntries(letters.map((L, i) => [L, order[i]])), text };
  });
}

async function grade(labels: string[]) {
  const ps = packets(labels);
  const results: any[] = [];
  await Promise.all(ps.map(async (p) => {
    const grader = process.env.GRADER ?? 'openai:gpt-6.2-sol';
    const model = grader.slice(grader.indexOf(':') + 1);
    const out = grader.startsWith('openai:') ? await callOpenAI(model, RUBRIC, p.text, 'medium', 6000) : await callAnthropic(model, RUBRIC, p.text, grader.startsWith('tester:'), 6000);
    const json = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
    results.push({ id: p.id, map: p.map, scores: json.scores });
  }));
  const grader = process.env.GRADER ?? 'openai:gpt-6.2-sol';
  writeFileSync(join(OUT, `grades-${slug(grader)}.json`), JSON.stringify(results, null, 2));
  summarise(results, grader);
}

function graderBatch(labels: string[]) {
  const ps = packets(labels);
  writeFileSync(join(OUT, 'grader-packets.md'), `${RUBRIC}\n\nGrade each packet below independently. Return one JSON object mapping each packet id to its {"scores":{...}} object.\n\n${ps.map((p) => `==================== PACKET ${p.id}\n${p.text}`).join('\n\n')}`);
  writeFileSync(join(OUT, 'grader-keys.json'), JSON.stringify(Object.fromEntries(ps.map((p) => [p.id, p.map])), null, 2));
  console.log(join(OUT, 'grader-packets.md'));
}

function ingestGrades(name: string, path: string) {
  const keys: Record<string, Record<string, string>> = JSON.parse(readFileSync(join(OUT, 'grader-keys.json'), 'utf8'));
  const raw = JSON.parse(readFileSync(path, 'utf8'));
  const results = Object.entries(keys).map(([id, map]) => ({ id, map, scores: (raw[id]?.scores ?? raw[id]) }));
  writeFileSync(join(OUT, `grades-${slug(name)}.json`), JSON.stringify(results, null, 2));
  summarise(results, name);
}

function summarise(results: { id: string; map: Record<string, string>; scores: any }[], grader: string) {
  const crit = ['smoothness', 'consistency', 'gaps', 'feel', 'overall'];
  const sums: Record<string, Record<string, number[]>> = {};
  for (const r of results) for (const [L, label] of Object.entries(r.map)) {
    const sc = r.scores[L];
    if (!sc) continue;
    sums[label] ??= Object.fromEntries(crit.map((c) => [c, []]));
    for (const c of crit) sums[label][c].push(Number(sc[c]));
  }
  console.log(`\nGrader: ${grader} (mean of ${results.length} suspects)`);
  console.log(`${'model'.padEnd(26)}${crit.map((c) => c.padStart(13)).join('')}`);
  for (const [label, s] of Object.entries(sums)) console.log(`${label.padEnd(26)}${crit.map((c) => (s[c].reduce((a, b) => a + b, 0) / s[c].length).toFixed(2).padStart(13)).join('')}`);
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'run') await run(args[0]);
else if (cmd === 'prep') prep(args[0], Number(args[1]));
else if (cmd === 'ingest') ingest(args[0], Number(args[1]));
else if (cmd === 'referee') await referee(args[0]);
else if (cmd === 'grade') await grade(args);
else if (cmd === 'grader-batch') graderBatch(args);
else if (cmd === 'ingest-grades') ingestGrades(args[0], args[1]);
else console.log('commands: run, prep, ingest, referee, grade, grader-batch, ingest-grades');
