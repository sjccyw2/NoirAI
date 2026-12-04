// Builds the GPT-Live session configuration for a character.
// Field names here were checked against the live API's request validation.

import { getCase } from './cases';
import { languageFor, voiceFor } from './casting';
import {
  ACCUSATION_BEGINS,
  NO_BACKEND_INSTRUCTIONS,
  accusationActorInstructions,
  accusationDirectorInstructions,
  confessionActorInstructions,
  narrationText,
  narratorInstructions,
  narratorOpening,
  partnerActorInstructions,
  partnerDirectorInstructions,
  sceneActorInstructions,
  sceneExhibits,
  sceneOpening,
  suspectActorInstructions,
  suspectDirectorInstructions,
  trimHistory,
  type DirectorMode,
} from './prompts';
import type { Env, NarrationScript, SessionRequest, Turn } from './types';

export class RequestError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// Events the browser is allowed to receive. session.started, session.updated and
// session.closed echo the full session config, including the director's prompt
// with the solution, so they are kept off the data channel.
const BROWSER_EVENTS = [
  'session.input_transcript.delta',
  'session.output_transcript.delta',
  'session.delegation.created',
  'session.resumed',
  'session.paused',
  'session.usage.updated',
  'session.instructions.appended',
  'session.thinking.appended',
  'session.commentary.appended',
  'session.input_audio.muted',
  'session.input_audio.unmuted',
  'error',
];

type InputItem = {
  type: 'message';
  role: 'developer' | 'user' | 'assistant';
  content: { type: 'input_text' | 'output_text'; text: string }[];
};

function historyItems(history: Turn[]): InputItem[] {
  return history.map((t) =>
    t.role === 'user'
      ? { type: 'message', role: 'user', content: [{ type: 'input_text', text: t.text }] }
      : { type: 'message', role: 'assistant', content: [{ type: 'output_text', text: t.text }] },
  );
}

const developer = (text: string): InputItem => ({
  type: 'message',
  role: 'developer',
  content: [{ type: 'input_text', text }],
});

const SCRIPTS: NarrationScript[] = ['briefing', 'opening', 'closing'];

/**
 * How many turns at the end of a restored conversation belong to the
 * accusation itself rather than the questioning before it. The browser may
 * send it as `accusationTurns`; without it, everything restored is taken to
 * be earlier questioning (voice) or is left unmarked (quiet mode).
 */
export function accusationTurns(body: unknown, restored: number): number | null {
  const n = (body as { accusationTurns?: unknown } | null)?.accusationTurns;
  return typeof n === 'number' && Number.isInteger(n) && n >= 0 ? Math.min(n, restored) : null;
}

export function buildLiveSession(req: SessionRequest, env: Env): Record<string, unknown> {
  const scenario = getCase(req.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');

  const directorMode: DirectorMode = env.DIRECTOR_MODE === 'inline' ? 'inline' : 'backend';
  let directorModel = env.DIRECTOR_MODEL || 'gpt-6-luna';
  // Chinese text is roughly one token per character; English about four characters per token.
  const charBudget = languageFor(scenario.id) === 'en' ? 14000 : 3500;
  const history = trimHistory(req.history, charBudget);

  let instructions: string;
  let backend: string;
  let input: InputItem[] = [];
  let wakeOnSpeech = true;

  if (req.mode === 'narration') {
    if (req.characterId !== 'narrator') throw new RequestError(400, 'Narration requires characterId "narrator".');
    const script = req.script ?? 'briefing';
    if (!SCRIPTS.includes(script)) throw new RequestError(400, 'Unknown script.');
    if (!narrationText(scenario, script)) throw new RequestError(400, 'This case has no such script.');
    instructions = narratorInstructions(scenario);
    backend = NO_BACKEND_INSTRUCTIONS;
    input = [developer(narratorOpening(scenario, script))];
    wakeOnSpeech = false; // the narrator starts reading at once
  } else if (req.mode === 'scene') {
    if (req.characterId !== 'partner') throw new RequestError(400, 'Scene mode requires characterId "partner".');
    if (!scenario.scene || !sceneExhibits(scenario).length) throw new RequestError(404, 'This case has no scene to walk.');
    // Conan holds the scene's whole inventory himself. It is short and public, so there is no director to consult.
    instructions = sceneActorInstructions(scenario);
    backend = NO_BACKEND_INSTRUCTIONS;
    if (history.length) {
      input = historyItems(history);
      input.push(developer('The boss is still looking round the scene with you. Wait for them to speak.'));
    } else {
      input = [developer(sceneOpening(scenario))];
      wakeOnSpeech = false; // Conan speaks first
    }
  } else if (req.mode === 'partner') {
    if (req.characterId !== 'partner') throw new RequestError(400, 'Partner mode requires characterId "partner".');
    instructions = partnerActorInstructions(scenario);
    backend = partnerDirectorInstructions(scenario, req.progress);
    // Reasoning over the whole case is harder than playing one suspect; it can use a stronger model.
    directorModel = env.PARTNER_MODEL || directorModel;
    input = historyItems(history);
    const handoff = typeof req.handoff === 'string' ? req.handoff.trim().slice(0, 400) : '';
    if (handoff) {
      // The detective turned to Conan mid-interrogation; he answers what was said.
      input.push(developer(`The boss has just turned to you from questioning a suspect and said: "${handoff}". Answer that now, briefly, in character.`));
      wakeOnSpeech = false;
    } else if (!history.length) {
      input = [developer('The boss has just walked over to your desk. Greet them in one short line, in character, then wait.')];
      wakeOnSpeech = false; // Conan speaks first
    }
  } else {
    const suspect = scenario.suspects.find((s) => s.id === req.characterId);
    if (!suspect) throw new RequestError(404, 'Unknown character.');

    if (req.mode === 'confession') {
      if (!suspect.isKiller) throw new RequestError(400, 'Nothing to confess.');
      instructions = confessionActorInstructions(scenario, suspect);
      backend = NO_BACKEND_INSTRUCTIONS;
      input = [developer('The detective has just named you as the killer. Begin your confession now.')];
      wakeOnSpeech = false;
    } else if (req.mode === 'accusation') {
      const revealed = req.revealed === true;
      instructions = accusationActorInstructions(scenario, suspect, { mode: directorMode, revealed });
      backend = accusationDirectorInstructions(scenario, suspect, { mode: directorMode, revealed });
      // Deciding whether the case has been made means keeping count of the points across the whole
      // accusation. The small director model was measured to break too late or too early at "all
      // but one"; the stronger one held (scripts/eval-accusation.ts). One short conversation a game.
      directorModel = (env as { ACCUSATION_MODEL?: string }).ACCUSATION_MODEL || env.PARTNER_MODEL || 'gpt-6.2-sol';
      // The earlier questioning is restored, then a line marks where the accusation
      // begins: only what the detective says after it counts towards the case.
      const since = accusationTurns(req, history.length) ?? 0;
      input = historyItems(history.slice(0, history.length - since));
      input.push(developer(`${ACCUSATION_BEGINS(suspect)} Wait for the detective to speak.`));
      input.push(...historyItems(history.slice(history.length - since)));
    } else {
      const revealed = req.revealed === true;
      instructions = suspectActorInstructions(scenario, suspect, { mode: directorMode, revealed });
      backend = suspectDirectorInstructions(scenario, suspect, { mode: directorMode, revealed });
      input = historyItems(history);
      if (history.length) {
        input.push(developer('The detective has come back to question you again. Wait for them to speak.'));
      }
    }
  }

  const session: Record<string, unknown> = {
    model: env.LIVE_MODEL || 'gpt-live-1.1',
    instructions,
    // The narrator reads in the partner's voice: one familiar voice for the file and for the hints.
    audio: { output: { voice: voiceFor(scenario.id, req.characterId === 'narrator' ? 'partner' : req.characterId) } },
    delegation: {
      type: 'responses',
      // Give the director a moment before the voice model fills the silence itself.
      acknowledgement_delay_ms: 600,
      responses: {
        model: directorModel,
        instructions: backend,
        reasoning: { effort: 'low' },
        text: { verbosity: 'low' },
        max_output_tokens: 600,
      },
    },
  };
  if (input.length) session.input = input;

  // Standby is billed at a lower rate than active time. Suspects wait for the
  // detective to speak first; every session drops back to standby when idle.
  if (wakeOnSpeech) session.wake_policy = { type: 'speech' };
  const idle = Number(env.IDLE_TIMEOUT_S ?? '30');
  if (Number.isInteger(idle) && idle >= 5 && idle <= 60) session.idle_timeout_s = idle;

  if (env.DEBUG_EVENTS !== '1') {
    session.client = { data_channel: { allowed_server_events: BROWSER_EVENTS.map((type) => ({ type })) } };
  }

  return session;
}
