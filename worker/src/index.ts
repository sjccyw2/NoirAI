// Five Liars backend: a stateless Cloudflare Worker.
//
// It holds the two things that must never reach the browser: the OpenAI key and
// the solution to each case. The game on GitHub Pages calls it to
//   POST /api/session  open a GPT-Live voice session with a character
//   POST /api/judge    ask whether a suspect just gave up their secret
//   POST /api/talk     quiet mode: one typed exchange with a character
//   POST /api/command  work out what the detective asked the partner to do
//   POST /api/gathering   the last scene: what the suspects say as the detective lays out the case
//   POST /api/statements  write up who says they were where, from the player's own interviews
//   POST /api/scene    ask the partner about something at the crime scene
//   POST /api/accuse   name the killer and get the verdict
//   POST /api/playtest developer mode's playtester: one turn of the model playing the game (game/src/autoplay.ts),
//                      sent on to Anthropic with the Worker's CLAUDE_TESTER key
//   GET  /api/health   check the deployment

import { AFTER, ARCS, asStage, isArc, onDesk } from './arc';
import { SIXTH, TRUTH, glassReads, inPlay, throughGlass } from './arcTruth';
import { artPath } from './art';
import { getCase } from './cases';
import { POINTS, TRIES, answered, standing } from './gather';
import { RequestError, buildLiveSession } from './live';
import {
  DESK_SCHEMA,
  GATHERING_SCHEMA,
  JUDGE_SCHEMA,
  STATEMENTS_SCHEMA,
  commandInstructions,
  commandSchema,
  confessionTextInstructions,
  deskInstructions,
  fileLines,
  gatheringInstructions,
  hostSpeaker,
  judgeInstructions,
  partnerTextInstructions,
  sceneExhibits,
  sceneIndex,
  sceneSchema,
  sceneTextInstructions,
  statementsInstructions,
  suspectTextInstructions,
  trimHistory,
} from './prompts';
import type {
  AccuseRequest,
  AccuseResponse,
  CommandRequest,
  CommandResponse,
  DeskRequest,
  DeskResponse,
  TalkRequest,
  TalkResponse,
  Env,
  GatherLine,
  GatherRequest,
  GatherResponse,
  GatherState,
  JudgeRequest,
  JudgeResponse,
  Scenario,
  SceneRequest,
  SceneResponse,
  SessionRequest,
  SessionResponse,
  Statement,
  StatementsRequest,
  StatementsResponse,
  Conflict,
  ClosedVerdict,
  Suspect,
  Turn,
  FixedLine,
} from './types';

const MAX_BODY_BYTES = 200_000;

function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin') ?? '';
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const ok = allowed.includes('*') || allowed.includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin || '*' : allowed[0] ?? 'null',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    // X-Noir-Key is the header's name from before the game was renamed; copies of the game loaded before then still send it.
    'Access-Control-Allow-Headers': 'Content-Type, X-Five-Liars-Key, X-Noir-Key',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(data: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}

/** Constant-time comparison so the access code cannot be guessed by timing. */
function sameSecret(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) diff |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return diff === 0;
}

async function readJson<T>(request: Request): Promise<T> {
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) throw new RequestError(413, 'Request too large.');
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new RequestError(400, 'Body must be JSON.');
  }
}

async function openai(env: Env, path: string, body: unknown): Promise<{ status: number; data: any }> {
  const base = env.OPENAI_BASE_URL || 'https://api.openai.com';
  const res = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  let data: any = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { status: res.status, data };
}

/** Upstream error messages can name fields but never contain prompt text; safe to pass on. */
function upstreamError(status: number, data: any): RequestError {
  const message = data?.error?.message ?? `OpenAI returned ${status}.`;
  const param = data?.error?.param ? ` (${data.error.param})` : '';
  return new RequestError(502, `${message}${param}`);
}

async function handleSession(request: Request, env: Env): Promise<SessionResponse> {
  const body = await readJson<SessionRequest>(request);
  if (typeof body.sdp !== 'string' || !body.sdp.startsWith('v=')) throw new RequestError(400, 'Missing SDP offer.');
  if (typeof body.caseId !== 'string' || typeof body.characterId !== 'string') {
    throw new RequestError(400, 'Missing caseId or characterId.');
  }
  if (!['interrogation', 'partner', 'scene', 'confession', 'narration', 'line', 'listen'].includes(body.mode)) {
    throw new RequestError(400, 'Unknown mode.');
  }
  const session = buildLiveSession(body, env);
  const { status, data } = await openai(env, '/v1/live/sessions', {
    session,
    transport: { type: 'webrtc', sdp: body.sdp },
  });
  if (status >= 300 || !data?.transport?.sdp) throw upstreamError(status, data);
  return { sessionId: data.session?.id ?? '', sdp: data.transport.sdp };
}

function outputText(data: any): string {
  if (typeof data?.output_text === 'string') return data.output_text;
  for (const item of data?.output ?? []) {
    if (item?.type !== 'message') continue;
    for (const part of item.content ?? []) {
      if (part?.type === 'output_text' && typeof part.text === 'string') return part.text;
    }
  }
  return '';
}

async function handleJudge(request: Request, env: Env): Promise<JudgeResponse> {
  const body = await readJson<JudgeRequest>(request);
  const scenario = getCase(body.caseId);
  const suspect = scenario?.suspects.find((s) => s.id === body.suspectId);
  if (!scenario || !suspect) throw new RequestError(404, 'Unknown case or suspect.');
  const exchange = (Array.isArray(body.exchange) ? body.exchange : [])
    .filter((t) => t && (t.role === 'user' || t.role === 'assistant') && typeof t.text === 'string')
    .slice(-12);
  if (!exchange.some((t) => t.role === 'assistant')) return { revealed: false, pressure: 0 };

  const transcript = exchange
    .map((t) => `${t.role === 'user' ? 'DETECTIVE' : 'SUSPECT'}: ${t.text.slice(0, 4000)}`)
    .join('\n');

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.JUDGE_MODEL || 'gpt-6-luna',
    instructions: judgeInstructions(scenario, suspect),
    input: transcript,
    reasoning: { effort: 'low' },
    max_output_tokens: 400,
    text: { format: { type: 'json_schema', name: 'verdict', strict: true, schema: JUDGE_SCHEMA } },
  });
  if (status >= 300) throw upstreamError(status, data);

  let parsed: { secret_revealed?: boolean; pressure?: number } = {};
  try {
    parsed = JSON.parse(outputText(data));
  } catch {
    parsed = {};
  }
  const revealed = parsed.secret_revealed === true;
  const pressure = ([0, 1, 2, 3].includes(parsed.pressure ?? -1) ? parsed.pressure : 0) as 0 | 1 | 2 | 3;
  return revealed ? { revealed, pressure, secret: suspect.secret } : { revealed, pressure };
}

/** Quiet mode: one typed exchange with a character. */
async function handleTalk(request: Request, env: Env): Promise<TalkResponse> {
  const body = await readJson<TalkRequest>(request);
  const scenario = getCase(body.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
  const history = trimHistory(body.history, 12000);

  let instructions: string;
  let speaker: string;
  let opening = '';
  if (body.mode === 'partner') {
    if (scenario.lastOf) throw new RequestError(400, 'There is no partner in this case.');
    instructions = partnerTextInstructions(scenario, body.progress);
    speaker = 'Conan';
    opening = 'The boss has just walked over to your desk. Greet them in one short line.';
  } else {
    const suspect = scenario.suspects.find((s) => s.id === body.characterId);
    if (!suspect) throw new RequestError(404, 'Unknown character.');
    speaker = suspect.name;
    if (body.mode === 'confession') {
      if (!suspect.isKiller) throw new RequestError(400, 'Nothing to confess.');
      instructions = confessionTextInstructions(scenario, suspect);
      opening = 'The detective has just named you as the killer. Begin your confession now.';
    } else if (body.mode === 'interrogation') {
      instructions = suspectTextInstructions(scenario, suspect, body.revealed === true);
    } else {
      throw new RequestError(400, 'Unknown mode.');
    }
  }
  if (!message && !opening) throw new RequestError(400, 'Nothing was said.');
  if (!message && history.length) throw new RequestError(400, 'Nothing was said.');

  const lines = (turns: Turn[]) => turns.map((t) => `${t.role === 'user' ? 'DETECTIVE' : speaker.toUpperCase()}: ${t.text}`).join('\n');
  const transcript = history.length ? `Conversation so far:\n${lines(history)}\n\n` : '';
  const input = message ? `${transcript}DETECTIVE: ${message}\n\nWrite what ${speaker} says next.` : opening;

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.TEXT_MODEL || 'gpt-6.2-sol',
    instructions,
    input,
    reasoning: { effort: 'low' },
    text: { verbosity: 'low' },
    // Room for a whole confession (a truthPayload runs to 600 words) and the little thinking before it.
    max_output_tokens: 1200,
  });
  if (status >= 300) throw upstreamError(status, data);
  // A stray mood tag or name label is not part of what the character says.
  const reply = outputText(data)
    .trim()
    .replace(/^\[[^\]]{1,24}\]\s*/, '')
    .replace(new RegExp(`^${speaker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*`, 'i'), '')
    .replace(/^"([\s\S]*)"$/, '$1');
  if (!reply) throw new RequestError(502, 'The character had nothing to say. Try again.');
  return { reply };
}

const COMMANDS: CommandResponse['action'][] = ['none', 'question', 'partner', 'file', 'briefing', 'pin', 'accuse', 'gather', 'confirm', 'cancel'];

/** Works out whether the detective just asked the partner to do something. */
async function handleCommand(request: Request, env: Env): Promise<CommandResponse> {
  const body = await readJson<CommandRequest>(request);
  const scenario = getCase(body.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');
  // Commands are things the detective asks the partner to do, and a last case has no partner: the game's own buttons do it all.
  if (scenario.lastOf) throw new RequestError(400, 'There is no partner in this case to give commands to.');
  const utterance = typeof body.utterance === 'string' ? body.utterance.trim().slice(0, 600) : '';
  if (!utterance) return { action: 'none', suspectId: null };
  const where = body.where === 'suspect' ? 'suspect' : 'partner';
  const pending = body.pending && (body.pending.accuse === null || scenario.suspects.some((s) => s.id === body.pending!.accuse)) ? body.pending : undefined;

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.JUDGE_MODEL || 'gpt-6-luna',
    instructions: commandInstructions(scenario, where, pending),
    input: `The detective said: "${utterance}"`,
    reasoning: { effort: 'low' },
    max_output_tokens: 300,
    text: { format: { type: 'json_schema', name: 'command', strict: true, schema: commandSchema(scenario) } },
  });
  if (status >= 300) throw upstreamError(status, data);

  let parsed: Partial<CommandResponse> = {};
  try {
    parsed = JSON.parse(outputText(data));
  } catch {
    parsed = {};
  }
  let action = COMMANDS.includes(parsed.action as CommandResponse['action']) ? parsed.action! : 'none';
  let suspectId = scenario.suspects.some((s) => s.id === parsed.suspectId) ? parsed.suspectId! : null;
  // Guard rails the model's answer must fit, whatever it said.
  if ((action === 'confirm' || action === 'cancel') && !pending) action = 'none';
  if (action === 'confirm' && !pending?.accuse) action = 'none';
  if (action === 'partner' && where === 'partner') action = 'none';
  if (action === 'question' && !suspectId) action = 'none';
  if (action !== 'question' && action !== 'accuse') suspectId = null;
  return { action, suspectId };
}

/**
 * One beat of the gathering. The stage director (a text model that holds the
 * solution) writes what is said in reply to the detective; the score it keeps
 * is checked and combined here, so that things once established stay
 * established and the outcome follows from the facts of the case rather than
 * from the model's say-so.
 */
async function handleGathering(request: Request, env: Env): Promise<GatherResponse> {
  const body = await readJson<GatherRequest>(request);
  const scenario = getCase(body.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');
  const ids = scenario.suspects.map((s) => s.id);
  const killer = scenario.killerId;
  // Who keeps the floor: Conan ("conan"), or in a last case its guide ("host").
  const host = hostSpeaker(scenario);
  const event = body.event;
  if (!event || !['open', 'say', 'accuse', 'close'].includes(event.type)) throw new RequestError(400, 'Unknown event.');

  const before: GatherState = {
    cleared: [...new Set((Array.isArray(body.state?.cleared) ? body.state.cleared : []).filter((id) => ids.includes(id) && id !== killer))],
    accused: ids.includes(body.state?.accused ?? '') ? body.state.accused : null,
    why: body.state?.why === true,
    how: body.state?.how === true,
    passed: POINTS.filter((p) => Array.isArray(body.state?.passed) && body.state.passed.includes(p)),
    tries: Math.min(TRIES - 1, Math.max(0, Math.floor(Number(body.state?.tries) || 0))),
  };
  const found = (Array.isArray(body.found) ? body.found : []).filter((id) => ids.includes(id));
  const transcript: GatherLine[] = (Array.isArray(body.transcript) ? body.transcript : [])
    .filter((l) => l && typeof l.text === 'string' && l.text.trim() && (l.speaker === 'detective' || l.speaker === host || ids.includes(l.speaker)))
    .slice(-60)
    .map((l) => ({ speaker: l.speaker, text: l.text.trim().slice(0, 600) }));

  let safeEvent = event;
  if (event.type === 'say') {
    const text = typeof event.text === 'string' ? event.text.trim().slice(0, 1500) : '';
    if (!text) throw new RequestError(400, 'Nothing was said.');
    safeEvent = { type: 'say', text, to: ids.includes(event.to ?? '') ? event.to : null };
  } else if (event.type === 'accuse') {
    if (!ids.includes(event.suspectId)) throw new RequestError(404, 'Unknown character.');
    if (before.accused) throw new RequestError(400, 'Someone has already been accused.');
  } else if (event.type === 'close') {
    if (before.accused !== killer) throw new RequestError(400, 'There is nothing to close.');
  }

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.TEXT_MODEL || 'gpt-6.2-sol',
    instructions: gatheringInstructions(scenario, found, before, transcript, safeEvent),
    input: 'Write this beat.',
    reasoning: { effort: 'low' },
    max_output_tokens: 1500,
    text: { verbosity: 'low', format: { type: 'json_schema', name: 'beat', strict: true, schema: GATHERING_SCHEMA(scenario) } },
  });
  if (status >= 300) throw upstreamError(status, data);
  let beat: { addressed?: string | null; lines?: GatherLine[]; cleared?: string[]; why?: boolean; how?: boolean; naming?: string | null; breaks?: boolean } = {};
  try {
    beat = JSON.parse(outputText(data));
  } catch {
    beat = {};
  }

  const lines = (beat.lines ?? [])
    .filter((l) => l && (l.speaker === host || ids.includes(l.speaker)) && typeof l.text === 'string' && l.text.trim())
    .slice(0, 3)
    // A stray stage direction or quotation mark is not part of what is said.
    .map((l) => ({ speaker: l.speaker, text: l.text.replace(/\*[^*]*\*|\([^)]*\)/g, ' ').replace(/^["“]|["”]$/g, '').replace(/\s+/g, ' ').trim().slice(0, 400) }))
    .filter((l) => l.text);

  const scored = event.type === 'say';
  // Only what the detective says can clear someone or establish the case; other events leave the score alone.
  const shown = { why: before.why || (scored && beat.why === true), how: before.how || (scored && beat.how === true) };
  const state: GatherState = {
    // A speech to an accused killer is an answer to Conan's question: it may also use up a try at it (gather.ts).
    ...(scored && before.accused === killer ? answered(before, shown) : { ...before, ...shown }),
    cleared: scored ? [...new Set([...before.cleared, ...(beat.cleared ?? []).filter((id) => ids.includes(id) && id !== killer)])] : before.cleared,
    accused: event.type === 'accuse' ? event.suspectId : before.accused,
  };
  let outcome: GatherResponse['outcome'] = 'continue';
  if (event.type === 'close') outcome = 'unproven';
  else if (state.accused && state.accused !== killer) outcome = 'wrong';
  else if (state.accused === killer) outcome = standing(state);

  // Naming someone starts the accusation; it only counts once the detective confirms it.
  const naming = scored && !before.accused && ids.includes(beat.naming ?? '') ? beat.naming! : null;
  // A case may have some lines in fixed words (Scenario.confirm, Guide.open, Guide.wrong). They are said exactly as
  // written, each by its own speaker; one whose speaker is nobody in the room is dropped.
  const fixed = (said: FixedLine[] | undefined): GatherLine[] | undefined => {
    const kept = (said ?? []).filter((l) => (l.speaker === host || ids.includes(l.speaker)) && l.line?.trim()).map((l) => ({ speaker: l.speaker, text: l.line }));
    return kept.length ? kept : undefined;
  };
  const confirm = naming && scenario.confirm ? (fixed(scenario.confirm.when?.[naming]) ?? fixed([scenario.confirm])) : undefined;
  const guide = scenario.guide;
  const others = lines.filter((l) => l.speaker !== host);
  let said = lines;
  if (naming) said = confirm ?? lines.filter((l) => l.speaker === host).slice(0, 1);
  else if (event.type === 'open' && guide?.open) said = [{ speaker: host, text: guide.open }, ...others];
  else if (event.type === 'accuse' && event.suspectId !== killer && guide?.wrong) said = [...others, { speaker: host, text: guide.wrong }];
  return {
    // The accused answers once the accusation is confirmed, not before, so the moment is played once.
    // Until then only the host speaks, to ask whether the detective means it.
    lines: said,
    spotlight: naming ?? (event.type === 'accuse' ? event.suspectId : scored && ids.includes(beat.addressed ?? '') ? beat.addressed! : null),
    naming,
    state,
    outcome,
  };
}

const squash = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/**
 * Writes up the statements board: what each suspect has claimed, and which
 * claims clash. The model sees the public case file and the conversations the
 * player sends, never the solution, so the board can only show what was said.
 */
async function handleStatements(request: Request, env: Env): Promise<StatementsResponse> {
  const body = await readJson<StatementsRequest>(request);
  const scenario = getCase(body.caseId);
  if (!scenario) throw new RequestError(404, 'Unknown case.');
  const conversations: Record<string, Turn[]> = {};
  for (const s of scenario.suspects) {
    const turns = Array.isArray(body.conversations?.[s.id]) ? body.conversations[s.id] : [];
    const kept = turns.filter((t) => t && (t.role === 'user' || t.role === 'assistant') && typeof t.text === 'string' && t.text.trim());
    if (kept.some((t) => t.role === 'assistant')) conversations[s.id] = kept;
  }
  if (!Object.keys(conversations).length) return { statements: [], conflicts: [] };

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.JUDGE_MODEL || 'gpt-6-luna',
    instructions: statementsInstructions(scenario, conversations),
    input: 'Write up the statements and any conflicts.',
    reasoning: { effort: 'low' },
    max_output_tokens: 4000,
    text: { format: { type: 'json_schema', name: 'statements', strict: true, schema: STATEMENTS_SCHEMA(scenario) } },
  });
  if (status >= 300) throw upstreamError(status, data);

  let parsed: { statements?: Omit<Statement, 'id'>[]; conflicts?: { a: number; b: number | null; exhibit: number | null; note: string }[] } = {};
  try {
    parsed = JSON.parse(outputText(data));
  } catch {
    parsed = {};
  }
  // Keep only entries for suspects who have actually spoken, and only quotes that really are their words.
  const spoken = Object.fromEntries(Object.entries(conversations).map(([id, turns]) => [id, squash(turns.filter((t) => t.role === 'assistant').map((t) => t.text).join(' '))]));
  const ids = new Map<number, string>();
  const statements: Statement[] = [];
  (parsed.statements ?? []).slice(0, 18).forEach((st, i) => {
    if (!st || !(st.suspectId in spoken) || typeof st.claim !== 'string' || !st.claim.trim()) return;
    const quote = typeof st.quote === 'string' && st.quote.trim() && spoken[st.suspectId].includes(squash(st.quote)) ? st.quote.trim().slice(0, 200) : '';
    const id = `st${statements.length + 1}`;
    ids.set(i, id);
    statements.push({
      id,
      suspectId: st.suspectId,
      when: String(st.when ?? '').trim().slice(0, 60),
      minute: Number.isInteger(st.minute) && st.minute! >= 0 && st.minute! < 2880 ? st.minute : null,
      claim: st.claim.trim().slice(0, 200),
      quote,
    });
  });
  const conflicts: Conflict[] = [];
  for (const cf of (parsed.conflicts ?? []).slice(0, 6)) {
    const a = ids.get(cf?.a);
    const b = cf?.b === null ? null : ids.get(cf?.b);
    const exhibit = Number.isInteger(cf?.exhibit) && cf.exhibit! >= 1 && cf.exhibit! <= scenario.crimeScene.clues.length ? cf.exhibit : null;
    if (!a || b === undefined || a === b || (b === null && exhibit === null) || typeof cf.note !== 'string' || !cf.note.trim()) continue;
    conflicts.push({ a, b, exhibit: b === null ? exhibit : null, note: cf.note.trim().slice(0, 240) });
  }
  return { statements, conflicts };
}

/**
 * At the scene: the detective asks the partner about something in their own
 * words. The model is given the scene's public inventory and nothing else; it
 * answers as Conan and says which exhibit, if any, the question was about.
 */
async function handleScene(request: Request, env: Env): Promise<SceneResponse> {
  const body = await readJson<SceneRequest>(request);
  const scenario = getCase(body.caseId);
  const at = scenario ? sceneIndex(scenario, body.scene) : 0;
  const exhibits = scenario ? sceneExhibits(scenario, at).map((h) => h.clue) : [];
  if (!scenario || !exhibits.length) throw new RequestError(404, 'Unknown case, or a case with no scene to walk.');
  const question = typeof body.question === 'string' ? body.question.trim().slice(0, 600) : '';
  if (!question) throw new RequestError(400, 'Nothing was asked.');
  const found = exhibits.filter((clue) => Array.isArray(body.found) && body.found.includes(clue));
  const history = trimHistory(body.history, 3000).slice(-12);

  // The one who walks the scene: Conan, or in a last case its guide. A last case without a guide has nobody to ask.
  if (scenario.lastOf && !scenario.guide) throw new RequestError(404, 'There is nobody to ask at this scene.');
  const walker = scenario.guide ? scenario.guide.first.toUpperCase() : 'CONAN';
  const detective = scenario.guide ? 'DETECTIVE' : 'BOSS';
  const transcript = history.map((t) => `${t.role === 'user' ? detective : walker}: ${t.text.slice(0, 400)}`).join('\n');
  const { status, data } = await openai(env, '/v1/responses', {
    model: env.TEXT_MODEL || 'gpt-6.2-sol',
    instructions: sceneTextInstructions(scenario, found, at),
    input: `${transcript ? `At the scene so far:\n${transcript}\n\n` : ''}${detective}: ${question}`,
    reasoning: { effort: 'low' },
    max_output_tokens: 500,
    text: { verbosity: 'low', format: { type: 'json_schema', name: 'scene', strict: true, schema: sceneSchema(scenario, at) } },
  });
  if (status >= 300) throw upstreamError(status, data);

  let parsed: { reply?: unknown; clue?: unknown } = {};
  try {
    parsed = JSON.parse(outputText(data));
  } catch {
    parsed = {};
  }
  const reply = typeof parsed.reply === 'string' ? parsed.reply.trim().replace(/^"([\s\S]*)"$/, '$1').slice(0, 600) : '';
  if (!reply) throw new RequestError(502, `${scenario.guide?.first ?? 'Conan'} had nothing to say. Try again.`);
  // Whatever the model answered, the game is only ever told about an exhibit that is really at this scene.
  const clue = typeof parsed.clue === 'number' && exhibits.includes(parsed.clue) ? parsed.clue : null;
  return { reply, clue };
}

/**
 * Conan's desk, between cases: the arc across cases. One answer to one thing the boss did there. The Worker keeps
 * nothing, so the game says where the arc stands; everything it says is cut down here to what can be true (a
 * thing that is not on the desk yet has not been looked at, and a secret is out only if the arc has come that far).
 */
async function handleDesk(request: Request, env: Env): Promise<DeskResponse> {
  const body = await readJson<DeskRequest>(request);
  if (!isArc(body.arc)) throw new RequestError(404, 'Unknown arc.');
  const arc = body.arc;
  const truth = TRUTH[arc];
  let stage = asStage(body.stage);
  // The desk as it is afterwards is only for a boss who closed the last case: they say whom they named, and it has
  // to be the right name. Anything else gets the desk as it was before.
  const closedLast = Boolean(truth.after) && typeof body.proof === 'string' && getCase(ARCS[arc].lastCase)?.suspects.some((s) => s.isKiller && s.id === body.proof);
  if (stage >= AFTER && !closedLast) stage = 4;
  const desk = onDesk(arc, stage).map((e) => e.id);
  const given = Array.isArray(body.seen) ? body.seen : [];
  const seen = desk.filter((id) => given.includes(id));
  if (glassReads(arc, stage) && seen.includes('card') && given.includes(SIXTH)) seen.push(SIXTH);
  // A secret that could not have been admitted yet is not out, whatever the game says.
  let out = 0;
  while (out < 2 && out < Number(body.out) && stage >= truth.secrets[out].from) out += 1;
  // By then everything is out, whether he was made to say it or told it himself.
  if (stage >= AFTER) out = 2;
  const event = body.event;

  if (event?.type === 'file') {
    const file = fileLines(arc, stage, out);
    return { lines: file.lines, out: file.out, ...(file.out > out ? { admitted: true } : {}), ...(file.opened ? { last: truth.last } : {}) };
  }

  if (event?.type === 'glass') {
    if (!truth.small || !desk.includes('card')) throw new RequestError(404, 'There is nothing to read there.');
    // Before its time the line stays a hair of grey, and he says nothing. After the last case there is a seventh.
    return { ...throughGlass(arc, stage), out };
  }

  if (event?.type !== 'say') throw new RequestError(400, 'Nothing happened at the desk.');
  const said = typeof event.text === 'string' ? event.text.trim().slice(0, 600) : '';
  if (!said) throw new RequestError(400, 'Nothing was said.');
  const history = trimHistory(body.history, 4000).slice(-14);
  const transcript = history.map((t) => `${t.role === 'user' ? 'BOSS' : 'CONAN'}: ${t.text.slice(0, 500)}`).join('\n');
  const secret = inPlay(arc, stage, seen, out);

  const { status, data } = await openai(env, '/v1/responses', {
    model: env.PARTNER_MODEL || env.TEXT_MODEL || 'gpt-6.2-sol',
    instructions: deskInstructions(arc, stage, seen, out),
    input: `${transcript ? `At the desk so far:\n${transcript}\n\n` : ''}BOSS: ${said}`,
    reasoning: { effort: 'low' },
    max_output_tokens: 700,
    text: { verbosity: 'low', format: { type: 'json_schema', name: 'desk', strict: true, schema: DESK_SCHEMA } },
  });
  if (status >= 300) throw upstreamError(status, data);

  let parsed: { reply?: unknown; admitted?: unknown } = {};
  try {
    parsed = JSON.parse(outputText(data));
  } catch {
    parsed = {};
  }
  // An admission is always made in the words written for it, and only of the secret that was in play.
  if (secret && parsed.admitted === true) return { lines: [secret.line], out: out + 1, admitted: true };
  const reply = typeof parsed.reply === 'string' ? parsed.reply.trim().replace(/^"([\s\S]*)"$/, '$1').slice(0, 700) : '';
  if (!reply) throw new RequestError(502, 'Conan had nothing to say. Try again.');
  return { lines: [reply], out };
}

async function handleAccuse(request: Request, env: Env): Promise<AccuseResponse> {
  const body = await readJson<AccuseRequest>(request);
  const scenario = getCase(body.caseId);
  const accused = scenario?.suspects.find((s) => s.id === body.suspectId);
  const killer = scenario?.suspects.find((s) => s.isKiller);
  if (!scenario || !accused || !killer) throw new RequestError(404, 'Unknown case or suspect.');
  // A last case is not lost on a wrong name: it stays open and the detective looks again, so nothing of the
  // solution may go with the answer. Who did it, every secret and the closing comic wait for the right name.
  if (scenario.lastOf && accused.id !== killer.id) return { correct: false, open: true, accused: { id: accused.id, name: accused.name } };
  const verdict: ClosedVerdict = {
    correct: accused.id === killer.id,
    killer: { id: killer.id, name: killer.name, reveal: killer.postGameReveal },
    accused: { id: accused.id, name: accused.name, reveal: accused.postGameReveal },
    suspects: scenario.suspects.map((s) => ({ id: s.id, name: s.name, secret: s.secret, reveal: s.postGameReveal })),
  };
  const finale = scenario.finale;
  if (finale) {
    verdict.finale = {
      panels: finale.panels.map((p) => ({ image: artPath(scenario.id, p.image), caption: p.caption, say: p.say })),
      ...(finale.audio ? { audio: finale.audio } : {}),
    };
  }
  // The rest of a last case's ending is for the detective who named the right person, and nobody else.
  if (scenario.epilogue && verdict.correct) {
    verdict.epilogue = {
      panels: scenario.epilogue.panels.map((p) => ({ image: artPath(scenario.id, p.image), caption: p.caption, say: p.say })),
      voice: scenario.epilogue.voice ?? 'narrator',
    };
  }
  return verdict;
}

// ---- The playtester ----

/** The models the playtester may play on (game/src/personas.ts). */
const PLAYTEST_MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];
/** What a playtester's request may carry, and nothing else. */
const PLAYTEST_FIELDS = ['model', 'max_tokens', 'system', 'tools', 'tool_choice', 'output_config', 'cache_control', 'messages', 'fallbacks'];
const PLAYTEST_BETAS = ['server-side-fallback-2026-07-01'];
/** A whole playthrough is sent each turn: a long one runs to several hundred kilobytes. */
const PLAYTEST_MAX_BYTES = 4_000_000;
const PLAYTEST_MAX_TOKENS = 8_000;

/**
 * One turn of developer mode's playtester, sent on to the Anthropic API with the Worker's own key, so that the key
 * never reaches a browser. Only a request shaped like the playtester's is sent: its models, its fields, its betas, a
 * capped length, and tools of its own (none of Anthropic's server tools, which would spend on more than talk).
 * Anthropic's answer, error or not, is handed back as it came.
 */
async function handlePlaytest(request: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  if (!env.CLAUDE_TESTER) throw new RequestError(503, 'The server has no playtester key (CLAUDE_TESTER).');
  const text = await request.text();
  if (text.length > PLAYTEST_MAX_BYTES) throw new RequestError(413, 'The playtest has grown too long to send.');
  let sent: { betas?: unknown; body?: Record<string, unknown> };
  try {
    sent = JSON.parse(text);
  } catch {
    throw new RequestError(400, 'Invalid JSON.');
  }
  const body = sent.body;
  const betas = Array.isArray(sent.betas) ? sent.betas : [];
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RequestError(400, 'No request to send.');
  if (!PLAYTEST_MODELS.includes(String(body.model))) throw new RequestError(400, `The playtester plays on ${PLAYTEST_MODELS.join(', ')} only.`);
  const extra = Object.keys(body).filter((k) => !PLAYTEST_FIELDS.includes(k));
  if (extra.length) throw new RequestError(400, `Not allowed in a playtest: ${extra.join(', ')}.`);
  if (typeof body.max_tokens !== 'number' || body.max_tokens > PLAYTEST_MAX_TOKENS) throw new RequestError(400, `max_tokens must be at most ${PLAYTEST_MAX_TOKENS}.`);
  if (betas.some((b) => !PLAYTEST_BETAS.includes(String(b)))) throw new RequestError(400, 'Not an allowed beta.');
  const tools = Array.isArray(body.tools) ? (body.tools as { type?: string }[]) : [];
  if (tools.some((t) => t.type !== undefined && t.type !== 'custom')) throw new RequestError(400, 'Only the playtester\'s own tools are allowed.');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': env.CLAUDE_TESTER,
      'anthropic-version': '2023-06-01',
      ...(betas.length ? { 'anthropic-beta': betas.join(',') } : {}),
    },
    body: JSON.stringify(body),
  });
  return new Response(res.body, {
    status: res.status,
    headers: { 'Content-Type': res.headers.get('content-type') ?? 'application/json', 'Cache-Control': 'no-store', ...cors },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const { pathname } = new URL(request.url);
    try {
      if (pathname === '/api/health' && request.method === 'GET') {
        return json({ ok: true, keyConfigured: Boolean(env.OPENAI_API_KEY), locked: Boolean(env.ACCESS_CODE) }, 200, cors);
      }

      if (!pathname.startsWith('/api/')) throw new RequestError(404, 'Not found.');
      if (request.method !== 'POST') throw new RequestError(405, 'Use POST.');
      if (env.ACCESS_CODE && !sameSecret(request.headers.get('X-Five-Liars-Key') ?? request.headers.get('X-Noir-Key') ?? '', env.ACCESS_CODE)) {
        throw new RequestError(401, 'Wrong access code.');
      }
      // The playtester talks to Anthropic, not OpenAI.
      if (pathname === '/api/playtest') return await handlePlaytest(request, env, cors);
      if (!env.OPENAI_API_KEY && pathname !== '/api/accuse') {
        throw new RequestError(503, 'The server has no OpenAI key configured.');
      }

      if (pathname === '/api/session') return json(await handleSession(request, env), 200, cors);
      if (pathname === '/api/judge') return json(await handleJudge(request, env), 200, cors);
      if (pathname === '/api/talk') return json(await handleTalk(request, env), 200, cors);
      if (pathname === '/api/command') return json(await handleCommand(request, env), 200, cors);
      if (pathname === '/api/gathering') return json(await handleGathering(request, env), 200, cors);
      if (pathname === '/api/statements') return json(await handleStatements(request, env), 200, cors);
      if (pathname === '/api/scene') return json(await handleScene(request, env), 200, cors);
      if (pathname === '/api/desk') return json(await handleDesk(request, env), 200, cors);
      if (pathname === '/api/accuse') return json(await handleAccuse(request, env), 200, cors);
      // Lets the game check an access code without spending anything.
      if (pathname === '/api/unlock') return json({ ok: true }, 200, cors);
      throw new RequestError(404, 'Not found.');
    } catch (err) {
      if (err instanceof RequestError) return json({ error: err.message }, err.status, cors);
      console.error(err);
      return json({ error: 'Unexpected server error.' }, 500, cors);
    }
  },
};
