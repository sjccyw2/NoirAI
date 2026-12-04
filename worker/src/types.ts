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
export type SessionMode = 'interrogation' | 'partner' | 'confession';

export interface Turn {
  role: 'user' | 'assistant';
  text: string;
}

export interface Progress {
  /** Suspect ids the player has spoken to. */
  questioned: string[];
  /** Suspect ids whose secret the player has uncovered. */
  secretsFound: string[];
  /** Statements the player pinned to the notebook. */
  pins: { source: string; text: string }[];
}

export interface SessionRequest {
  caseId: string;
  characterId: string; // "s_001" … or "partner"
  mode: SessionMode;
  sdp: string;
  revealed?: boolean; // has this suspect's secret already been uncovered?
  history?: Turn[]; // earlier conversation with this character
  progress?: Progress;
}

export interface SessionResponse {
  sessionId: string;
  sdp: string;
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
  JUDGE_MODEL?: string;
  DIRECTOR_MODE?: string;
  IDLE_TIMEOUT_S?: string;
  DEBUG_EVENTS?: string;
  OPENAI_BASE_URL?: string;
}
