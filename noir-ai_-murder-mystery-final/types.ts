export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface Relationship {
  targetId: string; // ID of the other person
  type: string; // e.g. "Wife", "Rival", "Secret Lover"
  description: string; // How they feel about them
}

export interface TimelineEvent {
  time: string;
  description: string; // What actually happened
  witnesses: string[]; // IDs of suspects who saw this. Use "all" for public events.
}

export interface Suspect {
  id: string;
  name: string;
  role: string; // e.g., "The Butler", "The Business Partner"
  description: string; // Visual description
  personality: string;
  timeline: string; // Their public alibi (might be a lie)
  motive: string;
  secret: string; // Something they want to hide
  truthPayload: string; // The specific info they reveal when the secret is found
  isKiller: boolean;
  portraitUrl: string; // Now mandatory static URL
  postGameReveal: string; // Explanation of how they killed or why they are innocent
  secretFound?: boolean; // Result of AI analysis at end of game
  secretKeywords?: string[]; // Keywords that trigger secret detection
  relationships: Relationship[]; // How they relate to others
}

export interface CrimeScene {
  victimName: string;
  causeOfDeath: string;
  location: string;
  timeOfDeath: string;
  clues: string[];
  backgroundStory: string; // Brief context for the police report
}

export interface Scenario {
  id: string;
  title: string;
  era: string; // e.g., "Victorian London", "Cyberpunk 2099"
  difficulty: string;
  introText: string; // Long form backstory (200+ words)
  commonKnowledge: string; // Short background shared by all suspects
  summary: string; // Short summary for case selection screen
  tags: string[]; // Hashtags for case selection screen
  crimeScene: CrimeScene;
  suspects: Suspect[];
  killerId: string;
  globalTimeline: TimelineEvent[]; // The "Sacred Timeline" of truth
  imageUrl?: string; // Generated scene image
  crimeSceneUrl?: string; // URL for the crime scene photo
}

export interface Evidence {
  id: string;
  text: string;
  source: string;
  timestamp: number;
  imageUrl?: string; // Optional image attachment
}

export type GameState = 'auth' | 'intro' | 'selection' | 'briefing' | 'loading_assets' | 'playing' | 'analyzing' | 'solved' | 'failed';

export interface ChatSession {
  suspectId: string;
  messages: Message[];
}

// New Types for AI Tester
export type TesterActionType = 'ASK' | 'SWITCH' | 'ACCUSE' | 'THINK';

export interface TesterAction {
  action: TesterActionType;
  targetId?: string; // For SWITCH or ACCUSE
  content: string; // The question to ask, or the thought process
  reasoning: string; // The internal logic for the UI
}

export interface TesterLogEntry {
  timestamp: number;
  action: TesterActionType;
  suspectName?: string;
  question?: string;
  answer?: string;
  reasoning: string;
}