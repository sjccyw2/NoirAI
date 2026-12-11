// Client for the Cloudflare Worker. The Worker's address defaults to the
// deployed one below; VITE_API_BASE replaces it at build time (local
// development), and ?api=https://… replaces it for one device (testing). A
// branch preview's copy of the game calls the preview.
import { answered, asking, standing } from '../../worker/src/gather';
import { caseById, scenesOf } from './cases';
import { LEGACY_KEY_HEADER } from './legacy';
import type { AccuseResponse, ClosedVerdict, CommandRequest, CommandResponse, DeskRequest, DeskResponse, GatherRequest, GatherResponse, JudgeResponse, SceneRequest, SceneResponse, SessionRequest, SessionResponse, StatementsResponse, TalkRequest, TalkResponse, Turn } from './shared';

/** The deployed Worker. Not a secret: it only answers with the access code. */
const DEPLOYED_API_BASE = 'https://noirai.oakaystudio.workers.dev';

const params = new URLSearchParams(location.search);

export const MOCK = params.has('mock');

/** A server address without anything that got stuck to the end of it: "https://host/path", no "?…" and no "#…". */
function address(text: string | null): string {
  if (!text) return '';
  try {
    const url = new URL(text.trim());
    return /^https?:$/.test(url.protocol) ? `${url.origin}${url.pathname}`.replace(/\/+$/, '') : '';
  } catch {
    return '';
  }
}

function resolveBase(): string {
  // ?api=… names another server and is remembered. An address typed with something else run onto the end of it
  // ("…workers.dev?voicecheck") is tidied, and so is one that was remembered that way.
  const override = address(params.get('api'));
  const stored = localStorage.getItem('five-liars.api');
  const kept = override || address(stored);
  if (kept && kept !== stored) localStorage.setItem('five-liars.api', kept);
  else if (!kept && stored) localStorage.removeItem('five-liars.api');
  // A copy of the game that a Worker serves calls that Worker: the deployed one for the deployed game, and a branch
  // preview (another workers.dev address) for the copy it serves, so a preview tries its own server's changes.
  const served = /\.workers\.dev$/.test(location.hostname) ? location.origin : '';
  return (kept || import.meta.env.VITE_API_BASE || served || DEPLOYED_API_BASE).replace(/\/+$/, '');
}

export const API_BASE = resolveBase();

export const accessCode = {
  get: () => localStorage.getItem('five-liars.code') ?? '',
  set: (code: string) => localStorage.setItem('five-liars.code', code),
};

/** The header the access code travels in. */
const KEY_HEADER = 'X-Five-Liars-Key';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function call<T>(path: string, body?: unknown): Promise<T> {
  const send = (keyHeader: string) =>
    fetch(`${API_BASE}${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: body === undefined ? {} : { 'Content-Type': 'application/json', [keyHeader]: accessCode.get() },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  let res: Response;
  try {
    res = await send(KEY_HEADER);
  } catch {
    try {
      // A server from before the rename refuses the new header outright, which looks like a dropped connection.
      if (body === undefined) throw new Error('unreachable');
      res = await send(LEGACY_KEY_HEADER);
    } catch {
      throw new ApiError(0, 'Could not reach the game server. Check your connection and try again.');
    }
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, (data as { error?: string }).error ?? `Server error ${res.status}.`);
  return data as T;
}

export const api = {
  health: () => call<{ ok: boolean; keyConfigured: boolean; locked: boolean }>('/api/health'),
  unlock: () => call<{ ok: boolean }>('/api/unlock', {}),
  session: (req: SessionRequest) => call<SessionResponse>('/api/session', req),
  /** Quiet mode: one typed exchange. */
  talk: (req: TalkRequest): Promise<TalkResponse> => {
    if (!MOCK) return call<TalkResponse>('/api/talk', req);
    const said = req.message;
    const reply =
      req.mode === 'confession'
        ? 'Very well. You have me. I did it, and I would do it again.'
        : req.mode === 'partner'
          ? said
            ? /bring|fetch|file|killer/i.test(said) ? 'Right away, boss.' : 'Nobody has explained that cufflink yet. I would put it to the business partner.'
            : 'Boss! Coffee? What do you need?'
          : /evidence|proof|saw you|front of you/i.test(said)
            ? 'All right. I lied about where I was. The truth is I was somewhere I should not have been.'
            : 'I have told the constable everything already. I was exactly where I said I was.';
    return new Promise((resolve) => setTimeout(() => resolve({ reply }), 250));
  },
  /** What, if anything, the detective just asked the partner to do. */
  command: (req: CommandRequest): Promise<CommandResponse> => {
    if (!MOCK) return call<CommandResponse>('/api/command', req);
    const text = req.utterance.toLowerCase();
    const suspects = caseById(req.caseId)?.suspects ?? [];
    const named = suspects.find((s) => s.name.toLowerCase().split(/[\s.']+/).some((part) => part.length > 2 && text.includes(part)));
    let action: CommandResponse['action'] = 'none';
    if (req.pending?.accuse && /\b(yes|sure|certain)\b/.test(text)) action = 'confirm';
    else if (req.pending && /\b(no|not yet|never mind)\b/.test(text)) action = 'cancel';
    else if (/suspects in|everyone together|gather/.test(text)) action = 'gather';
    else if (/name the killer|accuse/.test(text) || (req.pending && named)) action = 'accuse';
    else if (/(bring|fetch|get) /.test(text) && named) action = 'question';
    else if (/back to the (case )?file/.test(text)) action = 'file';
    else if (/briefing/.test(text)) action = 'briefing';
    else if (/note that|write that down/.test(text)) action = 'pin';
    else if (req.where === 'suspect') action = 'partner';
    return Promise.resolve({ action, suspectId: action === 'question' || action === 'accuse' ? (named?.id ?? null) : null });
  },
  /** Who says they were where, and what clashes, written up from the player's own interviews. */
  statements: (caseId: string, conversations: Record<string, Turn[]>): Promise<StatementsResponse> => {
    if (!MOCK) return call<StatementsResponse>('/api/statements', { caseId, conversations });
    // Mock mode: each questioned suspect's first answer becomes a claim, and the first two clash.
    const statements = Object.entries(conversations)
      .map(([suspectId, turns]) => ({ suspectId, line: turns.find((t) => t.role === 'assistant')?.text ?? '' }))
      .filter((x) => x.line)
      .map((x, i) => ({ id: `st${i + 1}`, suspectId: x.suspectId, when: `11:${String(i * 10).padStart(2, '0')} PM`, minute: 1380 + i * 10, claim: `Says: ${x.line.slice(0, 60)}`, quote: x.line.slice(0, 160) }));
    const conflicts = statements.length > 1 ? [{ a: 'st1', b: 'st2', exhibit: null, note: 'These two accounts cannot both be true (mock mode).' }] : [];
    return new Promise((resolve) => setTimeout(() => resolve({ statements, conflicts }), 200));
  },
  /** The gathering: what the room says next, and how the detective's case stands. */
  gathering: (req: GatherRequest): Promise<GatherResponse> => {
    if (!MOCK) return call<GatherResponse>('/api/gathering', req);
    // Mock mode: a room that follows simple cues, so the whole scene can be played without a server.
    const c = caseById(req.caseId);
    const suspects = c?.suspects ?? [];
    const killer = 's_003';
    // Who keeps the floor: Conan, or in a last case its guide ("host"), who calls the detective by her own word.
    const host = c?.guide ? 'host' : 'conan';
    const boss = c?.guide?.address ?? 'boss';
    let state = { ...req.state, cleared: [...req.state.cleared] };
    const lines: GatherResponse['lines'] = [];
    let spotlight: string | null = null;
    let naming: string | null = null;
    const e = req.event;
    const QUESTION = { how: `How did they do it, ${boss}?`, why: `And why, ${boss}?` };
    const END: GatherResponse['lines'] = [{ speaker: killer, text: 'You can prove none of the rest. Good evening.' }, { speaker: host, text: `It is enough to hold them, ${boss}. Case closed.` }];
    if (e.type === 'open') {
      lines.push({ speaker: host, text: `Everyone is here, ${boss}. The floor is yours.` }, { speaker: suspects[0].id, text: 'Must you keep us here with the door shut?' });
    } else if (e.type === 'say') {
      const text = e.text.toLowerCase();
      const named = suspects.find((s) => s.name.toLowerCase().split(/[\s.']+/).some((part) => part.length > 2 && text.includes(part)));
      const who = named?.id ?? e.to;
      const shown = { how: state.how || /\bhow\b|poison/.test(text), why: state.why || /\bwhy\b|because/.test(text) };
      if (state.accused === killer) {
        // The killer stands accused: this is an answer to Conan's question (the Worker's own rules, from gather.ts).
        const before = state;
        const inHand = asking(before);
        state = { ...answered(before, shown), cleared: before.cleared };
        const next = asking(state);
        if (state.how && state.why) lines.push({ speaker: killer, text: 'Enough. Yes. It was me.' });
        else if (!next) lines.push(...END);
        else if (next !== inHand) lines.push({ speaker: host, text: `${inHand && state[inHand] ? 'That is it.' : 'We will leave that one.'} ${QUESTION[next]}` });
        else if ((state.how && !before.how) || (state.why && !before.why)) lines.push({ speaker: host, text: `Good. ${QUESTION[next]}` });
        else lines.push({ speaker: killer, text: 'You have proved nothing at all.' }, { speaker: host, text: `Something is still missing, ${boss}. ${QUESTION[next]}` });
      } else {
        state = { ...state, ...shown };
        if (!state.accused && who && /killed|murder|it was you|did it/.test(text)) {
          naming = who;
          // A case may ask it in fixed words, by a speaker of its own (Scenario.confirm), as the Worker does.
          const fixed = c?.confirm ? (c.confirm.when?.[who] ?? [c.confirm]) : [{ speaker: host, line: `Is that your accusation, ${boss}?` }];
          lines.push(...fixed.map((l) => ({ speaker: l.speaker, text: l.line })));
        } else if (who && who !== killer && /secret|lied|hiding/.test(text)) {
          if (!state.cleared.includes(who)) state.cleared.push(who);
          lines.push({ speaker: who, text: 'All right. It is true. But I never laid a hand on him.' });
        } else if (who) {
          lines.push({ speaker: who, text: 'I have nothing to add to what I told you.' });
        }
      }
      spotlight = naming ?? who ?? null;
    } else if (e.type === 'accuse') {
      state.accused = e.suspectId;
      spotlight = e.suspectId;
      if (e.suspectId !== killer) lines.push({ speaker: e.suspectId, text: 'Me? You are out of your mind. I can prove where I was.' }, { speaker: host, text: `That is not how it went, ${boss}.` });
      else if (state.why && state.how) lines.push({ speaker: killer, text: 'Enough. Yes. It was me.' });
      else lines.push({ speaker: killer, text: 'A fine story. You have nothing.' }, { speaker: host, text: `We have our killer, ${boss}. ${QUESTION[asking(state)!]}` });
    } else {
      lines.push(...END);
    }
    const outcome: GatherResponse['outcome'] = e.type === 'close' ? 'unproven' : state.accused && state.accused !== killer ? 'wrong' : state.accused === killer ? standing(state) : 'continue';
    return new Promise((resolve) => setTimeout(() => resolve({ lines, spotlight, naming, state, outcome }), 250));
  },
  judge: (caseId: string, suspectId: string, exchange: Turn[]): Promise<JudgeResponse> => {
    if (MOCK) {
      const said = exchange.filter((t) => t.role === 'assistant').map((t) => t.text).join(' ');
      const revealed = /i lied|the truth is/i.test(said);
      return Promise.resolve(
        revealed ? { revealed, pressure: 3, secret: 'A placeholder secret (mock mode).' } : { revealed, pressure: 1 },
      );
    }
    return call<JudgeResponse>('/api/judge', { caseId, suspectId, exchange });
  },
  /** At the scene: the detective asks the partner about something in their own words. */
  scene: (req: SceneRequest): Promise<SceneResponse> => {
    if (!MOCK) return call<SceneResponse>('/api/scene', req);
    // Mock mode: a question that names a hotspot finds it; anything else is nothing.
    const spots = scenesOf(caseById(req.caseId))[req.scene ?? 0]?.hotspots ?? [];
    const text = req.question.toLowerCase();
    const hit = spots.find((h) => h.label.toLowerCase().split(/\s+/).some((word) => word.length > 3 && text.includes(word)));
    return new Promise((resolve) => setTimeout(() => resolve(hit ? { reply: hit.line, clue: hit.clue } : { reply: 'Nothing there that helps us, boss.', clue: null }), 250));
  },
  /** Conan's desk, between cases: what he says to one thing the boss did there (the arc across cases). */
  desk: (req: DeskRequest): Promise<DeskResponse> => {
    if (!MOCK) return call<DeskResponse>('/api/desk', req);
    // Mock mode: the desk can be walked round, but what he is hiding stays on the server. A line that sounds like
    // a deduction gets a stand-in for the admission, so the steps can be seen.
    const e = req.event;
    let res: DeskResponse;
    if (req.stage >= 5 && e.type === 'glass') {
      // After the last case the glass reads the sixth line and a seventh under it.
      res = { lines: ['Two words, boss. (Mock mode: his own words are on the server.)'], out: 2, small: 'The sixth line (mock mode).', seventh: 'The seventh line (mock mode).' };
    } else if (req.stage >= 5) {
      res = { lines: e.type === 'say' ? ['Ask me anything, boss. (Mock mode: his own words are on the server.)'] : [], out: 2 };
    } else if (e.type === 'file') {
      res = req.stage >= 4
        ? { lines: ['You hold it, boss. (Mock mode: his own words are on the server.)'], out: req.out, last: { title: 'The last case', era: 'Mock mode', lines: ['What is in the file is kept on the server.'] } }
        : { lines: ['Not that one, boss.'], out: req.out };
    } else if (e.type === 'glass') {
      res = req.stage >= 3 ? { lines: ['Good eyes, boss.'], out: req.out, small: 'The sixth line (mock mode).' } : { lines: [], out: req.out };
    } else if (/you (were|made|are)|because|that is why/i.test(e.text) && req.out < 2 && req.stage >= req.out + 2) {
      res = { lines: [`All right, boss. (Mock mode: secret ${req.out + 1} of 2. His own words are on the server.)`], out: req.out + 1, admitted: true };
    } else {
      res = { lines: ['The usual way, boss! Coffee?'], out: req.out };
    }
    return new Promise((resolve) => setTimeout(() => resolve(res), 250));
  },
  accuse: (caseId: string, suspectId: string): Promise<AccuseResponse> => {
    if (MOCK) {
      const blank = (id: string) => ({ id, name: id, secret: 'Placeholder secret.', reveal: 'Placeholder explanation (mock mode).' });
      const c = caseById(caseId);
      // A last case named wrongly stays open, and nothing of the solution comes back, as the Worker does it.
      if (c?.lastOf && suspectId !== 's_003') {
        const accused = c.suspects.find((s) => s.id === suspectId);
        return Promise.resolve({ correct: false, open: true, accused: { id: suspectId, name: accused?.name ?? suspectId } });
      }
      return Promise.resolve({
        correct: suspectId === 's_003',
        killer: blank('s_003'),
        accused: blank(suspectId),
        suspects: ['s_001', 's_002', 's_003', 's_004', 's_005'].map(blank),
        // Mock mode: the opening's panels stand in for the closing comic's.
        ...(c?.finale
          ? {
              finale: { panels: (c.opening?.panels ?? []).filter((p) => p.image !== 'lineup').slice(0, 3) },
            }
          : {}),
        // A last case, named rightly: the rest of it, told by Conan (the opening's last pictures stand in for its own).
        ...(c?.lastOf && suspectId === 's_003'
          ? { epilogue: { panels: (c.opening?.panels ?? []).filter((p) => p.image !== 'lineup').slice(-2).map((p, i) => ({ ...p, say: `The rest of it, page ${i + 1} (mock mode).` })), voice: 'partner' as const } }
          : {}),
      });
    }
    return call<AccuseResponse>('/api/accuse', { caseId, suspectId });
  },
};

/**
 * A verdict that closes the case, for the dev tools and the recording script, which need the ending's words.
 * In a numbered case a verdict on anyone does. In a last case only the right name does, so each is tried in turn.
 */
export async function closingVerdict(caseId: string, suspectIds: string[]): Promise<ClosedVerdict> {
  for (const id of suspectIds) {
    const verdict = await api.accuse(caseId, id);
    if (!verdict.open) return verdict;
  }
  throw new ApiError(0, 'No name closes this case.');
}
