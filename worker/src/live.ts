// Builds the GPT-Live session configuration for a character.
// Field names here were checked against the live API's request validation.

import { getCase } from './cases';
import { languageFor, voiceFor } from './casting';
import {
  LISTENER_INSTRUCTIONS,
  NO_BACKEND_INSTRUCTIONS,
  confessionActorInstructions,
  lineActorInstructions,
  LINE_HELD,
  lineOpening,
  narrationText,
  narratorInstructions,
  narratorOpening,
  partnerActorInstructions,
  partnerDirectorInstructions,
  sceneActorInstructions,
  sceneExhibits,
  sceneIndex,
  sceneOpening,
  scenesOf,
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

const SCRIPTS: NarrationScript[] = ['briefing', 'opening', 'closing', 'epilogue'];

export function buildLiveSession(req: SessionRequest, env: Env): Record<string, unknown> {
  const scenario = getCase(req.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');
  // A last case has no partner: Conan is one of the people being questioned, and nobody is there to ask for help.
  // Only the silent listener at the gathering still goes by his id, and its voice is never heard.
  if (scenario.lastOf && req.characterId === 'partner' && req.mode !== 'listen') throw new RequestError(400, 'There is no partner in this case.');

  const directorMode: DirectorMode = env.DIRECTOR_MODE === 'inline' ? 'inline' : 'backend';
  let directorModel = env.DIRECTOR_MODEL || 'gpt-6-luna';
  // Chinese text is roughly one token per character; English about four characters per token.
  const charBudget = languageFor(scenario.id) === 'en' ? 14000 : 3500;
  const history = trimHistory(req.history, charBudget);

  let instructions: string;
  let backend: string;
  let input: InputItem[] = [];
  let wakeOnSpeech = true;
  // Whose voice it is. A case's cold open may be told by someone of its own.
  let voice = req.characterId;

  if (req.mode === 'narration') {
    if (req.characterId !== 'narrator') throw new RequestError(400, 'Narration requires characterId "narrator".');
    const script = req.script ?? 'briefing';
    if (!SCRIPTS.includes(script)) throw new RequestError(400, 'Unknown script.');
    // A comic may be picked up at a later panel. Anything that is not a whole panel number starts at the top.
    const from = script !== 'briefing' && Number.isInteger(req.from) && req.from! > 0 ? req.from! : 0;
    // One panel by itself: a take for a recording.
    const only = script !== 'briefing' && req.only === true;
    if (!narrationText(scenario, script, from, only)) throw new RequestError(400, from ? 'There is nothing left to read from there.' : 'This case has no such script.');
    instructions = narratorInstructions(scenario, script);
    if (script === 'opening' && scenario.host) voice = 'host';
    // The rest of a last case's ending may be told by Conan himself, in his own voice.
    if (script === 'epilogue' && scenario.epilogue?.voice === 'partner') voice = 'partner';
    backend = NO_BACKEND_INSTRUCTIONS;
    input = [developer(narratorOpening(scenario, script, from, only))];
    wakeOnSpeech = false; // the narrator starts reading at once
  } else if (req.mode === 'scene') {
    // The partner walks the scene with the detective; in a last case, its guide does (voice key "host").
    const walker = scenario.guide ? 'host' : 'partner';
    if (req.characterId !== walker) throw new RequestError(400, `Scene mode requires characterId "${walker}".`);
    // A case may have more than one place to walk; a place that is not there is the first.
    const at = sceneIndex(scenario, req.scene);
    if (!scenesOf(scenario).length || !sceneExhibits(scenario, at).length) throw new RequestError(404, 'This case has no scene to walk.');
    // Conan holds the scene's whole inventory himself. It is short and public, so there is no director to consult.
    instructions = sceneActorInstructions(scenario, at);
    backend = NO_BACKEND_INSTRUCTIONS;
    if (history.length) {
      input = historyItems(history);
      input.push(developer('The boss is still looking round the scene with you. Wait for them to speak.'));
    } else {
      input = [developer(sceneOpening(scenario, at))];
      wakeOnSpeech = false; // Conan speaks first
    }
  } else if (req.mode === 'line') {
    // The gathering: one line, written by the stage director, said in this character's voice.
    const host = req.characterId === 'host' && Boolean(scenario.guide); // a last case's guide, hosting the gathering
    if (req.characterId !== 'partner' && !host && !scenario.suspects.some((s) => s.id === req.characterId)) throw new RequestError(404, 'Unknown character.');
    const line = typeof req.line === 'string' ? req.line.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 500) : '';
    // An actor made ready ahead of time has no line yet: it is handed over on the session when the turn comes.
    const held = req.hold === true;
    if (!line && !held) throw new RequestError(400, 'There is no line to say.');
    // Conan's lines on the tour of the first case are said as to a newcomer, not to a room full of suspects.
    instructions = lineActorInstructions(scenario, req.characterId, (req.setting === 'tour' || req.setting === 'desk') && req.characterId === 'partner' ? req.setting : 'gathering', held);
    backend = NO_BACKEND_INSTRUCTIONS;
    if (held) input = [developer(LINE_HELD)]; // and it waits: nobody speaks to it, so nothing wakes it but the cue
    else {
      input = [developer(lineOpening(line))];
      wakeOnSpeech = false; // the line is said at once
    }
  } else if (req.mode === 'listen') {
    if (req.characterId !== 'partner') throw new RequestError(400, 'Listening requires characterId "partner".');
    instructions = LISTENER_INSTRUCTIONS;
    backend = NO_BACKEND_INSTRUCTIONS;
  } else if (req.mode === 'partner') {
    if (req.characterId !== 'partner') throw new RequestError(400, 'Partner mode requires characterId "partner".');
    instructions = partnerActorInstructions(scenario);
    backend = partnerDirectorInstructions(scenario, req.progress);
    // Reasoning over the whole case is harder than playing one suspect; it can use a stronger model.
    directorModel = env.PARTNER_MODEL || directorModel;
    input = historyItems(history);
    const handoff = typeof req.handoff === 'string' ? req.handoff.replace(/[<>]/g, '').trim().slice(0, 400) : '';
    if (handoff) {
      // The detective turned to Conan mid-interrogation; he answers what was said, at once and aloud.
      // What the two of them said before is given to him as a note rather than as turns of his own. Here he
      // speaks without being spoken to, and a voice model that is shown its earlier turns as written text and
      // then prompted in writing may answer in writing: words on the screen and no voice. (A precaution: the
      // cause of that silence has not been pinned down.)
      const earlier = history.length
        ? `For reference only, what you and the boss have said to each other so far:\n${history.map((t) => `${t.role === 'user' ? 'BOSS' : 'YOU'}: ${t.text.replace(/\s+/g, ' ')}`).join('\n')}\n\n`
        : '';
      input = [developer(`${earlier}The boss has just turned to you from questioning a suspect and said: "${handoff}". Answer that now, out loud, briefly, in character.`)];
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
    // The narrator has a reading voice of his own; Conan's is a different, livelier one.
    audio: { output: { voice: voiceFor(scenario.id, voice) } },
    delegation: {
      type: 'responses',
      // Give the director a moment before the voice model fills the silence itself.
      acknowledgement_delay_ms: 600,
      responses: {
        model: directorModel,
        instructions: backend,
        reasoning: { effort: 'low' },
        text: { verbosity: 'low' },
        // Room for a whole confession (a truthPayload runs to 600 words) and the little thinking before it.
        max_output_tokens: 1200,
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
