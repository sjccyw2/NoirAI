// The arc across cases: who Conan is, told at his desk between cases.
//
// TRIAL BUILD. Two candidate arcs are built side by side so they can be looked at: Backbone 1, "The Wrong Name",
// and Backbone 8, "The Small Print" (drafts/conan/). Neither is switched on for players: the game shows the desk
// only when an arc has been chosen (?arc=1 or ?arc=8 in the address, or developer mode).
//
// This file is the public half, shared with the game: what is on the desk, what he says when a thing is picked up,
// and the rule for how far along the arc is. What he is hiding, and the words he admits it in, are in arcTruth.ts
// and never leave the Worker.
//
// The arc's own rules (drafts/conan/README.md): nothing in it is a fact inside a numbered case; he lies about
// himself and never about a case; it lives at the desk and on the verdict sheet and nowhere else; and it moves on
// how many cases have been closed, never on which. The one exception is the last case, the grey file itself: once
// that is closed with the right name the desk is as it is afterwards (AFTER), and he hides nothing.

export type ArcId = '1' | '8';
export const ARC_IDS: ArcId[] = ['1', '8'];
export const isArc = (id: unknown): id is ArcId => id === '1' || id === '8';

/**
 * How far along the arc is. 0 at the start; 1 after the first verdict, right or wrong; then by cases closed; and 5
 * once the last case, the one in the grey file, has been closed with the right name.
 */
export type Stage = 0 | 1 | 2 | 3 | 4 | 5;
/** The desk as it is after the last case. */
export const AFTER: Stage = 5;
/** Cases closed with the right name for stages 2, 3 and 4. */
export const CLOSED_FOR: Record<2 | 3 | 4, number> = { 2: 3, 3: 6, 4: 10 };

export function stageOf(judged: boolean, closed: number, after = false): Stage {
  if (after) return AFTER;
  if (closed >= CLOSED_FOR[4]) return 4;
  if (closed >= CLOSED_FOR[3]) return 3;
  if (closed >= CLOSED_FOR[2]) return 2;
  return judged || closed > 0 ? 1 : 0;
}

export const asStage = (n: unknown): Stage => (n === 1 || n === 2 || n === 3 || n === 4 || n === 5 ? n : 0);

/** A line in his notebook: a place and a year, a name, and what became of them. */
export interface ListRow {
  place: string;
  name: string;
  fate: string;
}

/** How a thing on the desk is drawn when it is picked up. */
export type Paper =
  | { kind: 'plain' }
  /** A note in his mother's round hand. */
  | { kind: 'note'; text: string; signed: string }
  /** A newspaper cutting. */
  | { kind: 'cutting'; paper: string; date: string; headline: string; body: string[] }
  /** Envelopes that came back. */
  | { kind: 'letters'; to: string[]; stamp: string; means: string }
  /**
   * The printed terms. The last line is too small to read; what it says is kept on the server. `struck` is a line
   * struck through in pencil (its index), and `seventh` says there is a line under the sixth, smaller still, whose
   * words are also kept on the server.
   */
  | { kind: 'terms'; lines: string[]; struck?: number; seventh?: boolean }
  /** His notebook. `then` is one more row, written under the last name. */
  | { kind: 'list'; rows: ListRow[]; last: string; then?: ListRow }
  /** One coin for each case closed; the game fills in which. `last` is the coin for the last case, where it has one. */
  | { kind: 'coins'; last?: string }
  /** The grey file's label. */
  | { kind: 'label'; lines: string[]; stamp?: string; hand?: boolean };

export interface Exhibit {
  id: string;
  /** What it is called on the desk. */
  label: string;
  /** The stage at which it is first on the desk. */
  from: Stage;
  /** The stage from which it is on the desk no longer. */
  until?: Stage;
  /** What changes about it once the last case is closed: how it looks, what he says, and what is on it. */
  after?: { look?: string; says: string; paper?: Paper };
  /** Its picture, under the game's art folder. */
  art: string;
  /**
   * Where it lies: its centre, as a share of the desktop's width and height; how wide it is, as a share of the
   * desktop's height (or of its width, on a screen too narrow for that); and how far it is turned.
   */
  at: { x: number; y: number; w: number; turn: number };
  /** What the boss sees on picking it up. */
  look: string;
  paper: Paper;
  /** What Conan says when it is picked up. Never the truth. */
  says: string;
}

/** The grey file is on both desks, under his cup, from the first day. */
export const FILE = 'file';
/** The printed card's last line can be read from this stage, through the glass. */
export const GLASS_FROM: Stage = 3;

export interface Arc {
  id: ArcId;
  /** The working title, for developer mode. */
  name: string;
  exhibits: Exhibit[];
  /** What he says as the boss sits down, the first time at each stage. */
  greetings: Record<Stage, string>;
  /** And every other time. */
  hello: string;
  /** On the verdict sheet, the first time the boss names the wrong person in any case. */
  firstWrong: string;
  /** The last file, as it is listed with the case files. */
  file: { tab: string; title: string; line: string; stamp: string };
  /** The id of the last case, the one in the grey file (Scenario.lastOf). It may not be written yet. */
  lastCase: string;
}

const HELLO = 'Boss! Sit, sit. Coffee?';

/** Arc 8's printed card: the five lines that can be read. */
const TERMS = ['You shall be taken to every one.', 'You shall arrive with nothing.', 'You shall hold no office there.', 'You shall not say the name.', 'You shall not speak of this.'];

/** Arc 8's notebook: ten years of wrong names. */
const LIST: ListRow[] = [
  { place: 'Edo, 1703', name: 'O-Sen', fate: 'exiled' },
  { place: 'Lisbon, 1755', name: 'Ines', fate: 'hanged' },
  { place: 'Bristol, 1788', name: 'Mary Pike', fate: 'transported' },
  { place: 'Vienna, 1814', name: 'Anton', fate: 'hanged' },
  { place: 'Ballarat, 1854', name: 'Tam', fate: 'hanged' },
  { place: 'Calcutta, 1857', name: 'Gopal', fate: 'transported' },
  { place: 'Cairo, 1923', name: 'Hassan', fate: 'hanged' },
  { place: 'Marseille, 1947', name: 'Josef', fate: 'exiled' },
  { place: 'Ceres, 2188', name: 'Idris', fate: 'exiled' },
];

export const ARCS: Record<ArcId, Arc> = {
  '1': {
    id: '1',
    name: 'The Wrong Name',
    lastCase: 'last_1',
    hello: HELLO,
    greetings: {
      0: 'Boss! There you are! Pull up a chair. Coffee?',
      1: 'Boss! Sit down. My mother always said: a guess you can take back. A name, never. Coffee?',
      2: 'Boss! They are starting to talk about you, you know. Good things! Coffee?',
      3: 'Boss! Sit. You do not take the first answer, do you? I have been watching.',
      4: 'Boss. Sit down a moment. There is something on this desk I should stop putting my cup on.',
      5: 'Boss! Sit, sit. Nothing under my cup now, and I still put it down in the same place. Coffee?',
    },
    firstWrong: 'It happens, boss. It happens to people who were very sure. Believe me.',
    file: { tab: 'No number', title: 'A grey file', line: 'Official, Italian, and stamped. His cup stands on the label.', stamp: 'Chiuso' },
    exhibits: [
      {
        id: 'tin',
        label: 'The coffee tin',
        from: 0,
        art: 'art/arc/tin.webp',
        at: { x: 0.57, y: 0.36, w: 0.4, turn: 8 },
        look: 'A coffee tin with a Naples label and Italian stamps on the wrapping it came in. Under the lid, on top of the coffee, a note in a round hand.',
        paper: { kind: 'note', text: 'He asks after you. Come home.', signed: 'M.' },
        says: 'My mother posts it, boss! The only coffee worth carrying across a room. Cup?',
        after: { says: '"He asks after you." She meant Gennaro, boss. Every month he asked after me and sent my letters back. Both. That is Naples.' },
      },
      {
        id: 'cutting',
        label: 'The cutting',
        from: 1,
        art: 'art/arc/cutting.webp',
        at: { x: 0.42, y: 0.5, w: 0.25, turn: -5 },
        look: 'A newspaper cutting, yellow at the edges, kept flat under the lamp where he can see it.',
        paper: {
          kind: 'cutting',
          paper: 'The Glasgow Evening Courier',
          date: 'Monday, 17 April 1950',
          headline: 'Scots detective solves Naples murder in an afternoon',
          body: [
            'A Naples court on Saturday convicted a man of a murder done last September in a tenement of that city, on a case made in a single afternoon by an officer of the Glasgow police who had no business there but his Sunday lunch.',
            'Detective Sergeant Conan Christie, on leave at his mother\'s table when the alarm was raised, took charge of the building, gathered its tenants in the courtyard and named his man before the magistrate had arrived. "He had it within the hour," a neighbour said. "Nobody thought to argue."',
            'Sergeant Christie, who gave his evidence in Italian, returns to duty in Glasgow this week.',
          ],
        },
        says: 'A good day, that. Everyone said so.',
        after: { says: '"Nobody thought to argue." I keep it for that line now, boss. Not the headline.' },
      },
      {
        id: 'wallet',
        label: 'The wallet',
        from: 2,
        art: 'art/arc/wallet.webp',
        at: { x: 0.27, y: 0.64, w: 0.4, turn: -12 },
        look: 'A leather wallet of the kind a policeman carries his warrant card in. It is empty. Behind the window there is a pale rectangle where a card lay for a good many years.',
        paper: { kind: 'plain' },
        says: 'An old wallet, boss. It holds nothing at all, and it holds it very well.',
        after: { says: 'Still empty, boss. Glasgow wrote; they would have me back. It holds nothing so well, I would hate to spoil it.' },
      },
      {
        id: 'letters',
        label: 'The letters',
        from: 3,
        until: 5,
        art: 'art/arc/letters.webp',
        at: { x: 0.71, y: 0.64, w: 0.42, turn: 6 },
        look: 'A bundle of letters tied with string, a dozen or more, every one addressed in his hand to the same place. The string lies across the name. Not one has been opened.',
        paper: { kind: 'letters', to: ['Casa Circondariale di Poggioreale', 'Napoli', 'Italia'], stamp: 'Respinta al mittente', means: 'Returned to sender.' },
        says: 'The post in Naples, boss. Terrible. It always was.',
      },
      {
        id: 'reply',
        label: 'The answered letter',
        from: 5,
        art: 'art/arc/reply.webp',
        at: { x: 0.71, y: 0.64, w: 0.4, turn: 6 },
        look: 'One envelope, opened, with a Naples postmark and an address in a hand that is not his. One sheet inside.',
        paper: { kind: 'note', text: 'Come on Sunday. Bring the boss.', signed: 'G.A.' },
        says: 'Six words, boss, after five years. I have read them more often than the whole file. Sunday. And that, for once, is not a question.',
      },
      {
        id: 'stain',
        label: 'The ring',
        from: 5,
        art: 'art/coffee.webp',
        at: { x: 0.88, y: 0.5, w: 0.3, turn: 0 },
        look: 'Where the grey file lay, a pale ring in the leather. His cup stands in it.',
        paper: { kind: 'plain' },
        says: 'Seven years of cup on one label, boss. It left a ring. I keep putting the cup back in it. Habit.',
      },
      {
        id: FILE,
        label: 'The grey file',
        from: 0,
        until: 5,
        art: 'art/arc/file.webp',
        at: { x: 0.88, y: 0.5, w: 0.5, turn: -4 },
        look: 'A grey file, thick, tied with tape. The printing on it is Italian and official. His cup stands on the label.',
        paper: { kind: 'label', lines: ['Procura della Repubblica', 'Napoli', 'Anno 1949'], stamp: 'Chiuso' },
        says: 'Not that one, boss. That one is closed.',
      },
    ],
  },
  '8': {
    id: '8',
    name: 'The Small Print',
    lastCase: 'last_8',
    hello: HELLO,
    greetings: {
      0: 'Boss! There you are! Pull up a chair. Coffee?',
      1: 'Boss! Sit. My mother always said: in an old house, say thank you to the empty chair. Coffee?',
      2: 'Boss! Mind the desk, things turn up on it. Coffee?',
      3: 'Boss! Good, you are here. Your eyes are better than mine, and they may be needed.',
      4: 'Boss. Sit down. The folder is not empty this morning.',
      5: 'Boss! Sit, sit. Mine is poured, and I have read it. Coffee?',
    },
    firstWrong: 'It happens, boss. For ten years it happened every single time, and I stood there with my mouth shut.',
    file: { tab: 'No number', title: 'A grey file', line: 'Labelled in a very small hand. Empty. His cup stands on it.', stamp: 'Empty' },
    exhibits: [
      {
        id: 'letter',
        label: 'The letter',
        from: 0,
        art: 'art/arc/letter.webp',
        at: { x: 0.7, y: 0.36, w: 0.44, turn: 7 },
        look: 'A letter from Naples, one sheet, in a round hand. Most of it is about the neighbours. The last two lines are underlined.',
        paper: { kind: 'note', text: 'Be polite to him. And read things before you drink them.', signed: 'M.' },
        says: 'My mother, boss! She gives very good advice, and always a little too late.',
        after: { says: "Ten years old, boss, and it reached me a day late. 'Read things before you drink them.' She meant his cup. I read everything now. Menus. Tram tickets. Twice." },
      },
      {
        id: 'coins',
        label: 'The coins',
        from: 1,
        art: 'art/arc/coins.webp',
        at: { x: 0.42, y: 0.36, w: 0.3, turn: 0 },
        look: 'A small heap of coins that do not belong together. Nobody has seen them arrive. There is one more each morning after a case is closed.',
        paper: { kind: 'coins' },
        says: 'Tips, boss. Somebody appreciates you.',
        after: {
          look: 'A small heap of coins that do not belong together. The newest is an ordinary euro of this year, about the price of a coffee.',
          paper: { kind: 'coins', last: 'Naples, 2026' },
          says: 'Tips, boss. And one euro, the price of a coffee. I think he and I are square.',
        },
      },
      {
        id: 'card',
        label: 'The card',
        from: 2,
        art: 'art/arc/card.webp',
        at: { x: 0.27, y: 0.6, w: 0.44, turn: -9 },
        look: 'A stiff cream card, printed, the kind that comes with a gift. Five lines can be read. Under them is a sixth, a hair\'s width of grey. A magnifying glass lies beside it.',
        paper: {
          kind: 'terms',
          lines: TERMS,
        },
        says: 'You read it, boss. I will drink my coffee and say nothing at all.',
        after: {
          look: 'The stiff cream card. Under the sixth line there is now a seventh, smaller still. One of the first five has a pencil line through it, firm and straight. The magnifying glass lies beside it.',
          paper: { kind: 'terms', lines: TERMS, struck: 4, seventh: true },
          says: 'You read it, boss. I will drink my coffee and say nothing at all. About that line, I mean.',
        },
      },
      {
        id: 'list',
        label: 'His list',
        from: 2,
        art: 'art/arc/list.webp',
        at: { x: 0.56, y: 0.66, w: 0.4, turn: 5 },
        look: 'A pocket notebook, nearly full. A place and a year on every line, then a name, then one word. It runs for ten years.',
        paper: {
          kind: 'list',
          rows: LIST,
          last: 'Boss',
        },
        says: 'A travel diary, boss! I have been about a bit.',
        after: {
          look: "A pocket notebook, nearly full. The last entry is still 'Boss'. Under it, in his hand, one more line.",
          paper: { kind: 'list', rows: LIST, last: 'Boss', then: { place: 'Naples, 2026', name: 'Conan Christie', fate: 'Home' } },
          says: 'Ten years of wrong names, boss, and the last one said was mine. Look at the word after it.',
        },
      },
      {
        id: FILE,
        label: 'The grey file',
        from: 0,
        until: 5,
        art: 'art/arc/file.webp',
        at: { x: 0.88, y: 0.5, w: 0.5, turn: -4 },
        look: 'A grey file with nothing in it. The label is written in a tiny hand that is not his. His cup stands on it.',
        paper: { kind: 'label', lines: ['Mine.'], hand: true },
        says: 'That one? An empty folder, boss. I keep meaning to throw it out.',
      },
    ],
  },
};

/** What is on the desk at a stage, in the order it was put there, each thing as it is at that stage. */
export const onDesk = (arc: ArcId, stage: Stage): Exhibit[] =>
  ARCS[arc].exhibits
    .filter((e) => e.from <= stage && (e.until === undefined || stage < e.until))
    .map((e) => (stage >= AFTER && e.after ? { ...e, ...e.after } : e));
