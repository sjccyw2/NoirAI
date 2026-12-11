import type { ArcId } from './arc';

// ---- Case data (unchanged from the original game) ----
/** The relationship target that stands for the victim, who is not a suspect and has no id of their own. */
export const VICTIM = 'victim';

export interface Relationship {
  /** A suspect's id, or "victim" for how this suspect saw the victim. */
  targetId: string;
  type: string;
  description: string;
}

export interface TimelineEvent {
  time: string;
  description: string; // What actually happened
  witnesses: string[]; // Suspect ids who saw this. "all" for public events.
}

export interface Suspect {
  id: string;
  name: string;
  role: string;
  description: string; // Visual description
  personality: string;
  timeline: string; // Public alibi (may be a lie)
  motive: string;
  secret: string;
  /** An innocent's answer, word for word, when wrongly accused at the gathering, in place of outrage (a last case's Conan). */
  wronged?: string;
  /** For the referee only: which admission counts as the secret coming out, and which true answers do not (a last case's Conan). */
  counts?: string;
  /** The killer's words, exactly, when they break at the gathering, in place of a confession the stage director writes. */
  confession?: string;
  belief?: string; // What an innocent sincerely believes that is not so (e.g. that they caused the death). Private.
  truthPayload: string; // What they reveal once the secret is earned
  isKiller: boolean;
  portraitUrl: string;
  postGameReveal: string;
  secretFound?: boolean;
  secretKeywords?: string[];
  /**
   * Private direction for the model that decides what this character says: what they know that matters and
   * how they handle the questions that matter (what they hold to, what forces each step back, what they let
   * slip). Plain sentences, read only by the director. Part of the solution: never public.
   */
  playbook?: string; // Now used only as "sensitive topics", never as triggers
  relationships: Relationship[];
  /** A reading of this suspect, shown in the case wiki. The game does not use it. */
  study?: SuspectStudy;
}

export interface CrimeScene {
  victimName: string;
  causeOfDeath: string;
  location: string;
  timeOfDeath: string;
  clues: string[];
  backgroundStory: string;
}

export interface Scenario {
  id: string;
  title: string;
  era: string;
  difficulty: string;
  introText: string;
  commonKnowledge: string;
  summary: string;
  tags: string[];
  crimeScene: CrimeScene;
  suspects: Suspect[];
  killerId: string;
  globalTimeline: TimelineEvent[];
  imageUrl?: string;
  crimeSceneUrl?: string;
  /** The cold open: a short motion comic shown before the case. Public. */
  opening?: ComicPanel[];
  /** The crime scene the player walks with the partner. Public. */
  scene?: SceneWalk;
  /**
   * A case with more than one place to walk lists them all here, in the order
   * they are visited, and leaves `scene` out. Every place is open from the
   * start, each has a `name`, and each exhibit belongs to exactly one of them.
   * Public.
   */
  scenes?: SceneWalk[];
  /**
   * One plain question the partner may put to the detective in this case, and the point at which
   * he may. He is still given nothing of the solution: he does not know the answer to it, only
   * that it is worth asking. Never sent to the browser.
   */
  /**
   * How the people of the case tell the time, where they do not use the clock:
   * "The bell that opens the hot room rings at 2:00 PM; 'the half hour' is 2:30 PM."
   * Public, and given only to the keeper of the statements board, so that what a
   * suspect says "at the bell" can be set down in its place. Never sent to the browser.
   */
  timekeeping?: string;
  partnerQuestion?: { /** "a suspect has told the detective about the window or the two rows of the worksheet" */ when: string; ask: string };
  /**
   * Someone in the story who tells the cold open in their own voice, in place
   * of the narrator. They are not a suspect and they know only what is public.
   * The briefing and the closing comic are still read by the narrator. Public.
   */
  host?: Host;
  /** The ending: how the case must be argued, and the comic of what really happened. Never public. */
  finale?: Finale;
  /** A reading of the case as a whole, shown in the case wiki. The game does not use it. Never public. */
  study?: CaseStudy;
  /**
   * A last case: the one Conan hands over in the grey file at the end of this arc (arc.ts). It is not numbered and
   * is not in the list of cases, and in it Conan is not the partner: he is one of the five, questioned like the
   * others. Nobody can be asked for help, and the scene and the gathering are led by the `guide`. Public.
   */
  lastOf?: ArcId;
  /** Who walks the scene with the detective and hosts the gathering in Conan's place (last cases). Spoken with voice key "host". */
  guide?: Guide;
  /**
   * At the gathering, when the detective names someone: the line that asks whether they mean it, said word for word
   * by this speaker ("host" for the guide, or a suspect id) in place of one written by the stage director.
   * `when` gives other words for naming a particular suspect (keyed by the named suspect's id): every line in it is
   * said, in order, each by its own speaker, in place of the single default line.
   */
  confirm?: Confirm;
  /** More of the ending, shown only after a correct verdict, after the closing comic. Never public. */
  epilogue?: Epilogue;
}

/** The guide of a last case (Scenario.guide). Not a suspect; she knows only what is public, and what `people` gives her. */
export interface Guide {
  /** "Imma Esposito". */
  name: string;
  /** What she is called on the screen: "Imma". */
  first: string;
  /** Who she is to the story, in a phrase: "Conan's mother". */
  role: string;
  /** The word she calls the detective by, where Conan says "boss": "Detective". */
  address: string;
  /** Who she is, for the models, in place of Conan's own description: a few sentences in the third person. */
  persona: string;
  /** How she sounds: the delivery direction for her voice. */
  manner: string;
  /** Her portrait, as a suspect's portraitUrl. */
  portraitUrl: string;
  /** What she knows of the people to be questioned, in place of "You know their names and nothing else about them yet". */
  people?: string;
  /** Her opening line at the gathering, said word for word in place of one the stage director writes. */
  open?: string;
  /** Her line once a wrong accusation has been confirmed, said word for word in place of one the stage director writes. */
  wrong?: string;
}

/** The rest of the ending of a last case (Scenario.epilogue). */
export interface Epilogue {
  /** Image paths below the case's art folder, named so they cannot be guessed, as the finale's are. */
  panels: ComicPanel[];
  /** Who tells it: the narrator (the default), or Conan himself, in the first person. */
  voice?: 'narrator' | 'partner';
}

// ---- The character study (the case wiki's yellow pages) ----
//
// A reading of the case, written from the fields above and kept beside them so
// that whoever changes a fact sees the prose that leans on it. It adds no facts
// of its own, and nothing in the Worker or the game reads it: only the wiki
// (game/scripts/wiki.ts). It gives the solution away, so it is never public.

/** How one suspect saw the night. */
export interface SuspectStudy {
  /** How they see the victim, the night and themselves. */
  perspective: string;
  /** What they feel, about the death and under questioning. */
  emotions: string;
  /** What they want. */
  motivations: string;
  /** What they fear. */
  fears: string;
  /** What their account protects. */
  whyTheyLie: string;
  /** What they really did, in order, in the case's own times. */
  truth: { time: string; what: string }[];
  /** What the detective gets from them once they talk; for the killer, what catches them out. */
  gives: string;
  /** What gives them away in the room. */
  tell: string;
}

/** The case as a whole. */
export interface CaseStudy {
  /** What really happened, in a paragraph. */
  premise: string;
  victim: {
    who: string;
    perspective: string;
    emotions: string;
    motivations: string;
    fears: string;
    lastHours: string;
    /** What the victim had over each suspect, or what stood between them. `over` is a suspect id. */
    holds: { over: string; what: string }[];
  };
  /** One entry per exhibit, in the order of crimeScene.clues: what it really is, and the suspect ids it concerns. */
  evidence: { meaning: string; points: string[] }[];
  solution: { how: string; why: string; proof: string[] };
  /** Places where the case file disagrees with itself. */
  continuity: string[];
}

// ---- The opening comic, the scene walk and the ending (cases that have them) ----

/**
 * One panel of a motion comic. Art for a case lives in the repo under
 * CaseN/ (for example Case1/open/01.png); `image` is the path below that
 * folder. The build converts it to WebP and the public data carries the
 * site-relative path instead.
 */
export interface ComicPanel {
  /** Source image below the case's art folder, or "lineup" for a panel made of the five suspects' portraits. */
  image: string;
  /** A few words lettered on the panel. */
  caption: string;
  /** What the narrator says over it. */
  say: string;
}

/** Something at the scene that is an exhibit. */
export interface Hotspot {
  /** Index into crimeScene.clues (0-based): the exhibit this is. */
  clue: number;
  /** Where it is in the panorama, in degrees. Yaw 0 is the centre of the image, positive to the right; pitch 0 is the horizon, positive up. */
  yaw: number;
  pitch: number;
  /** Its name on the tag: "Brandy glass". */
  label: string;
  /** What the partner says when the detective looks at it. Carries the exhibit's facts and nothing more. */
  line: string;
  /** Close-up photograph, below the case's art folder. */
  photo: string;
  /**
   * The exhibit is a long paper (a register, a log) that the detective reads for
   * themselves in the case file. At the scene the partner is told what it is and
   * no more: he is not given its text, so he cannot read out or single out an entry.
   */
  unread?: boolean;
}

/** A person of the story who tells the cold open (see Scenario.host). */
export interface Host {
  /** "Count Lorenzo Zanardi". */
  name: string;
  /** Who he is to the story, in a phrase: "the host of the ball". */
  role: string;
  /** How he tells it: his age, his manner and what the night has done to him. One or two sentences for the voice. */
  manner: string;
}

export interface SceneWalk {
  /**
   * What the place is called on the game's keys and in the case file: "The ballroom".
   * Needed when a case has more than one place to walk (Scenario.scenes).
   */
  name?: string;
  /** Where it is, as the partner would say it in a sentence: "the ballroom of Ca' Zanardi, where she fell". Cases with more than one place. */
  place?: string;
  /** A flat photograph of the place for the case file, below the case's art folder. Without one the case's scene photograph is used. */
  still?: string;
  /** Panorama image below the case's art folder, in equirectangular projection (linear in yaw and pitch). */
  panorama: string;
  /** Degrees of yaw the image covers: 360 wraps all the way round; less stops at the edges. */
  hspan: number;
  /** Degrees of pitch the image covers, centred on the horizon: 180 for a full sphere. */
  vspan: number;
  /** Where the detective is looking on arrival. */
  start: { yaw: number; pitch: number };
  /** What the partner says on arrival. */
  greeting: string;
  hotspots: Hotspot[];
  /**
   * Everything else in the room the partner may speak about, and all he may say
   * about it. The scene is a closed inventory: anything not listed here or in
   * the hotspots is "nothing that helps us".
   */
  extras: { name: string; detail: string }[];
}

/** How the case ends once the verdict is in. */
export interface Finale {
  /** The comic of what really happened. Image paths are below the case's art folder and are named so they cannot be guessed. */
  panels: ComicPanel[];
  /** A recorded narration (site-relative path, also named so it cannot be guessed) and the second at which each panel begins. */
  audio?: { src: string; cues: number[] };
}

// ---- Public projection: the only case data the browser ever receives ----
export interface PublicSuspect {
  id: string;
  name: string;
  role: string;
  portrait: string; // site-relative path, e.g. "cases/Case1/ArthurPendelton.webp"
}

export interface PublicCase {
  id: string;
  title: string;
  era: string;
  difficulty: string;
  summary: string;
  tags: string[];
  introText: string;
  language: string; // BCP-47-ish: "en", "yue", "zh"
  crimeScene: {
    victimName: string;
    causeOfDeath: string;
    location: string;
    timeOfDeath: string;
    clues: string[];
    image: string;
  };
  /** Site-relative path to the recorded briefing narration, when one exists. */
  narration: string | null;
  suspects: PublicSuspect[];
  /** The cold open, when the case has one. Images are site-relative paths. */
  opening?: PublicComic;
  /** The scene walk, when the case has one: the first place, or the only one. Images are site-relative paths. */
  scene?: SceneWalk;
  /** Every place to walk, in order, when the case has more than one. `scene` is then the first of them. */
  scenes?: SceneWalk[];
  /** Who tells the cold open, when it is not the narrator. */
  host?: { name: string; role: string };
  /** True when the verdict is followed by a comic of what really happened. */
  finale?: boolean;
  /** A last case (Scenario.lastOf): the arc it closes. Kept out of the list of cases. */
  lastOf?: ArcId;
  /** Who walks the scene and hosts the gathering in Conan's place. */
  guide?: PublicGuide;
  /** The fixed words that ask whether the detective means an accusation, and who says them (Scenario.confirm). They give nothing away. */
  confirm?: Confirm;
}

/** One fixed line at the gathering, and who says it: "host" for the guide, or a suspect id. */
export interface FixedLine {
  speaker: string;
  line: string;
}

/** The words that ask whether the detective means an accusation (Scenario.confirm). */
export interface Confirm extends FixedLine {
  when?: Record<string, FixedLine[]>;
}

export interface PublicGuide {
  name: string;
  first: string;
  role: string;
  address: string;
  /** Site-relative path. */
  portrait: string;
}

/** A comic as the browser receives it. */
export interface PublicComic {
  panels: ComicPanel[];
  /** A recorded narration and the second at which each panel begins, when one exists. */
  audio?: { src: string; cues: number[] };
}

// ---- API contracts between the game and the Worker ----
/**
 * interrogation  questioning a suspect
 * partner        talking the case over with the partner at his desk
 * scene          walking the crime scene with the partner (characterId "partner")
 * confession     the killer, after a correct accusation
 * narration      the narrator reading a script aloud (characterId "narrator")
 * line           the gathering: a character says one given line and nothing else
 * listen         the gathering: a silent session whose only job is to turn the detective's speech into text
 */
export type SessionMode = 'interrogation' | 'partner' | 'scene' | 'confession' | 'narration' | 'line' | 'listen';

/** What the narrator reads: the written briefing, the cold open, or (after the verdict) what really happened, and in a last case the rest of it. */
export type NarrationScript = 'briefing' | 'opening' | 'closing' | 'epilogue';

export interface Turn {
  role: 'user' | 'assistant';
  text: string;
}

/**
 * Everything the player has gathered so far. This, with the public case file,
 * is all the partner ever sees: he reasons from the evidence in hand and is
 * never given the solution.
 */
export interface Progress {
  /** What each suspect has said to the detective, most recent last. Keyed by suspect id. */
  conversations: Record<string, Turn[]>;
  /** Statements the player pinned to their notes. */
  pins: { source: string; text: string }[];
  /** Suspect ids whose secret the player has got out of them (the admission itself is in the conversation). */
  secretsFound: string[];
}

export interface SessionRequest {
  caseId: string;
  characterId: string; // "s_001" …, "partner", or "narrator" for the briefing read-aloud
  mode: SessionMode;
  sdp: string;
  revealed?: boolean; // has this suspect's secret already been uncovered?
  history?: Turn[]; // earlier conversation with this character
  progress?: Progress;
  /** Partner only: what the detective said as they turned to him from a suspect, so he can pick it up. */
  handoff?: string;
  /** Narration only: which script to read. Defaults to the briefing. */
  script?: NarrationScript;
  /** Narration of a comic only: the panel to start reading from, counted from 0. The player turned the pictures by hand. */
  from?: number;
  /** Narration of a comic only: read the panel at `from` and stop there. Each panel of a recording is a take of its own. */
  only?: boolean;
  /** Scene mode only: which place, counted from 0, in a case with more than one. Defaults to the first. */
  scene?: number;
  /** Line mode only: the words to say. */
  line?: string;
  /**
   * Line mode only, and only for the partner: "tour" when the line is Conan showing a new detective round, and "desk"
   * when it is Conan at his own desk between cases, rather than a line at the gathering.
   */
  setting?: 'tour' | 'desk';
  /**
   * Line mode: the actor is made ready and kept waiting. The line is handed over later, on the session itself, so
   * that the next speaker at the gathering can be standing by while the one before is still talking.
   */
  hold?: boolean;
}

export interface SessionResponse {
  sessionId: string;
  sdp: string;
}

/** Quiet mode: a typed exchange with a character, answered in writing by the text model. */
export interface TalkRequest {
  caseId: string;
  characterId: string; // "s_001" … or "partner"
  mode: 'interrogation' | 'partner' | 'confession';
  /** What the detective typed. Empty to let the character open (the partner's greeting, a confession). */
  message: string;
  history?: Turn[];
  revealed?: boolean;
  progress?: Progress;
}

export interface TalkResponse {
  reply: string;
}

/** Things the player can ask the partner to do, by voice or in writing. */
export type CommandAction =
  | 'none' // ordinary conversation
  | 'question' // bring in a suspect
  | 'partner' // leave the suspect and talk to the partner
  | 'file' // back to the case file
  | 'briefing' // read the briefing again
  | 'pin' // note down what was just said
  | 'accuse' // name the killer
  | 'gather' // bring all the suspects in for the summation
  | 'confirm' // yes, file the accusation
  | 'cancel'; // no, not yet

export interface CommandRequest {
  caseId: string;
  /** Who the detective is with when they say it. */
  where: 'partner' | 'suspect';
  utterance: string;
  /** Set while the partner is waiting to hear who the killer is, or for a yes or no. */
  pending?: { accuse: string | null };
}

export interface CommandResponse {
  action: CommandAction;
  suspectId: string | null;
}

// ---- The gathering: the summation in front of all the suspects ----

/** A line in the scene. `speaker` is "detective", "conan" or a suspect id. */
export interface GatherLine {
  speaker: string;
  text: string;
}

/** Where the scene stands. Kept by the game and sent back with each request; the Worker stores nothing. */
export interface GatherState {
  /** Innocent suspects whose secret has been aired and admitted in front of everyone. */
  cleared: string[];
  /** The suspect formally accused, once the detective has confirmed it. */
  accused: string | null;
  /** The detective has stated the real motive. */
  why: boolean;
  /** The detective has stated how and when it was really done. */
  how: boolean;
  /**
   * With the killer accused, Conan asks for how and then why (gather.ts). These are the questions he moved on from
   * because the detective could not answer them in the tries allowed.
   */
  passed?: ('how' | 'why')[];
  /** Tries already spent on the question in hand. */
  tries?: number;
}

export type GatherEvent =
  | { type: 'open' } // everyone has just been brought in
  | { type: 'say'; text: string; to: string | null } // the detective speaks; `to` is whoever they are facing
  | { type: 'accuse'; suspectId: string } // the detective has formally accused someone, and confirmed it
  | { type: 'close' }; // the killer is accused and the detective rests the case with something still unshown

export interface GatherRequest {
  caseId: string;
  transcript: GatherLine[];
  /** Suspect ids whose secret the detective had already got out of them in private. */
  found: string[];
  state: GatherState;
  event: GatherEvent;
}

export interface GatherResponse {
  /** What is said in reply, in order: at most three lines. */
  lines: GatherLine[];
  /** Whom the detective is now addressing, for the spotlight. */
  spotlight: string | null;
  /** The detective has just named this suspect as the killer; the game asks them to confirm. */
  naming: string | null;
  state: GatherState;
  /**
   * continue: the scene goes on. broken: the killer confesses. unproven: the right person, with how or why left
   * unshown; the case is closed all the same. wrong: an innocent was accused.
   */
  outcome: 'continue' | 'broken' | 'unproven' | 'wrong';
}

/** Something a suspect told the detective about where they were or what they saw. */
export interface Statement {
  id: string;
  suspectId: string;
  /** When, as the suspect put it: "11:00 to 11:30 PM", "all evening". */
  when: string;
  /** Minutes after midnight on the day in question that the claim starts, for ordering; null if they gave no time. */
  minute: number | null;
  /** The claim in one short sentence, in the third person. */
  claim: string;
  /** The suspect's own words, or empty if no single line carries it. */
  quote: string;
}

/** Two accounts that cannot both be true, or an account that does not fit an exhibit. */
export interface Conflict {
  a: string;
  /** The other statement, or null when the clash is with an exhibit. */
  b: string | null;
  /** 1-based exhibit number, or null. */
  exhibit: number | null;
  /** What does not fit, without saying who is lying. */
  note: string;
}

export interface StatementsRequest {
  caseId: string;
  /** What has been said so far, per suspect. Only this and the public case file are read. */
  conversations: Record<string, Turn[]>;
}

export interface StatementsResponse {
  statements: Statement[];
  conflicts: Conflict[];
}

export interface JudgeRequest {
  caseId: string;
  suspectId: string;
  exchange: Turn[];
}

export interface JudgeResponse {
  revealed: boolean;
  pressure: 0 | 1 | 2 | 3;
  secret?: string; // one-line statement of the secret, only when revealed
}

/** The detective asks the partner about something at the scene, in their own words. */
export interface SceneRequest {
  caseId: string;
  /** Which place, counted from 0, in a case with more than one. Defaults to the first. */
  scene?: number;
  question: string;
  /** Exhibits already found (indices into crimeScene.clues). */
  found: number[];
  /** Earlier questions and answers at the scene, most recent last. */
  history?: Turn[];
}

export interface SceneResponse {
  /** What the partner says, from the scene's inventory and nothing else. */
  reply: string;
  /** The exhibit the question was about, if it was about one (index into crimeScene.clues), else null. */
  clue: number | null;
}

/**
 * Conan's desk, between cases (the arc across cases; see arc.ts). The Worker keeps nothing: the game says how far
 * along the arc is, what has been looked at on the desk and how many of his two secrets are out.
 */
export interface DeskRequest {
  arc: string;
  stage: number;
  /** Things on the desk the boss has picked up (exhibit ids), and "sixth" once the card's last line has been read. */
  seen: string[];
  /** How many of his secrets he has admitted: 0, 1 or 2. */
  out: number;
  /**
   * For the desk as it is after the last case (stage 5): the suspect the boss named in that case. The Worker keeps
   * nothing, so this is how it knows the case was closed: a wrong name gets the desk as it was before.
   */
  proof?: string;
  event:
    /** The boss says something to him. */
    | { type: 'say'; text: string }
    /** The boss reaches for the grey file. */
    | { type: 'file' }
    /** The boss looks at the card's last line through the glass. */
    | { type: 'glass' };
  /** What the two of them have said at the desk so far, most recent last. */
  history?: Turn[];
}

export interface DeskResponse {
  /** What Conan says, in order. */
  lines: string[];
  /** How many of his secrets are out now. */
  out: number;
  /** A secret was admitted in this answer. */
  admitted?: boolean;
  /** The glass: what the card's last line says, when it can be read. */
  small?: string;
  /** The glass, once the last case is closed: the seventh line, under the sixth and smaller still. */
  seventh?: string;
  /** The grey file: he has handed it over, and this is what is in it. */
  last?: { title: string; era: string; lines: string[] };
}

export interface AccuseRequest {
  caseId: string;
  suspectId: string;
}

/**
 * The answer to an accusation. In a numbered case it always closes the case, right or wrong. In a last case
 * (Scenario.lastOf) a wrong name does not: the case stays open, and nothing of its solution is sent (OpenVerdict).
 */
export type AccuseResponse = ClosedVerdict | OpenVerdict;

/** A last case named wrongly: who was named, and nothing else. Not even the innocent's reveal, which can give a link of the chain away. */
export interface OpenVerdict {
  correct: false;
  open: true;
  accused: { id: string; name: string };
}

export interface ClosedVerdict {
  correct: boolean;
  open?: undefined;
  killer: { id: string; name: string; reveal: string };
  accused: { id: string; name: string; reveal: string };
  suspects: { id: string; name: string; secret: string; reveal: string }[];
  /** Cases with a closing comic: what really happened, in pictures. */
  finale?: {
    /** Site-relative image paths. */
    panels: ComicPanel[];
    audio?: { src: string; cues: number[] };
  };
  /** A last case, and only on a correct verdict: the rest of the ending, after the closing comic. */
  epilogue?: { panels: ComicPanel[]; voice: 'narrator' | 'partner' };
}

export interface Env {
  OPENAI_API_KEY: string;
  ACCESS_CODE?: string;
  /** An Anthropic API key for developer mode's playtester (/api/playtest). A secret, set in the dashboard or with `wrangler secret put`. */
  CLAUDE_TESTER?: string;
  ALLOWED_ORIGINS?: string;
  LIVE_MODEL?: string;
  DIRECTOR_MODEL?: string;
  PARTNER_MODEL?: string;
  TEXT_MODEL?: string;
  JUDGE_MODEL?: string;
  DIRECTOR_MODE?: string;
  IDLE_TIMEOUT_S?: string;
  DEBUG_EVENTS?: string;
  OPENAI_BASE_URL?: string;
}
