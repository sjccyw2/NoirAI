// Developer mode's playtester: a model plays a case in text, as one of the people the game might reach, through
// the game's own screens, while you watch.
//
// It plays as a player does. It types into the same boxes, presses the same keys and goes where the case file
// leads, and it is told only what those screens show: the briefing, the exhibits, what is said in each room, the
// notes. Nothing it is told comes from the case's hidden side until the verdict is read out, as it is to a
// player. Each move comes with what the persona is thinking, which the panel shows as it goes. When the case
// closes (or the persona gives up), it steps out of the game and writes a playtester's feedback, and the whole
// session can be downloaded as a report.
//
// The model is called from this browser with the developer's own Anthropic key, kept in this browser
// (localStorage) and sent nowhere else. This file is fetched only when a playtest is started (dev.ts).
import Anthropic from '@anthropic-ai/sdk';
import { PARTNER, PARTNER_FIRST, PARTNER_NAME, caseById, caseNumber, scenesOf } from './cases';
import { gradeOf } from './grade';
import type { PublicCase } from './shared';
import { type View, pathOf, useStore } from './store';
import { useTour } from './tour';
import { watch } from './watch';
import { MODELS, type ModelId, type Persona } from './personas';
import { asking } from '../../worker/src/gather';
import { API_BASE, accessCode } from './api';

/** Moves allowed in one playtest before it is wound up. A thorough player needs about eighty. */
const MOVES = 160;
/** How long the screen is left alone after a move, so that whoever is watching can read it. */
const BEAT_MS = 900;

// ---- What a run reports ----

export type Kind = 'thought' | 'act' | 'see' | 'note' | 'error' | 'feedback';
export interface Entry {
  kind: Kind;
  text: string;
}

export interface Run {
  persona: Persona;
  caseId: string;
  model: ModelId;
  entries: Entry[];
  outcome: string;
  feedback: string;
  moves: number;
  cost: number;
  report: string;
}

// ---- Small helpers ----

const store = () => useStore.getState();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const short = (text: string, n = 160) => (text.length > n ? `${text.slice(0, n - 1).trimEnd()}…` : text);

/** Waits until `test` holds, or `ms` passes. True if it held. */
async function until(test: () => boolean, ms = 90_000, every = 150): Promise<boolean> {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (test()) return true;
    await sleep(every);
  }
  return test();
}

const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
/** A key or button by what it is called to a screen reader. */
const button = (label: string) => $$<HTMLButtonElement>('button').find((b) => b.getAttribute('aria-label') === label && !b.disabled);

/** Types a line into the box on screen and sends it, a few letters at a time, as a person would. */
async function type(text: string): Promise<boolean> {
  const input = $<HTMLInputElement>('form.say input');
  if (!input || input.disabled || !input.form) return false;
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  const step = Math.max(1, Math.ceil(text.length / 30));
  for (let i = step; i < text.length + step; i += step) {
    set.call(input, text.slice(0, i));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await sleep(30);
  }
  await sleep(150);
  input.form.requestSubmit();
  return true;
}

/** A room is waiting on a reply. */
const thinking = () => Boolean($('.recorder-thinking'));

// ---- The player's side of the screens ----

class Table {
  /** How many lines of each record have already been told to the model. */
  private told = new Map<string, number>();
  /** The address of the screen the model was last told about. */
  private shown = '';
  private toast = '';

  constructor(private c: PublicCase) {}

  private get state() {
    return store().caseState(this.c.id);
  }
  private nameOf = (id: string) => (id === PARTNER || id === 'conan' ? PARTNER_FIRST : (this.c.suspects.find((s) => s.id === id)?.name ?? id));

  /** The lines of a record not yet told, marking them told. */
  private fresh<T>(key: string, lines: T[]): T[] {
    const from = this.told.get(key) ?? 0;
    this.told.set(key, lines.length);
    return lines.length < from ? lines : lines.slice(from);
  }

  /** Marks a record as told without telling it, for one the player has not got on screen. */
  private skip(key: string, lines: unknown[]) {
    this.told.set(key, lines.length);
  }

  private sceneLog(at: number) {
    return (at ? this.state.sceneLogs?.[at] : this.state.sceneLog) ?? [];
  }

  /** Every exhibit, numbered as in the case file. */
  exhibits(full: boolean): string {
    const found = new Set(this.state.found ?? []);
    return this.c.crimeScene.clues
      .map((clue, i) => `E${i + 1}${this.c.scene && found.has(i) ? ' (found by you)' : ''}: ${full ? clue : short(clue, 220)}`)
      .join('\n');
  }

  notes(): string {
    const s = this.state;
    const parts: string[] = [];
    const statements = [...(s.board?.statements ?? [])].sort((a, b) => (a.minute ?? 1e9) - (b.minute ?? 1e9));
    if (statements.length) {
      parts.push('Statements (who says they were where):');
      for (const st of statements) parts.push(`- ${this.nameOf(st.suspectId)}, ${st.when}: ${st.claim}`);
    }
    const conflicts = s.board?.conflicts ?? [];
    if (conflicts.length) {
      parts.push('Things that do not fit:');
      conflicts.forEach((cf, i) => parts.push(`${i + 1}. ${cf.note}${cf.exhibit ? ` (exhibit ${cf.exhibit})` : ''}`));
    }
    const secrets = Object.entries(s.revealed);
    if (secrets.length) {
      parts.push('Secrets given up:');
      for (const [id, secret] of secrets) parts.push(`- ${this.nameOf(id)}: ${secret}`);
    }
    if (s.pins.length) {
      parts.push('Lines you pinned:');
      s.pins.forEach((p) => parts.push(`- ${p.source} said: ${p.text}`));
    }
    if (!parts.length) parts.push('Your notes are empty so far. The statements are written up here from your interviews, on the case file.');
    return parts.join('\n');
  }

  /** The notes a suspect can be shown, numbered as `show_evidence` takes them. */
  private shownNotes(characterId: string) {
    return this.state.pins.filter((p) => p.sourceId !== characterId);
  }

  /** What is on screen, in full: told when the player arrives somewhere. */
  look(): string {
    const view = store().view;
    this.shown = pathOf(view);
    const c = this.c;
    const s = this.state;
    switch (view.name) {
      case 'board': {
        const places = scenesOf(c);
        const found = new Set(s.found ?? []);
        const pressure = ['questioned', 'uneasy', 'rattled', 'broken'];
        return [
          `SCREEN: the case file of "${c.title}".`,
          `Victim: ${c.crimeScene.victimName}. ${c.crimeScene.causeOfDeath}. ${c.crimeScene.location}, ${c.crimeScene.timeOfDeath}.`,
          'Persons of interest:',
          ...c.suspects.map((p) => {
            const lines = s.log[p.id]?.length ?? 0;
            const mark = s.revealed[p.id] ? 'secret out' : lines ? pressure[s.pressure[p.id] ?? 0] : 'not yet questioned';
            return `- ${p.name}, ${p.role} [${mark}]`;
          }),
          places.length
            ? `Places to walk: ${places.map((pl, i) => `${pl.name ?? 'The scene'} (${pl.hotspots.filter((h) => found.has(h.clue)).length} of ${pl.hotspots.length} exhibits found${i ? '' : ''})`).join('; ')}.`
            : '',
          'Exhibits (long ones are folded; read "exhibits" for every word):',
          this.exhibits(false),
          `Notes: ${s.board?.statements.length ?? 0} statements, ${s.board?.conflicts.length ?? 0} things that do not fit, ${Object.keys(s.revealed).length} secrets, ${s.pins.length} pinned lines (read "notes").`,
          'From here you can go to a suspect, to Conan\'s desk, back to the scene, or gather the suspects. The briefing can be read again.',
        ]
          .filter(Boolean)
          .join('\n');
      }
      case 'scene': {
        const at = view.at ?? 0;
        const place = scenesOf(c)[at];
        const found = new Set(s.found ?? []);
        const log = this.sceneLog(at);
        this.skip(`scene:${at}`, log);
        const left = place.hotspots.filter((h) => !found.has(h.clue)).length;
        const said = $('.walk-line')?.textContent?.trim();
        return [
          `SCREEN: the crime scene${place.name ? `, ${place.name}` : ''}, a picture you can look round, with ${PARTNER_NAME} beside you.`,
          `${place.hotspots.length - left} of ${place.hotspots.length} exhibits found here. ${left ? `${left} thing${left === 1 ? '' : 's'} still glint${left === 1 ? 's' : ''}, waiting to be examined.` : 'Nothing else glints.'}`,
          said ? `${PARTNER_FIRST} says: "${said}"` : '',
          $('.walk-on') ? `A button reads "${$('.walk-on')!.textContent}".` : '',
          `You can examine what glints, type a question to ${PARTNER_FIRST} about anything here, or go back to the case file.`,
        ]
          .filter(Boolean)
          .join('\n');
      }
      case 'room': {
        const id = view.characterId;
        const log = s.log[id] ?? [];
        const earlier = log.length;
        this.skip(`log:${id}`, log);
        if (id === PARTNER) {
          const last = log.at(-1);
          return [
            `SCREEN: ${PARTNER_NAME}'s desk. Your partner, ready to talk the case over or run an errand ("${PARTNER_FIRST}, bring me <name>", "back to the case file", "let's bring the suspects in").`,
            earlier > 1 ? `${earlier} lines are already in the transcript of this room.` : '',
            last?.role === 'assistant' ? `${PARTNER_FIRST} says: "${last.text}"` : '',
          ]
            .filter(Boolean)
            .join('\n');
        }
        const p = c.suspects.find((x) => x.id === id)!;
        const notes = this.shownNotes(id);
        return [
          `SCREEN: an interrogation room. ${p.name}, ${p.role}, sits across the table. Type to question them.`,
          s.revealed[id] ? `They have already given up their secret: ${s.revealed[id]}` : '',
          earlier ? `${earlier} lines are already in the transcript of this room (read "transcript").` : 'You have not questioned them before.',
          `Evidence you can put in front of them: exhibits E1 to E${c.crimeScene.clues.length}${notes.length ? `, and notes ${notes.map((n, i) => `N${i + 1} (${n.source}: "${short(n.text, 70)}")`).join(', ')}` : ''}.`,
          `Start a line with "${PARTNER_FIRST}," to speak to your partner instead ("${PARTNER_FIRST}, that's all", "${PARTNER_FIRST}, note that").`,
        ]
          .filter(Boolean)
          .join('\n');
      }
      case 'gathering': {
        const g = watch.gathering;
        const lines = g?.transcript() ?? [];
        this.told.set('gather', 0);
        return [
          `SCREEN: the gathering. All five suspects in one room under one lamp, ${PARTNER_FIRST} at your side. Type to speak to the room. Accuse when you are ready; then ${PARTNER_FIRST} will ask how and why.`,
          `In the room: ${c.suspects.map((p) => `${p.name} (${p.role})`).join(', ')}.`,
          this.gatherNews(lines),
        ]
          .filter(Boolean)
          .join('\n');
      }
      case 'verdict':
        return verdictOf(c.id) ?? 'SCREEN: the verdict.';
      default:
        return `SCREEN: ${view.name}.`;
    }
  }

  private gatherNews(lines = watch.gathering?.transcript() ?? []): string {
    const g = watch.gathering;
    const out = this.fresh('gather', lines)
      .filter((l) => l.speaker !== 'detective')
      .map((l) => `${this.nameOf(l.speaker)}: "${l.text}"`);
    if (g) {
      const st = g.scene();
      const facts = [
        st.cleared.length ? `secrets aired: ${st.cleared.map(this.nameOf).join(', ')}` : '',
        st.accused ? `accused: ${this.nameOf(st.accused)}` : '',
        st.how ? 'how it was done: shown' : '',
        st.why ? 'why: shown' : '',
      ].filter(Boolean);
      if (facts.length) out.push(`(Where the case stands: ${facts.join('; ')}.)`);
      const q = asking(st);
      if (q && !g.over()) out.push(`(${PARTNER_FIRST} is waiting for you to explain ${q === 'how' ? 'how it was done' : 'why they did it'}.)`);
      const naming = g.naming();
      if (naming === null) out.push(`(On screen: "Who killed ${this.c.crimeScene.victimName}? Type the name, or tap them." with a "Not yet" button.)`);
      else if (naming) out.push(`(On screen: "You are accusing ${this.nameOf(naming)} of murder. Type yes to make it formal. There is no taking it back." with buttons "Yes, I accuse" and "Not yet".)`);
      if (g.over()) out.push('(The case is closed.)');
    }
    return out.join('\n');
  }

  /** What changed since the model was last told: a new screen in full, or the new lines on this one. */
  news(): string {
    const view = store().view;
    const parts: string[] = [];
    const toast = $('.toast')?.textContent?.trim() ?? '';
    if (toast && toast !== this.toast) parts.push(`(A note pops up: "${toast}")`);
    this.toast = toast;
    if (pathOf(view) !== this.shown) {
      parts.push(this.look());
      return parts.join('\n');
    }
    if (view.name === 'room') {
      const who = view.characterId === PARTNER ? PARTNER_FIRST : this.nameOf(view.characterId);
      for (const l of this.fresh(`log:${view.characterId}`, this.state.log[view.characterId] ?? [])) {
        if (l.role === 'assistant') parts.push(`${who}: "${l.text}"`);
      }
      if (this.state.revealed[view.characterId] && !this.told.has(`secret:${view.characterId}`)) {
        this.told.set(`secret:${view.characterId}`, 1);
        parts.push(`(Your notes now hold ${who}'s secret: ${this.state.revealed[view.characterId]})`);
      }
    } else if (view.name === 'scene') {
      for (const l of this.fresh(`scene:${view.at ?? 0}`, this.sceneLog(view.at ?? 0))) {
        if (l.role === 'assistant') parts.push(`${PARTNER_FIRST}: "${l.text}"`);
      }
    } else if (view.name === 'gathering') {
      const news = this.gatherNews();
      if (news) parts.push(news);
    }
    if (!parts.length) parts.push('(Nothing new happens.)');
    return parts.join('\n');
  }

  /** The exhibits found since `before`, as their cards read. */
  finds(before: number[]): string {
    const now = this.state.found ?? [];
    const spots = scenesOf(this.c).flatMap((p) => p.hotspots);
    return now
      .filter((n) => !before.includes(n))
      .map((n) => {
        const h = spots.find((x) => x.clue === n);
        return `(New exhibit E${n + 1}${h ? `, ${h.label}` : ''}: ${h?.line ?? this.c.crimeScene.clues[n]})`;
      })
      .join('\n');
  }

  transcript(): string {
    const view = store().view;
    if (view.name === 'room') {
      const who = view.characterId === PARTNER ? PARTNER_FIRST : this.nameOf(view.characterId);
      const log = this.state.log[view.characterId] ?? [];
      return log.length ? log.map((l) => `${l.role === 'assistant' ? who : l.role === 'evidence' ? 'You showed' : 'You'}: ${l.text}`).join('\n') : 'Nothing has been said in this room yet.';
    }
    if (view.name === 'scene') return this.sceneLog(view.at ?? 0).map((l) => `${l.role === 'assistant' ? PARTNER_FIRST : 'You'}: ${l.text}`).join('\n') || 'Nothing said here yet.';
    if (view.name === 'gathering') return (watch.gathering?.transcript() ?? []).map((l) => `${l.speaker === 'detective' ? 'You' : this.nameOf(l.speaker)}: ${l.text}`).join('\n') || 'Nothing said yet.';
    return 'There is no transcript on this screen.';
  }

  noteFor(characterId: string, n: number) {
    return this.shownNotes(characterId)[n - 1];
  }
}

// ---- The moves ----

type Input = Record<string, string>;

function tools(c: PublicCase): Anthropic.Beta.Messages.BetaTool[] {
  const thought = { type: 'string', description: 'What is going through your head right now, as this person, in their own voice. One or two short sentences.' };
  const places = scenesOf(c).map((p, i) => `Scene: ${p.name ?? (i ? `Place ${i + 1}` : 'The scene')}`);
  const tool = (name: string, description: string, props: Record<string, unknown> = {}): Anthropic.Beta.Messages.BetaTool => ({
    name,
    description,
    strict: true,
    input_schema: { type: 'object', properties: { thought, ...props }, required: ['thought', ...Object.keys(props)], additionalProperties: false },
  });
  return [
    tool('say', 'Type a line into the box on screen and send it. In a suspect\'s room it is a question to them; at Conan\'s desk or the scene it is to Conan; at the gathering it is to the whole room.', {
      text: { type: 'string', description: 'Exactly what you type.' },
    }),
    tool('go', 'Go somewhere, the way the game\'s buttons take you: the case file, a suspect\'s room, Conan\'s desk, a place at the scene, or the gathering (where you make your case to everyone at once).', {
      to: { type: 'string', enum: ['Case file', "Conan's desk", 'Gather the suspects', ...places, ...c.suspects.map((s) => s.name)] },
    }),
    tool('examine', 'At the scene: look at the next thing that glints and has not been examined yet.'),
    tool('show_evidence', 'In a suspect\'s room: put an exhibit (E1, E2, …) or one of your notes (N1, N2, … as listed when you came in) in front of them without a word.', {
      item: { type: 'string', description: 'E3, N1, …' },
    }),
    tool('pin', 'Pin the last thing said in this room to your notes, to keep it.'),
    tool('read', 'Read something on screen: the case briefing, every exhibit in full, your notes (statements, what does not fit, secrets, pinned lines), or the transcript of this room.', {
      what: { type: 'string', enum: ['briefing', 'exhibits', 'notes', 'transcript'] },
    }),
    tool('accuse', 'At the gathering: turn to a suspect and press Accuse. The game then asks you to confirm.', {
      suspect: { type: 'string', enum: c.suspects.map((s) => s.name) },
    }),
    tool('confirm_accusation', 'At the gathering, when the game asks whether you are making a formal accusation: press "Yes, I accuse" or "Not yet". Yes cannot be taken back.', {
      answer: { type: 'string', enum: ['yes', 'not yet'] },
    }),
    tool('rest_case', 'At the gathering, once someone stands accused: say no more and let the case close as it stands.'),
    tool('quit', 'Stop playing, as this person would if they had had enough or were stuck for good.', {
      why: { type: 'string', description: 'Why you are stopping, in your own words.' },
    }),
  ];
}

// ---- The prompt ----

function system(p: Persona): string {
  return `You are playtesting a detective game, Five Liars, for the people who make it. You do not play as an AI assistant. You play as the person below: a real member of the public who has just started this case, with their patience, reading habits, typing, hunches and mistakes. Stay that person until the game is over.

<persona>
${p.who}
How they play: ${p.style}
</persona>

What every player is told by the game's tutorial:
- There has been a murder. There are five suspects. Every one of them is lying about something, and each has a secret, but only one is the killer.
- Your partner, Detective Conan Christie, walks the crime scene with you. Things worth examining glint; you can ask him about anything there.
- The case file holds the briefing, the exhibits, the five suspects and your notes. The notes write up, from your interviews, who claims to have been where, and mark the accounts that do not fit.
- In a suspect's room you question them by typing. You can put an exhibit or a note in front of them. Press hard on the right point and they give up their secret, which goes into your notes. Pin an answer to keep it.
- Conan's desk: ask him what you are missing. He also takes orders: "Conan, bring me <name>", "back to the case file", and, when you are sure, "let's bring the suspects in".
- The gathering: everyone in one room. Make your case out loud, air the innocent suspects' secrets, and name the killer. Once the right person stands accused, Conan asks how it was done and then why: explain both and they break. Naming the killer cannot be taken back.

How this playtest works:
- You act only through the tools, one move at a time. After each move you are told what you now see and hear.
- Every move carries a thought: what is going through this person's head right now, in their voice. The developers watch these live, so if something seems broken, odd or confusing, it belongs in the thought.
- You know only what the screens have shown you. Do not invent facts about the case. A move that does not work tells you so; carry on as this person would.
- Type exactly as this person types.
- If this person would give up, quit, and say why. A player who quits is worth knowing about.`;
}

/** Words in the report the playtester is asked for, at most. */
export const REPORT_WORDS = 300;

const FEEDBACK = `The game is over for you. Step out of play and write a short report on your experience: as the person you played, in the first person, in their own voice. Plain text, under ${REPORT_WORDS} words in all, with these headings:

How it went: what you did and how the case ended, in two or three sentences.
How it felt: your feelings along the way (hooked, pleased, bored, lost, annoyed), and what caused them.
What worked: the best moments.
What got in the way: anything confusing, frustrating or broken (odd replies, characters breaking character, keys or orders that did nothing), and where it happened.
Score: out of 10, and one line on whether you would play another case.

Do not use any tool.`;

/** How many words a text runs to. */
export const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

// ---- The run ----

export interface Options {
  caseId: string;
  persona: Persona;
  model: ModelId;
  /** An Anthropic API key of your own. Empty, the game server plays with its own (CLAUDE_TESTER). */
  key: string;
  onEntry: (entry: Entry) => void;
  /** The running cost in dollars, as it changes. */
  onCost?: (dollars: number) => void;
}

/**
 * The playtester through the game server: each request the SDK would send to Anthropic goes to the Worker's
 * /api/playtest instead, which adds the server's key and sends it on. The answer comes back just as Anthropic gave it,
 * so the SDK reads it, errors included, as if it had asked Anthropic itself.
 */
const viaServer: typeof fetch = (input, init) => {
  const headers = new Headers(init?.headers);
  const betas = (headers.get('anthropic-beta') ?? '').split(',').map((b) => b.trim()).filter(Boolean);
  const body = JSON.parse(String(init?.body ?? '{}'));
  return fetch(`${API_BASE}/api/playtest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Five-Liars-Key': accessCode.get() },
    body: JSON.stringify({ betas, body }),
    signal: init?.signal,
  });
};

export function playtest(o: Options): { stop: () => void; done: Promise<Run> } {
  const abort = new AbortController();
  const done = run(o, abort.signal);
  return { stop: () => abort.abort(), done };
}

async function run(o: Options, signal: AbortSignal): Promise<Run> {
  const c = caseById(o.caseId)!;
  const model = MODELS.find((m) => m.id === o.model)!;
  const server = !o.key;
  const client = server
    ? new Anthropic({ apiKey: 'kept-on-the-server', dangerouslyAllowBrowser: true, fetch: viaServer })
    : new Anthropic({ apiKey: o.key, dangerouslyAllowBrowser: true });
  const table = new Table(c);
  const entries: Entry[] = [];
  const log = (kind: Kind, text: string) => {
    entries.push({ kind, text });
    o.onEntry({ kind, text });
  };
  let cost = 0;
  let moves = 0;
  let outcome = 'Did not finish.';
  let feedback = '';
  let ended = false;
  const input = store().input;

  // A fresh start on the case, typed, without the tour (which waits for taps nobody here will make).
  store().resetCase(c.id);
  store().patchCase(c.id, (s) => ({ ...s, briefed: true }));
  useTour.getState().end();
  store().setInput('text');
  const first: View = c.scene ? { name: 'scene', caseId: c.id } : { name: 'board', caseId: c.id };
  store().replace({ name: 'files' });
  await sleep(80);
  store().go(first);
  await settle();

  const opening = c.opening?.panels.map((p) => p.say).filter(Boolean).join(' ');
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [
    {
      role: 'user',
      content: [
        `You open Five Liars and start case ${caseNumber(c.id)}: "${c.title}" (${c.era}; difficulty: ${c.difficulty}).`,
        opening ? `An opening comic plays. The narrator reads: ${opening}` : '',
        `The briefing reads:\n${c.introText}`,
        table.look(),
      ]
        .filter(Boolean)
        .join('\n\n'),
    },
  ];
  log('note', `${o.persona.label} starts case ${caseNumber(c.id)}, "${c.title}", on ${model.label}.`);

  const tally = (u: Anthropic.Beta.Messages.BetaUsage) => {
    const m = 1e6;
    cost +=
      (u.input_tokens * model.price.input +
        (u.cache_creation_input_tokens ?? 0) * model.price.input * 1.25 +
        (u.cache_read_input_tokens ?? 0) * model.price.input * 0.05 +
        u.output_tokens * model.price.output) /
      m;
    o.onCost?.(cost);
  };

  const ask = async (final = false) => {
    const res = await client.beta.messages.create(
      {
        model: o.model,
        max_tokens: final ? 6000 : 4000,
        system: system(o.persona),
        tools: tools(c),
        tool_choice: { type: 'auto', disable_parallel_tool_use: true },
        output_config: { effort: 'medium' },
        // The conversation so far is cached, so each move pays in full only for what is new.
        cache_control: { type: 'ephemeral' },
        messages,
        // A move the safety filters turn down is retried on another model rather than ending the playtest.
        ...(o.model === 'claude-haiku-5-5' ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
      },
      { signal },
    );
    tally(res.usage);
    messages.push({ role: 'assistant', content: res.content });
    return res;
  };

  try {
    while (!ended && moves < MOVES) {
      if (signal.aborted) throw new DOMException('Stopped', 'AbortError');
      const res = await ask();
      const use = res.content.find((b): b is Anthropic.Beta.Messages.BetaToolUseBlock => b.type === 'tool_use');
      if (res.stop_reason === 'refusal') {
        log('error', 'The model declined to go on.');
        outcome = 'The model declined to go on.';
        break;
      }
      if (!use) {
        const said = res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join(' ').trim();
        if (said) log('thought', said);
        messages.push({ role: 'user', content: 'Make your next move with one of the tools.' });
        moves++;
        continue;
      }
      moves++;
      const args = use.input as Input;
      if (args.thought) log('thought', args.thought);
      let result: string;
      try {
        result = await act(use.name, args);
      } catch (err) {
        result = `That did not work: ${err instanceof Error ? err.message : String(err)}`;
      }
      // The case closes on the verdict; a case rested with nobody named simply ends.
      if (!ended && store().view.name === 'verdict') {
        const r = store().caseState(c.id).result;
        if (r) {
          ended = true;
          const grade = gradeOf(c, r, store().caseState(c.id).summation);
          outcome = r.correct
            ? `Solved: named ${r.killer.name}${grade ? `, ${grade.stars} of ${grade.of} stars` : ''}.`
            : `Wrong suspect: named ${r.accused.name}; the killer was ${r.killer.name}.`;
          if (!result.includes('SCREEN: the verdict')) result += `\n\n${verdictOf(c.id)}`;
        }
      } else if (!ended && store().view.name === 'gathering' && watch.gathering?.over() && !watch.gathering.scene().accused) {
        ended = true;
        outcome = 'Rested the case without naming anyone.';
      }
      log('see', result);
      if (moves === MOVES - 20) result += '\n\n(You have been playing a long while. If this person would be ready to wrap up, now is the time.)';
      messages.push({ role: 'user', content: [{ type: 'tool_result', tool_use_id: use.id, content: result }] });
      await sleep(BEAT_MS);
    }
    if (!ended && moves >= MOVES) outcome = `Wound up after ${MOVES} moves without closing the case.`;
    // The feedback, out of play.
    if (signal.aborted) throw new DOMException('Stopped', 'AbortError');
    log('note', 'Asking for feedback…');
    const last = messages[messages.length - 1];
    if (last.role === 'user' && Array.isArray(last.content)) last.content.push({ type: 'text', text: FEEDBACK });
    else messages.push({ role: 'user', content: FEEDBACK });
    const text = (res: Anthropic.Beta.Messages.BetaMessage) => res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('\n').trim();
    feedback = text(await ask(true));
    // Once more if it ran long: the report is meant to be read at a glance.
    if (words(feedback) > REPORT_WORDS) {
      messages.push({ role: 'user', content: `That is ${words(feedback)} words. Cut it to under ${REPORT_WORDS}, with the same headings.` });
      feedback = text(await ask(true)) || feedback;
    }
    log('feedback', feedback || '(No report came back.)');
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') outcome = `Stopped by you after ${moves} moves. ${outcome === 'Did not finish.' ? '' : outcome}`.trim();
    else if (err instanceof Anthropic.APIUserAbortError) outcome = `Stopped by you after ${moves} moves.`;
    else if (err instanceof Anthropic.AuthenticationError)
      (outcome = server ? `The game server refused: ${err.message}. Check the access code.` : 'The Anthropic key was refused.'), log('error', outcome);
    else if (server && err instanceof Anthropic.APIError && err.status === 503)
      (outcome = 'The game server has no playtester key yet (CLAUDE_TESTER), or has not been redeployed since it was added.'), log('error', outcome);
    else if (err instanceof Anthropic.RateLimitError) (outcome = 'Rate limited by the Anthropic API. Try again in a minute.'), log('error', outcome);
    else if (err instanceof Anthropic.APIError) (outcome = `Anthropic API error ${err.status ?? ''}: ${err.message}`), log('error', outcome);
    else (outcome = `The playtest broke: ${err instanceof Error ? err.message : String(err)}`), log('error', outcome);
  } finally {
    store().setInput(input);
  }
  log('note', `${outcome} ${moves} moves, about $${cost.toFixed(2)}.`);
  const result: Omit<Run, 'report'> = { persona: o.persona, caseId: c.id, model: o.model, entries, outcome, feedback, moves, cost };
  return { ...result, report: report(result, c) };

  // ---- Carrying out a move ----

  /** Waits for the screen to settle: replies in, the room quiet. */
  async function settle() {
    await sleep(400);
    await until(() => !thinking() && !watch.gathering?.working(), 120_000);
    await sleep(300);
  }

  /**
   * The room's answer at the gathering, once it has been played out. If it closed the case, the last words are
   * told before the verdict that takes the room's place.
   */
  async function heardOut(): Promise<string> {
    // The room stays busy through the filing of the verdict, so a closing scene is caught as soon as it is over.
    await sleep(400);
    await until(() => !watch.gathering || !watch.gathering.working() || watch.gathering.over(), 120_000);
    await sleep(300);
    const heard = table.news();
    if (!watch.gathering?.over()) return heard;
    if (!(await until(() => store().view.name !== 'gathering', 20_000))) return heard;
    await sleep(600);
    return `${heard}\n\n${table.news()}`;
  }

  /** Goes to a screen the way the game's keys do: back to the case file first, then on. */
  async function travel(to: View) {
    const here = store().view;
    if (pathOf(here) === pathOf(to)) return;
    if (here.name !== 'board') {
      store().up({ name: 'board', caseId: c.id });
      await until(() => store().view.name === 'board', 3000);
      await sleep(300);
    }
    if (to.name !== 'board') store().go(to);
    await settle();
    // A partner's desk opens with him speaking first.
    if (to.name === 'room' && to.characterId === PARTNER) await until(() => (store().caseState(c.id).log[PARTNER]?.length ?? 0) > 0 && !thinking(), 30_000);
  }

  async function act(name: string, a: Input): Promise<string> {
    const view = store().view;
    const state = () => store().caseState(c.id);
    switch (name) {
      case 'say': {
        const text = (a.text ?? '').trim();
        log('act', `types: ${text}`);
        if (!text) return 'You typed nothing.';
        if (!['room', 'scene', 'gathering'].includes(view.name)) return 'There is no box to type into on this screen.';
        await until(() => !thinking() && !watch.gathering?.working(), 60_000);
        const at = view.name === 'scene' ? (view.at ?? 0) : 0;
        // The record a reply lands in: the room's log, or the scene's. The gathering keeps its own (watch.ts).
        const record = (): { role: string }[] =>
          view.name === 'room' ? (state().log[view.characterId] ?? []) : view.name === 'scene' ? ((at ? state().sceneLogs?.[at] : state().sceneLog) ?? []) : [];
        const before = record().length;
        const found = [...(state().found ?? [])];
        const path = pathOf(view);
        if (!(await type(text))) return 'The box on screen would not take it.';
        if (view.name === 'gathering') return await heardOut();
        // A line that reached the character is answered; one taken as an order for Conan may lead somewhere else, or nowhere.
        const heard = await until(() => record().length > before || pathOf(store().view) !== path, 12_000);
        if (heard && pathOf(store().view) === path) await until(() => record().slice(before).some((l) => l.role === 'assistant') && !thinking(), 90_000);
        // Conan carries out an order a moment after he answers it.
        if (view.name === 'room' && view.characterId === PARTNER) await until(() => pathOf(store().view) !== path, 3000);
        await settle();
        return [table.news(), view.name === 'scene' ? table.finds(found) : ''].filter(Boolean).join('\n');
      }
      case 'go': {
        const to = a.to ?? '';
        log('act', `goes to ${to}`);
        const suspect = c.suspects.find((s) => s.name === to);
        const place = scenesOf(c).findIndex((p, i) => `Scene: ${p.name ?? (i ? `Place ${i + 1}` : 'The scene')}` === to);
        const target: View | null =
          to === 'Case file'
            ? { name: 'board', caseId: c.id }
            : to === "Conan's desk"
              ? { name: 'room', caseId: c.id, characterId: PARTNER, mode: 'partner' }
              : to === 'Gather the suspects'
                ? { name: 'gathering', caseId: c.id }
                : suspect
                  ? { name: 'room', caseId: c.id, characterId: suspect.id, mode: 'interrogation' }
                  : place >= 0
                    ? place
                      ? { name: 'scene', caseId: c.id, at: place }
                      : { name: 'scene', caseId: c.id }
                    : null;
        if (!target) return `There is no way to "${to}".`;
        if (view.name === 'gathering' && watch.gathering?.scene().accused) return 'Someone stands accused: the room will not be sent away now.';
        if (pathOf(view) === pathOf(target)) return 'You are already here.';
        await travel(target);
        return table.news();
      }
      case 'examine': {
        log('act', 'examines what glints');
        if (view.name !== 'scene') return 'There is nothing to examine on this screen.';
        const mark = $('.walk-marks .mark:not(.is-found)');
        if (!mark) return 'Nothing else glints here.';
        const found = [...(state().found ?? [])];
        mark.click();
        await sleep(700);
        return table.finds(found) || '(It was nothing new.)';
      }
      case 'show_evidence': {
        const item = (a.item ?? '').trim().toUpperCase();
        log('act', `shows ${item}`);
        if (view.name !== 'room' || view.mode !== 'interrogation') return 'You can only show evidence to a suspect in their room.';
        const n = Number(item.slice(1));
        const clue = item.startsWith('E') ? c.crimeScene.clues[n - 1] : undefined;
        const note = item.startsWith('N') ? table.noteFor(view.characterId, n) : undefined;
        if (!clue && !note) return `There is no ${item} to show.`;
        await until(() => !thinking(), 60_000);
        button('Show evidence')?.click();
        if (!(await until(() => Boolean($('.drawer .slip')), 3000))) return 'The evidence drawer did not open.';
        const slips = $$<HTMLButtonElement>('.drawer .slip');
        const slip = clue ? slips[n - 1] : slips[c.crimeScene.clues.length + n - 1];
        if (!slip) return `${item} is not in the drawer.`;
        const before = state().log[view.characterId]?.length ?? 0;
        slip.click();
        await until(() => (state().log[view.characterId] ?? []).slice(before).some((l) => l.role === 'assistant') && !thinking(), 90_000);
        await settle();
        return table.news();
      }
      case 'pin': {
        log('act', 'pins the last answer');
        if (view.name !== 'room') return 'There is nothing here to pin.';
        const last = [...(state().log[view.characterId] ?? [])].reverse().find((l) => l.role === 'assistant');
        if (!last) return 'Nobody has said anything here yet.';
        const who = view.characterId === PARTNER ? PARTNER_NAME : c.suspects.find((s) => s.id === view.characterId)!.name;
        store().pin(c.id, view.characterId, who, last.text);
        return `Pinned to your notes: ${who} said "${short(last.text, 200)}"`;
      }
      case 'read': {
        log('act', `reads the ${a.what}`);
        if (a.what === 'briefing') return c.introText;
        if (a.what === 'exhibits') return table.exhibits(true);
        if (a.what === 'notes') return table.notes();
        return table.transcript();
      }
      case 'accuse': {
        log('act', `moves to accuse ${a.suspect}`);
        const g = watch.gathering;
        if (view.name !== 'gathering' || !g) return 'You can only accuse someone at the gathering.';
        const s = c.suspects.find((x) => x.name === a.suspect);
        if (!s) return `Nobody called ${a.suspect} is in the room.`;
        if (g.scene().accused) return 'Someone already stands accused.';
        await until(() => !g.working(), 60_000);
        // Turning to them names them if the question is already open; otherwise the Accuse key opens it.
        $$<HTMLButtonElement>('.parade button').find((b) => b.getAttribute('aria-label')?.startsWith(`${s.name},`))?.click();
        await sleep(400);
        for (let i = 0; i < 2 && g.naming() !== s.id; i++) {
          button(`Accuse ${s.name}`)?.click();
          await sleep(300);
        }
        if (g.naming() !== s.id) return 'The Accuse key could not be pressed just now.';
        return table.news();
      }
      case 'confirm_accusation': {
        log('act', `answers ${a.answer}`);
        const g = watch.gathering;
        if (view.name !== 'gathering' || !g || g.naming() === undefined) return 'Nobody is asking you to confirm anything.';
        const pick = $$<HTMLButtonElement>('.gathering-intent-actions button').find((b) => (a.answer === 'yes' ? b.textContent?.startsWith('Yes') : b.textContent === 'Not yet'));
        if (!pick) return a.answer === 'yes' ? 'There is no one named yet to accuse: say or tap who.' : 'There is no "Not yet" to press.';
        pick.click();
        return await heardOut();
      }
      case 'rest_case': {
        log('act', 'rests the case');
        const g = watch.gathering;
        if (view.name !== 'gathering' || !g?.scene().accused) return 'There is no case to rest: nobody stands accused.';
        const key = button('Rest your case: say no more');
        if (!key) return 'The key cannot be pressed while someone is speaking.';
        key.click();
        return await heardOut();
      }
      case 'quit':
        log('act', `quits: ${a.why}`);
        ended = true;
        outcome = `Quit after ${moves} moves: ${a.why}`;
        return 'You put the game down.';
      default:
        return `There is no move called ${name}.`;
    }
  }
}

/** The verdict sheet as a player reads it, once the case is closed. */
function verdictOf(caseId: string): string | null {
  const c = caseById(caseId)!;
  const s = store().caseState(caseId);
  if (!s.result) return null;
  const r = s.result;
  const grade = gradeOf(c, r, s.summation);
  return [
    `SCREEN: the verdict. ${r.correct ? 'CASE CLOSED' : 'WRONG SUSPECT'}.`,
    r.correct ? `You named ${r.killer.name}, and you were right.` : `You named ${r.accused.name}. The killer was ${r.killer.name}.`,
    grade ? `Marked ${grade.stars} of ${grade.of} stars (${grade.name}). ${grade.points.map((p) => `${p.made ? '✓' : '✗'} ${p.label}${!p.made && p.missed ? ` (${p.missed})` : ''}`).join('; ')}` : '',
    `What really happened: ${r.killer.reveal}`,
  ]
    .filter(Boolean)
    .join('\n');
}

// ---- The report ----

function report(r: Omit<Run, 'report'>, c: PublicCase): string {
  const model = MODELS.find((m) => m.id === r.model)!;
  const lines = [
    `# Playtest: ${r.persona.label} plays case ${caseNumber(c.id)}, "${c.title}"`,
    '',
    `- Persona: ${r.persona.who}`,
    `- Model: ${model.label} (${r.model})`,
    `- Outcome: ${r.outcome}`,
    `- Moves: ${r.moves}; cost about $${r.cost.toFixed(2)}`,
    `- When: ${new Date().toISOString()}`,
    '',
    '## Feedback',
    '',
    r.feedback || '(none)',
    '',
    '## The session',
    '',
  ];
  for (const e of r.entries) {
    if (e.kind === 'thought') lines.push(`> *${e.text.replace(/\n/g, ' ')}*`, '');
    else if (e.kind === 'act') lines.push(`**${r.persona.label.split(',')[0]} ${e.text}**`, '');
    else if (e.kind === 'see') lines.push('```', e.text, '```', '');
    else if (e.kind !== 'feedback') lines.push(`_${e.text}_`, '');
  }
  return lines.join('\n');
}

/** A playtest's report as it is copied from the panel to be shared: who played what, how it ended, and the report itself. */
export function shareable(r: Run): string {
  const c = caseById(r.caseId)!;
  const model = MODELS.find((m) => m.id === r.model)!;
  return [
    `Five Liars playtest: case ${caseNumber(c.id)}, "${c.title}"`,
    `Player: ${r.persona.label}. ${r.persona.who}`,
    `Model: ${model.label}. Outcome: ${r.outcome} ${r.moves} moves, about $${r.cost.toFixed(2)}.`,
    '',
    r.feedback || '(No report: the playtest ended before one was written.)',
  ].join('\n');
}

/** Several playtests of one case, one after another: a table of how each went, then each report in full. */
export function summary(runs: Run[]): string {
  const c = caseById(runs[0].caseId)!;
  const score = (r: Run) => /score\W*(\d+(?:\.\d+)?)\s*(?:\/|out of)\s*10/i.exec(r.feedback)?.[1] ?? '–';
  return [
    `# Playtests of case ${caseNumber(c.id)}, "${c.title}"`,
    '',
    '| Who | Outcome | Score | Moves | Cost |',
    '| --- | --- | --- | --- | --- |',
    ...runs.map((r) => `| ${r.persona.label} | ${r.outcome.replace(/\|/g, '/')} | ${score(r)} | ${r.moves} | $${r.cost.toFixed(2)} |`),
    '',
    `About $${runs.reduce((n, r) => n + r.cost, 0).toFixed(2)} in all.`,
    '',
    // Each report a level down, under the table.
    ...runs.map((r) => r.report.replace(/^#/gm, '##')),
  ].join('\n');
}
