// Developer mode: a small panel for whoever is working on the game.
//
// `?dev` in the address switches it on, and it stays on until the tab is
// closed. It has these keys and a readout:
//
//   Clear memory   forgets everything this browser has saved of the game and
//                  starts again at the cover, as someone who has never played.
//                  For going through the first visit and Conan's tour again.
//   (case list)    which case the keys after it act on: Gathering, Ending
//                  and Rec comics. It follows the case on screen until a case
//                  is chosen from it, and stays on that case from then on.
//   Gathering      goes straight to the gathering of the chosen case.
//   Ending         closes the chosen case as solved and goes to its
//                  verdict: the stamp, the closing comic, the verdict sheet.
//   Rec …          records Conan's lines on the tour, or the narrator's
//                  reading of the comics, through the live voice model, and
//                  downloads the takes as one zip (record.ts). The comics
//                  are recorded for the chosen case, or for every case at once.
//   Playtest …     a model plays the chosen case in text as one of the people
//                  the game might reach (personas.ts), or as each of them in
//                  turn, through the game's own screens, while you watch:
//                  what they think and do runs down the log under the keys.
//                  It ends with their own short report on how it went and how
//                  it felt (under 300 words), shown in the panel with a Copy
//                  key, and Full session downloads every move. It plays with the game server's key
//                  (the Worker's CLAUDE_TESTER, behind the access code), or with an Anthropic key of your own,
//                  kept in this browser (Key). See autoplay.ts.
//   Arc / Stage    the trial of the arc across cases (arc.ts): which of the two
//                  candidate arcs is on, if either, and how far along it is
//                  shown, whatever has been closed. Desk goes to his desk.
//                  Grey file opens the arc's last case as if he had just
//                  handed it over (the arc is shown at stage 4 if it was
//                  earlier). The two grey files are also at the end of the
//                  case list, for Gathering and Ending. At stage 5 with the last case not played, the
//                  name that closes it is fetched, so that the Worker
//                  serves the desk as it is afterwards.
//   (readout)      the voice check: what the open voice line is doing, for
//                  telling a silent server from a silent phone on a device
//                  nobody can attach a debugger to. `?voicecheck` still
//                  switches the panel on, as it did when this was all there was.
//
// With no case on screen and none chosen, the list starts at the first case. The panel folds
// down to a small tab at the left edge (the DEV key), and folds itself when one
// of its keys is used, so the game is seen as a player sees it. It can be moved
// anywhere on the screen by its grip (⠿), or by the DEV tab when folded, and
// stays where it was put until the tab is closed. It is plain DOM
// outside the game's own page, so it is in reach whatever the game is doing,
// Conan's tour included.
import { ApiError, MOCK, api, closingVerdict } from './api';
import { AFTER, ARCS, FILE, lastCaseOf, lastClosed, stageNow, useArc } from './arc';
import { CASES, LAST_CASES, caseById } from './cases';
import { WIPE } from './fresh';
import { KEY_STORE, MODELS, PERSONAS } from './personas';
import { accessCode } from './api';
import type { Wanted } from './record';
import { type View, useStore } from './store';

const KEY = 'five-liars.dev';
const SHUT = 'five-liars.dev.shut';
/** Where the panel was moved to: {x, y} in pixels from the top left. */
const AT = 'five-liars.dev.at';

const on = (() => {
  try {
    // Anywhere in the address will do, including run onto the end of another setting ("?api=…?voicecheck").
    if (/[?&#](dev|voice(check|test))\b/i.test(location.href)) sessionStorage.setItem(KEY, '1');
    return Boolean(sessionStorage.getItem(KEY));
  } catch {
    return false;
  }
})();

const CSS = `
#dev{position:fixed;left:6px;top:6px;z-index:99;max-width:calc(100vw - 12px);max-height:calc(100dvh - 12px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;font:11px/1.35 ui-monospace,Menlo,monospace;color:#d8ffd0;pointer-events:none}
#dev.is-shut{left:0;top:42%}
#dev.is-shut>:not(#dev-bar),#dev.is-shut #dev-bar>:not(#dev-fold){display:none}
#dev-bar,#dev-rec,#dev-play,#dev-arc{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}
#dev-grip{pointer-events:auto;cursor:grab;touch-action:none;user-select:none;display:flex;align-items:center;padding:0 6px;font-size:15px;background:rgba(0,0,0,.86);border:1px solid rgba(216,255,208,.45);border-radius:5px}
#dev.is-dragging #dev-grip,#dev.is-dragging #dev-fold{cursor:grabbing}
#dev.is-shut #dev-fold{touch-action:none}
#dev.is-playing #dev-play>:not(#dev-play-stop):not(#dev-play-report),#dev:not(.is-playing) #dev-play-stop{display:none}
#dev-play-stop{color:#ffb0a0;border-color:rgba(255,176,160,.6)}
#dev.is-playing #dev-rec,#dev.is-playing #dev-arc,#dev.is-playing #voicecheck{display:none}
#dev-play-report:not([href]){display:none}
#dev-play-report{pointer-events:auto;color:inherit;background:rgba(0,0,0,.86);border:1px solid rgba(216,255,208,.45);border-radius:5px;padding:5px 8px;font-size:12px;text-decoration:none}
#dev-log{pointer-events:auto;margin:0 0 4px;padding:6px 8px;width:min(34rem,calc(100vw - 12px));height:30vh;min-height:4rem;max-height:80vh;overflow:auto;resize:vertical;background:rgba(0,0,0,.84);border-radius:6px;white-space:pre-wrap;box-sizing:border-box}
#dev-log:empty{display:none}
#dev-log p{margin:0 0 4px}
#dev-log .is-thought{color:#ffe9a8;font-style:italic}
#dev-log .is-act{color:#d8ffd0;font-weight:bold}
#dev-log .is-see{color:#9fb89a}
#dev-log .is-note{color:#9cd2ff}
#dev-log .is-error{color:#ffb0a0}
#dev #dev-play-persona{max-width:19em}
#dev-note,#dev-who,#voicecheck{pointer-events:auto}
#dev-who{margin:-2px 0 4px;padding:4px 8px;max-width:min(34rem,calc(100vw - 12px));box-sizing:border-box;background:rgba(0,0,0,.78);border-radius:6px;color:#cfe3c9}
#dev.is-playing #dev-who{display:none}
#dev-report{pointer-events:auto;margin:0 0 4px;width:min(34rem,calc(100vw - 12px));box-sizing:border-box;background:rgba(0,0,0,.88);border:1px solid rgba(255,233,168,.45);border-radius:6px}
#dev-report[hidden]{display:none}
#dev-report-head{display:flex;align-items:center;gap:6px;padding:4px 4px 4px 8px;color:#ffe9a8;border-bottom:1px solid rgba(255,233,168,.25)}
#dev-report-head b{flex:1}
#dev-tick{display:none;pointer-events:none;align-self:center;max-width:min(70vw,26rem);padding:4px 8px;background:rgba(0,0,0,.8);border-radius:0 6px 6px 0;color:#ffe9a8;font-style:italic}
#dev-tick>span{display:-webkit-box;overflow:hidden;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#dev.is-shut.is-playing #dev-bar>#dev-tick.is-on{display:block}
#dev.is-shut #dev-bar{flex-wrap:nowrap;gap:0}
#dev-report-text{margin:0;padding:6px 8px;max-height:40vh;overflow:auto;white-space:pre-wrap;color:#fff;font:12px/1.45 ui-sans-serif,system-ui,sans-serif}
#dev-arc{align-items:center}
#dev-arc-note{padding:3px 6px;background:rgba(0,0,0,.82);border-radius:5px}
#dev-arc-note:empty{display:none}
#dev.is-recording #dev-rec>:not(#dev-stop),#dev:not(.is-recording) #dev-stop{display:none}
#dev-stop{color:#ffb0a0;border-color:rgba(255,176,160,.6)}
#dev button{pointer-events:auto;font:inherit;font-size:12px;color:inherit;background:rgba(0,0,0,.86);border:1px solid rgba(216,255,208,.45);border-radius:5px;padding:5px 8px;min-height:28px;cursor:pointer;touch-action:manipulation}
#dev button:active{background:#1d3a1d}
#dev select{pointer-events:auto;font:inherit;font-size:12px;color:inherit;background:rgba(0,0,0,.86);border:1px solid rgba(216,255,208,.45);border-radius:5px;padding:4px 4px;min-height:28px;max-width:11.5em;touch-action:manipulation}
#dev button:disabled,#dev select:disabled{opacity:.5}
#dev.is-shut #dev-fold{border-left:0;border-radius:0 5px 5px 0;padding:6px 5px;opacity:.75}
#dev-note,#voicecheck{margin:0;padding:6px 8px;background:rgba(0,0,0,.82);border-radius:6px;white-space:pre-wrap}
#dev-note{margin-bottom:4px;color:#ffe9a8}
#dev-note:empty{display:none}
@media (max-width:40rem){
#dev-log{height:20dvh}
#dev-report-text{max-height:34dvh}
#dev #dev-play-persona{max-width:15em}
}
`;

const store = () => useStore.getState();
/** A case's number as the panel's keys show it; a last case has none, and is the grey file of its arc. */
const number = (caseId: string) => {
  const last = caseById(caseId)?.lastOf;
  return last ? `grey file ${last}` : String(CASES.findIndex((c) => c.id === caseId) + 1).padStart(2, '0');
};
/** The case on screen, or the first: where the case list stands until a case is chosen from it. */
function target(): string {
  const view = store().view;
  return 'caseId' in view ? view.caseId : CASES[0].id;
}

/** Puts a screen up afresh. It goes by way of the case files, so that a screen already showing is made again from the start. */
function jump(view: View) {
  store().replace({ name: 'files' });
  setTimeout(() => store().go(view), 60);
}

const panel = (() => {
  if (!on) return undefined;
  const make = <K extends keyof HTMLElementTagNameMap>(tag: K, id: string, text = '') => {
    const el = document.createElement(tag);
    el.id = id;
    el.textContent = text;
    return el;
  };
  const style = document.createElement('style');
  style.textContent = CSS;
  const box = make('div', 'dev');
  const bar = make('div', 'dev-bar');
  const fold = make('button', 'dev-fold');
  const clear = make('button', 'dev-clear', 'Clear memory');
  const gathering = make('button', 'dev-gathering');
  const ending = make('button', 'dev-ending');
  const note = make('div', 'dev-note');
  const readout = make('pre', 'voicecheck');
  note.setAttribute('role', 'status');
  clear.title = 'Forget everything this browser has saved of the game and start again at the cover, as a first visit. The server address and access code are kept. The microphone permission is the browser\'s to forget: reset it in the site settings.';
  // Recording: his tour lines, the comics of one case chosen from the list, or every case's comics.
  const rec = make('div', 'dev-rec');
  const recTour = make('button', 'dev-rec-tour', 'Rec tour');
  const pick = make('select', 'dev-rec-pick');
  const recCase = make('button', 'dev-rec-case');
  pick.setAttribute('aria-label', 'The case the keys act on');
  pick.title = 'Which case Gathering, Ending and Rec comics act on. It follows the case on screen until one is chosen here.';
  // The numbered cases, then each arc's last case: the grey files, which only the arc row's trial shows to a player.
  for (const c of [...CASES, ...LAST_CASES]) {
    const option = document.createElement('option');
    option.value = c.id;
    option.textContent = `${number(c.id)} ${c.title}`;
    pick.append(option);
  }
  /** True once a case has been chosen from the list: from then on it stays where it was put. */
  let picked = false;
  const recAll = make('button', 'dev-rec-all', 'Rec all comics');
  const stop = make('button', 'dev-stop', 'Stop and save');
  recTour.title = "Record every line Conan says aloud on the tour, in his own voice, and download the takes as a zip. A few minutes.";
  recAll.title = 'Record the narrator reading the opening and closing comic of every case, a panel a take, and download the takes as a zip. About forty minutes: keep this tab in front.';
  stop.title = 'Stop after the take in hand and download what has been recorded so far.';
  for (const key of [recTour, recCase, recAll]) {
    key.disabled = MOCK;
    if (MOCK) key.title = 'Recording needs the real voice: open the game without ?mock.';
  }
  rec.append(recTour, recCase, recAll, stop);
  // The playtester: who plays, on which model, and the log of what they think and do.
  const grip = make('span', 'dev-grip', '⠿');
  grip.title = 'Drag to move the panel';
  grip.setAttribute('aria-hidden', 'true');
  const play = make('div', 'dev-play');
  const persona = make('select', 'dev-play-persona');
  persona.setAttribute('aria-label', 'Who plays');
  persona.title = 'Who plays the case: one of the people the game might reach, or each of them in turn.';
  for (const p of PERSONAS) persona.append(new Option(`Player: ${p.label}`, p.id));
  persona.append(new Option('Player: everyone, one after another', 'all'));
  // Who the chosen player is, under the keys, so the choice is plain before it is made.
  const who = make('p', 'dev-who');
  const describe = () => {
    const p = PERSONAS.find((x) => x.id === persona.value);
    who.textContent = p ? p.who : `All ${PERSONAS.length}, one after another, each from a fresh start on the case.`;
    who.title = p ? `How they play: ${p.style}` : '';
  };
  persona.onchange = describe;
  describe();
  const model = make('select', 'dev-play-model');
  model.setAttribute('aria-label', 'The model that plays');
  for (const m of MODELS) model.append(new Option(m.label, m.id));
  const go = make('button', 'dev-play-go');
  const halt = make('button', 'dev-play-stop', 'Stop playtest');
  const keyButton = make('button', 'dev-play-key', 'Key');
  keyButton.title = 'The playtester plays with the game server\'s key. Set an Anthropic API key of your own to play with that instead.';
  const save = make('a', 'dev-play-report', 'Full session');
  save.title = 'Download the whole of the last playtest: the report, and every thought, move and reply.';
  const playLog = make('div', 'dev-log');
  playLog.setAttribute('aria-live', 'polite');
  // The playtester's own short report: what it was like to play, ready to copy and pass on.
  const reportBox = make('section', 'dev-report');
  const reportHead = make('div', 'dev-report-head');
  const reportTitle = make('b', 'dev-report-title', "Playtester's report");
  const reportCount = make('span', 'dev-report-count');
  const copy = make('button', 'dev-report-copy', 'Copy');
  copy.title = 'Copy the report, with who played which case and how it ended, to paste to Claude or anyone else.';
  const reportText = make('pre', 'dev-report-text');
  reportHead.append(reportTitle, reportCount, copy);
  reportBox.append(reportHead, reportText);
  reportBox.hidden = true;
  play.append(persona, model, go, halt, keyButton, save);
  // Folded during a playtest, the tab carries the player's latest thought, so the game can be watched full size (a phone).
  const tick = make('span', 'dev-tick');
  const tickText = document.createElement('span');
  tick.append(tickText);
  tick.setAttribute('aria-hidden', 'true');
  const ticker = (text: string) => {
    tickText.textContent = text;
    tick.classList.toggle('is-on', Boolean(text));
  };
  bar.append(grip, fold, tick, clear, pick, gathering, ending);
  // The trial of the arc across cases: which arc, and the stage it is shown at.
  const trial = make('div', 'dev-arc');
  const arcPick = make('select', 'dev-arc-pick');
  const stagePick = make('select', 'dev-arc-stage');
  const toDesk = make('button', 'dev-arc-desk', 'Desk');
  const toFile = make('button', 'dev-arc-file', 'Grey file');
  const arcNote = make('span', 'dev-arc-note');
  arcPick.setAttribute('aria-label', 'The arc across cases being tried');
  stagePick.setAttribute('aria-label', 'The stage the arc is shown at');
  arcPick.title = 'Which candidate arc is on: his desk, the grey file among the case files, and his line on the verdict sheet. Off is the game as players have it.';
  stagePick.title = 'How far along the arc is shown. As earned: by the cases closed (first verdict, then 3, 6 and 10 closed).';
  toDesk.title = "Go to Conan's desk.";
  toFile.title = "Open the arc's last case, the grey file, as if Conan had just handed it over. The arc is shown at stage 4 if it was earlier.";
  for (const [value, text] of [['', 'Arc: off'], ...Object.values(ARCS).map((a) => [a.id, `Arc ${a.id}: ${a.name}`])]) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    arcPick.append(option);
  }
  for (const [value, text] of [['', 'Stage: as earned'], ['0', 'Stage 0: the start'], ['1', 'Stage 1: first verdict'], ['2', 'Stage 2: 3 closed'], ['3', 'Stage 3: 6 closed'], ['4', 'Stage 4: 10 closed'], ['5', 'Stage 5: the last case closed']]) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    stagePick.append(option);
  }
  trial.append(arcPick, stagePick, toDesk, toFile, arcNote);
  const arcLabel = () => {
    const a = useArc.getState();
    arcPick.value = a.arc ?? '';
    stagePick.value = a.force === null ? '' : String(a.force);
    stagePick.disabled = toDesk.disabled = toFile.disabled = !a.arc;
    arcNote.textContent = a.arc ? `stage ${stageNow(a)} · ${a.closed.length} closed · told ${a.desks[a.arc].out}/2` : '';
  };
  arcPick.onchange = () => {
    useArc.getState().choose((arcPick.value || null) as '1' | '8' | null);
    // A desk on screen belongs to the arc that was on: go by way of the case files so it is made again.
    if (store().view.name === 'desk') arcPick.value ? jump({ name: 'desk' }) : store().replace({ name: 'files' });
    void prove();
  };
  /**
   * The last stage, shown without the last case having been played: the Worker serves the desk as it is afterwards
   * only to someone who names the killer, so the name is asked for here, as Ending asks for it.
   */
  let proving: Promise<void> | undefined;
  const prove = () =>
    (proving ??= (async () => {
      const a = useArc.getState();
      const last = a.arc && lastCaseOf(a.arc);
      if (!a.arc || !last || a.force !== AFTER || a.proof[a.arc] || lastClosed(a.arc)) return;
      try {
        const verdict = await closingVerdict(last.id, last.suspects.map((s) => s.id));
        useArc.getState().setProof(a.arc, verdict.killer.id);
        note.textContent = '';
      } catch (err) {
        note.textContent = `Stage 5 is shown, but Conan will answer as at stage 4: ${err instanceof ApiError ? err.message : 'the server could not be asked who closes the last case.'}`;
      }
    })().finally(() => (proving = undefined)));
  stagePick.onchange = () => {
    useArc.getState().setForce(stagePick.value === '' ? null : (Number(stagePick.value) as 0 | 1 | 2 | 3 | 4 | 5));
    void prove();
  };
  toDesk.onclick = async () => {
    await prove();
    setShut(true);
    jump({ name: 'desk' });
  };
  /**
   * Makes an arc's last case one that can be opened: the arc is put on, shown at stage 4 if it was earlier, and he
   * hands the file over as he would at his desk (the file's own title is the Worker's to give). False when he did not.
   */
  const handOver = async (arc: '1' | '8'): Promise<boolean> => {
    if (useArc.getState().arc !== arc) useArc.getState().choose(arc);
    if (stageNow(useArc.getState()) < 4) useArc.getState().setForce(4);
    const d = useArc.getState().desks[arc];
    if (d.last) return true;
    const res = await api.desk({ arc, stage: stageNow(useArc.getState()), seen: d.seen, out: d.out, event: { type: 'file' }, history: [] });
    if (!res.last) return false;
    useArc.getState().patch(arc, (x) => ({ ...x, last: res.last, out: Math.max(x.out, res.out), seen: x.seen.includes(FILE) ? x.seen : [...x.seen, FILE] }));
    return true;
  };
  /** Before a skip acts on a case: a grey file is handed over first. Says why not, and is false, when it could not be. */
  const ready = async (caseId: string): Promise<boolean> => {
    const arc = caseById(caseId)?.lastOf;
    if (!arc) return true;
    try {
      if (await handOver(arc)) return true;
      note.textContent = 'He did not hand the file over.';
    } catch (err) {
      note.textContent = err instanceof ApiError ? err.message : 'The grey file could not be fetched.';
    }
    return false;
  };
  toFile.onclick = async () => {
    const arc = useArc.getState().arc;
    const last = arc && lastCaseOf(arc);
    if (!arc || !last) return void (note.textContent = "This arc's last case is not written yet.");
    toFile.disabled = true;
    try {
      if (!(await ready(last.id))) return;
      const state = store().cases[last.id];
      note.textContent = '';
      setShut(true);
      jump(state?.result ? { name: 'verdict', caseId: last.id } : state?.briefed ? { name: 'board', caseId: last.id } : { name: last.opening ? 'open' : 'brief', caseId: last.id });
    } finally {
      toFile.disabled = !useArc.getState().arc;
    }
  };
  useArc.subscribe(arcLabel);
  arcLabel();
  void prove();
  // The report sits straight under the keys, so that when a playtest ends it is the first thing seen (a phone has room for little else).
  box.append(bar, rec, trial, play, reportBox, who, playLog, note, readout);

  const shut = () => {
    try {
      return Boolean(sessionStorage.getItem(SHUT));
    } catch {
      return false;
    }
  };
  const label = () => {
    box.classList.toggle('is-shut', shut());
    fold.textContent = shut() ? (box.classList.contains('is-playing') ? 'DEV ▶' : 'DEV') : 'DEV: hide';
    fold.setAttribute('aria-expanded', String(!shut()));
    if (!picked) pick.value = target();
    const chosen = number(pick.value);
    // A grey file has no number, and neither the recorder nor the playtester has been taught it.
    const grey = Boolean(caseById(pick.value)?.lastOf);
    const named = grey ? `the ${chosen}` : `case ${chosen}`;
    gathering.textContent = `Gathering ${chosen}`;
    gathering.title = `Go straight to the gathering of ${named}. A closed case is opened again; what was gathered is kept.${grey ? ' The arc is put on and the file handed over first.' : ''}`;
    recCase.textContent = `Rec comics ${chosen}`;
    recCase.disabled = MOCK || grey;
    if (!MOCK) recCase.title = grey ? 'The comics of a grey file are not recorded from here.' : `Record the narrator reading the opening and closing comic of case ${chosen}, a panel a take, and download the takes as a zip. A few minutes.`;
    go.textContent = `Playtest ${chosen}`;
    go.disabled = grey;
    go.title = grey ? 'The playtester has not been taught the grey files: they have no partner to ask, and a wrong name keeps them open.' : `A model plays case ${chosen} from the start, in text, as the person chosen, while you watch. The case's saved progress is cleared first.`;
    ending.textContent = `Ending ${chosen}`;
    ending.title = `Close ${named} as solved and go to its verdict: the stamp, the closing comic and the verdict sheet.${grey ? ' The arc is put on and the file handed over first.' : ''}`;
  };

  const setShut = (to: boolean) => {
    try {
      if (to) sessionStorage.setItem(SHUT, '1');
      else sessionStorage.removeItem(SHUT);
    } catch {
      /* it stays as it is */
    }
    label();
    place();
  };
  fold.onclick = () => {
    if (dragged) return void (dragged = false); // that was a drag, not a press
    setShut(!shut());
  };

  // ---- Moving the panel ----

  /** Puts the panel where it was last moved to, kept on screen. Folded, only its height is kept: the tab stays at the edge. */
  function place() {
    let at: { x: number; y: number } | null = null;
    try {
      at = JSON.parse(sessionStorage.getItem(AT) ?? 'null');
    } catch {
      /* never moved */
    }
    if (!at) return void (box.style.maxHeight = '');
    const top = Math.max(0, Math.min(at.y, innerHeight - 40));
    box.style.top = `${top}px`;
    // Moved down the screen, it is shorter, and scrolls sooner.
    box.style.maxHeight = `${innerHeight - top - 6}px`;
    box.style.left = shut() ? '0px' : `${Math.max(0, Math.min(at.x, innerWidth - 60))}px`;
  }
  let dragged = false;
  const drag = (handle: HTMLElement) => {
    handle.addEventListener('pointerdown', (down) => {
      if (down.button !== 0) return;
      const from = box.getBoundingClientRect();
      const start = { x: down.clientX, y: down.clientY };
      let moving = false;
      const move = (e: PointerEvent) => {
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (!moving && Math.hypot(dx, dy) < 5) return;
        if (!moving) {
          moving = true;
          box.classList.add('is-dragging');
        }
        try {
          // The folded tab moves only up and down: the open panel keeps the place across it was given.
          const kept = shut() ? (JSON.parse(sessionStorage.getItem(AT) ?? 'null')?.x ?? 6) : from.left + dx;
          sessionStorage.setItem(AT, JSON.stringify({ x: kept, y: from.top + dy }));
          place();
        } catch {
          // It moves, but will not be remembered.
          box.style.left = `${from.left + dx}px`;
          box.style.top = `${from.top + dy}px`;
        }
      };
      const end = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        box.classList.remove('is-dragging');
        // A press that never moved is a press; one that did is swallowed by the click that follows it.
        dragged = moving;
        if (moving) setTimeout(() => (dragged = false), 0);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
    });
  };
  drag(grip);
  drag(fold);
  window.addEventListener('resize', place);
  pick.onchange = () => {
    picked = true;
    label();
  };

  clear.onclick = () => {
    try {
      sessionStorage.setItem(WIPE, '1');
    } catch {
      return void (note.textContent = 'This browser will not let the game use its storage, so there is nothing to clear.');
    }
    // Each of the three keys folds the panel away as it goes, so that what it leads to is seen as a player sees it.
    setShut(true);
    // Back to the cover, with the address's settings (?mock, ?api=…) as they were. The forgetting happens as the page loads (fresh.ts).
    history.replaceState(null, '', location.pathname + location.search);
    location.reload();
  };

  gathering.onclick = async () => {
    const caseId = pick.value;
    if (!(await ready(caseId))) return;
    store().patchCase(caseId, (c) => ({ ...c, briefed: true, result: undefined, summation: undefined, closingSeen: undefined }));
    note.textContent = '';
    setShut(true);
    jump({ name: 'gathering', caseId });
  };

  ending.onclick = async () => {
    const caseId = pick.value;
    const suspects = caseById(caseId)!.suspects.map((s) => s.id);
    ending.disabled = true;
    note.textContent = 'Asking the server for the verdict…';
    try {
      if (!(await ready(caseId))) return;
      // The game does not know who did it. A verdict that closes the case names the killer; the verdict on the killer is the one wanted.
      let verdict = await closingVerdict(caseId, suspects);
      if (!verdict.correct) verdict = await closingVerdict(caseId, [verdict.killer.id]);
      const killer = verdict.killer.id;
      // As if the gathering had gone as well as it can: everyone else cleared, the method and motive shown, the killer broken.
      store().patchCase(caseId, (c) => ({
        ...c,
        briefed: true,
        closingSeen: false,
        result: verdict,
        summation: { cleared: suspects.filter((id) => id !== killer), accused: killer, how: true, why: true, outcome: 'broken' },
      }));
      note.textContent = '';
      setShut(true);
      jump({ name: 'verdict', caseId });
    } catch (err) {
      note.textContent = err instanceof ApiError ? err.message : 'The verdict could not be fetched.';
    } finally {
      ending.disabled = false;
    }
  };

  /** Runs a recording and hands over the zip. The recorder is fetched when it is first wanted: most visits never record. */
  const run = async (wanted: Wanted, name: string) => {
    if (box.classList.contains('is-recording')) return;
    box.classList.add('is-recording');
    // Somewhere with no voice line of its own, so that nothing else is said or heard while the takes are made.
    store().replace({ name: 'files' });
    try {
      const { record } = await import('./record');
      const going = record(wanted, (text) => (note.textContent = text));
      stop.onclick = () => {
        note.textContent = 'Stopping after this take…';
        going.stop();
      };
      const { zip, takes, missing } = await going.done;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(zip);
      link.download = `five-liars-takes-${name}.zip`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
      note.textContent = `Recorded ${takes} takes: ${link.download} is in your downloads.${missing.length ? `\nNot recorded (run it again for these): ${missing.join(', ')}` : ''}`;
    } catch (err) {
      note.textContent = err instanceof Error ? err.message : 'The recording could not be made.';
    } finally {
      box.classList.remove('is-recording');
    }
  };
  recTour.onclick = () => void run('tour', 'tour');
  recCase.onclick = () => void run({ comics: [pick.value] }, `comics-${number(pick.value)}`);
  recAll.onclick = () => void run({ comics: CASES.map((c) => c.id) }, 'comics-all');

  // ---- The playtester ----

  /** Whose key the playtester plays with: the game server's, unless one of your own is set. */
  const whose = () => (localStorage.getItem(KEY_STORE) ? 'your own Anthropic key' : 'the game server\'s key');
  keyButton.onclick = () => {
    const mine = !!localStorage.getItem(KEY_STORE);
    const given = prompt(
      `The playtester plays with ${whose()}.\n\nTo play with an Anthropic API key of your own, paste it here; it is kept in this browser only and sent only to the Anthropic API.` +
        (mine ? '\n\nLeave it empty to go back to the game server\'s key.' : ''),
      '',
    );
    if (given === null) return;
    if (given.trim()) localStorage.setItem(KEY_STORE, given.trim());
    else localStorage.removeItem(KEY_STORE);
    note.textContent = `The playtester plays with ${whose()}.`;
  };
  let playing: { stop: () => void } | null = null;
  halt.onclick = () => {
    note.textContent = 'Stopping…';
    playing?.stop();
  };
  /** Puts the report up, and keeps it for the rest of the tab's life, reloads included. */
  const REPORT = 'five-liars.dev.report';
  const showReport = (text: string, count: string) => {
    reportBox.hidden = !text;
    reportText.textContent = text;
    reportCount.textContent = count;
    try {
      sessionStorage.setItem(REPORT, JSON.stringify({ text, count }));
    } catch {
      /* shown, but not kept */
    }
  };
  try {
    const kept = JSON.parse(sessionStorage.getItem(REPORT) ?? 'null');
    if (kept?.text) showReport(kept.text, kept.count ?? '');
  } catch {
    /* nothing kept */
  }
  copy.onclick = async () => {
    const text = reportText.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Without the clipboard (an address that is not https, an older browser), the old way.
      const area = document.createElement('textarea');
      area.value = text;
      document.body.append(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    copy.textContent = 'Copied';
    setTimeout(() => (copy.textContent = 'Copy'), 1800);
  };
  const MARK: Record<string, string> = { thought: '💭 ', act: '▶ ', see: '   ', note: '· ', error: '✗ ', feedback: '' };
  const write = (kind: string, text: string) => {
    if (kind === 'thought') ticker(`💭 ${text}`);
    const line = document.createElement('p');
    line.className = `is-${kind}`;
    line.textContent = (MARK[kind] ?? '') + (kind === 'see' && text.length > 600 ? `${text.slice(0, 600)}…` : text);
    // The log follows the play, unless it has been scrolled back to read something.
    const following = playLog.scrollHeight - playLog.scrollTop - playLog.clientHeight < 40;
    playLog.append(line);
    if (following) playLog.scrollTop = playLog.scrollHeight;
  };
  go.onclick = async () => {
    if (playing) return;
    const key = localStorage.getItem(KEY_STORE) ?? '';
    // The server's key is behind the game's access code.
    if (!key && !accessCode.get()) {
      const code = prompt('The playtester plays with the game server\'s key, behind the game\'s access code. Access code:', '')?.trim();
      if (!code) return void (note.textContent = 'The playtester needs the game\'s access code, or a key of your own (press Key).');
      accessCode.set(code);
    }
    const caseId = pick.value;
    const cast = persona.value === 'all' ? PERSONAS : PERSONAS.filter((p) => p.id === persona.value);
    let stopped = false;
    playing = { stop: () => void (stopped = true) };
    box.classList.add('is-playing');
    ticker('');
    label();
    playLog.textContent = '';
    if (save.href) URL.revokeObjectURL(save.href);
    save.removeAttribute('href');
    note.textContent = 'Loading the playtester…';
    try {
      const { playtest, summary, shareable, words } = await import('./autoplay');
      const runs: Awaited<ReturnType<typeof playtest>['done']>[] = [];
      showReport('', '');
      for (const p of cast) {
        if (stopped) break;
        const status = `${p.label} is playing case ${number(caseId)}, with ${whose()}.`;
        note.textContent = status;
        const going = playtest({
          caseId,
          persona: p,
          model: model.value as (typeof MODELS)[number]['id'],
          key,
          // The report has its own box below the log.
          onEntry: (e) => (e.kind === 'feedback' ? write('note', 'The report is written: see below.') : write(e.kind, e.text)),
          onCost: (dollars) => (note.textContent = `${status} About $${dollars.toFixed(2)} so far.`),
        });
        playing = { stop: () => ((stopped = true), going.stop()) };
        runs.push(await going.done);
        // Each report goes up as it is written, so a long round of everyone can be read as it goes.
        const reports = runs.map(shareable).join('\n\n---\n\n');
        const counts = runs.map((r) => (r.feedback ? `${words(r.feedback)} words` : 'no report'));
        showReport(reports, runs.length > 1 ? counts.join(' · ') : counts[0]);
        reportBox.scrollIntoView({ block: 'nearest' });
      }
      if (runs.length) {
        const text = runs.length > 1 ? summary(runs) : runs[0].report;
        save.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
        save.download = `five-liars-playtest-${number(caseId)}-${runs.length > 1 ? 'everyone' : runs[0].persona.id}.md`;
        note.textContent = `${runs.map((r) => `${r.persona.label}: ${r.outcome}`).join('\n')}\nAbout $${runs.reduce((n, r) => n + r.cost, 0).toFixed(2)} in all. Full session downloads every move.`;
      } else note.textContent = 'Stopped.';
    } catch (err) {
      note.textContent = err instanceof Error ? err.message : 'The playtest could not run.';
    } finally {
      playing = null;
      box.classList.remove('is-playing');
      label();
    }
  };

  const mount = () => {
    document.head.appendChild(style);
    document.body.appendChild(box);
    label();
    place();
  };
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
  // The keys say which case they act on, and until a case is chosen that changes with the screen.
  useStore.subscribe(label);
  return { readout };
})();

// ---- The voice check ----

/**
 * The voice check's readout. An open voice line hands over a way of reading how it is doing, and the panel shows
 * the answer once a second until the line takes it back. Undefined when developer mode is off, so that a line does
 * no measuring nobody will read.
 */
/**
 * In developer mode, every event the voice service sends is written to the console and kept in `window.liveEvents`
 * (`copy(liveEvents)` in the console copies them out). With the Worker's DEBUG_EVENTS=1 that includes what passes
 * between a character's voice and its director, which the game itself never looks at.
 */
export const logEvent = on
  ? (event: unknown): void => {
      const w = window as unknown as { liveEvents?: unknown[] };
      (w.liveEvents ??= []).push(event);
      console.debug('[live]', (event as { type?: string })?.type, event);
    }
  : undefined;

export const voiceCheck = panel && (() => {
  const watched = new Set<() => Promise<string[]>>();
  let last: string[] = ['no voice line open yet'];
  const draw = async () => {
    if (watched.size) last = (await Promise.all([...watched].map((read) => read()))).map((lines) => lines.join('\n'));
    panel.readout.textContent = `VOICE CHECK${watched.size ? '' : ' (line closed; last reading)'}\n${last.join('\n--\n')}`;
  };
  void draw();
  setInterval(() => void draw(), 1000);
  return {
    watch(read: () => Promise<string[]>): () => void {
      watched.add(read);
      return () => void watched.delete(read);
    },
  };
})();
