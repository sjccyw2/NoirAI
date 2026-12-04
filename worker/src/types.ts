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
}

// ---- API contracts between the game and the Worker ----
export type SessionMode =
  | 'interrogation'
  | 'partner'
  | 'confession'
  | 'narration'
  // The gathering: a character says one given line and nothing else...
  | 'line'
  // ...and a silent session whose only job is to turn the detective's speech into text.
  | 'listen';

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
  /** Line mode only: the words to say. */
  line?: string;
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
}

export type GatherEvent =
  | { type: 'open' } // everyone has just been brought in
  | { type: 'say'; text: string; to: string | null } // the detective speaks; `to` is whoever they are facing
  | { type: 'accuse'; suspectId: string } // the detective has formally accused someone, and confirmed it
  | { type: 'close' }; // the killer is accused but the case has not been made, and the detective has run out of road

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
  /** continue: the scene goes on. broken: the killer confesses. unproven: right person, case not made. wrong: an innocent was accused. */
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

export interface AccuseRequest {
  caseId: string;
  suspectId: string;
}

export interface AccuseResponse {
  correct: boolean;
  killer: { id: string; name: string; reveal: string };
  accused: { id: string; name: string; reveal: string };
  suspects: { id: string; name: string; secret: string; reveal: string }[];
}

export interface Env {
  OPENAI_API_KEY: string;
  ACCESS_CODE?: string;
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
