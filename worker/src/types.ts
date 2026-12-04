// ---- Case data (unchanged from the original game) ----
export interface Relationship {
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
  truthPayload: string; // What they reveal once the secret is earned
  isKiller: boolean;
  portraitUrl: string;
  postGameReveal: string;
  secretFound?: boolean;
  secretKeywords?: string[]; // Now used only as "sensitive topics", never as triggers
  relationships: Relationship[];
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
  /** The ending: how the case must be argued, and the comic of what really happened. Never public. */
  finale?: Finale;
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
}

export interface SceneWalk {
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

/** One step of the argument that proves the case. */
export interface Deduction {
  /** Short statement shown on the verdict: "The poison was swallowed between 11:05 and 11:15". */
  label: string;
  /** What the detective must have said, in substance, for this to count. For the referee. */
  test: string;
}

export interface Finale {
  deductions: Deduction[];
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
  description: string;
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
  /** The scene walk, when the case has one. Images are site-relative paths. */
  scene?: SceneWalk;
  /** True when the case ends with a spoken accusation and a closing comic. */
  finale?: boolean;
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
 * accusation     the detective has named this suspect and is putting the case to them
 * confession     the killer, after a correct accusation
 * narration      the narrator reading a script aloud (characterId "narrator")
 */
export type SessionMode = 'interrogation' | 'partner' | 'scene' | 'accusation' | 'confession' | 'narration';

/** What the narrator reads: the written briefing, the cold open, or (after the verdict) what really happened. */
export type NarrationScript = 'briefing' | 'opening' | 'closing';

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
  /** Accusation only: how many turns at the end of `history` were said since the accusation began. */
  accusationTurns?: number;
}

export interface SessionResponse {
  sessionId: string;
  sdp: string;
}

/** Quiet mode: a typed exchange with a character, answered in writing by the text model. */
export interface TalkRequest {
  caseId: string;
  characterId: string; // "s_001" … or "partner"
  mode: 'interrogation' | 'partner' | 'accusation' | 'confession';
  /** What the detective typed. Empty to let the character open (the partner's greeting, a confession). */
  message: string;
  history?: Turn[];
  revealed?: boolean;
  progress?: Progress;
  /** Accusation only: how many turns at the end of `history` were said since the accusation began. */
  accusationTurns?: number;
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
  | 'confirm' // yes, file the accusation
  | 'cancel' // no, not yet
  | 'rest'; // while putting the case to the accused: "Conan, that's my case"

export interface CommandRequest {
  caseId: string;
  /** Who the detective is with when they say it. */
  where: 'partner' | 'suspect';
  utterance: string;
  /** Set while the partner is waiting to hear who the killer is, or for a yes or no. */
  pending?: { accuse: string | null };
  /** True while the detective is putting their case to the accused; only then can they rest it. */
  accusing?: boolean;
}

export interface CommandResponse {
  action: CommandAction;
  suspectId: string | null;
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

export interface AccuseRequest {
  caseId: string;
  suspectId: string;
  /** What the detective said when putting the case to the accused: their own lines, in order. */
  argument?: string[];
}

export interface AccuseResponse {
  correct: boolean;
  killer: { id: string; name: string; reveal: string };
  accused: { id: string; name: string; reveal: string };
  suspects: { id: string; name: string; secret: string; reveal: string }[];
  /** Cases with an ending: how much of the proof the detective actually made, and the comic of what happened. */
  finale?: {
    /** Each step of the proof, and whether the detective's argument made it. */
    deductions: { label: string; made: boolean }[];
    /** Site-relative image paths. */
    panels: ComicPanel[];
    audio?: { src: string; cues: number[] };
  };
}

export interface Env {
  OPENAI_API_KEY: string;
  ACCESS_CODE?: string;
  ALLOWED_ORIGINS?: string;
  LIVE_MODEL?: string;
  DIRECTOR_MODEL?: string;
  PARTNER_MODEL?: string;
  TEXT_MODEL?: string;
  /** The director while a suspect is being accused. Defaults to PARTNER_MODEL, then gpt-6.2-sol. */
  ACCUSATION_MODEL?: string;
  JUDGE_MODEL?: string;
  DIRECTOR_MODE?: string;
  IDLE_TIMEOUT_S?: string;
  DEBUG_EVENTS?: string;
  OPENAI_BASE_URL?: string;
}
