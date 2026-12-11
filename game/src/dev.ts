// Developer mode: a small panel for whoever is working on the game.
//
// `?dev` in the address switches it on, and it stays on until the tab is
// closed. It has three keys and a readout:
//
//   Clear memory   forgets everything this browser has saved of the game and
//                  starts again at the cover, as someone who has never played.
//                  For going through the first visit and Conan's tour again.
//   Gathering      goes straight to the gathering of the case on screen.
//   Ending         closes the case on screen as solved and goes to its
//                  verdict: the stamp, the closing comic, the verdict sheet.
//   Rec …          records Conan's lines on the tour, or the narrator's
//                  reading of the comics, through the live voice model, and
//                  downloads the takes as one zip (record.ts). The comics
//                  are recorded a case at a time, chosen from a list, or
//                  for every case at once.
//   Arc / Stage    the trial of the arc across cases (arc.ts): which of the two
//                  candidate arcs is on, if either, and how far along it is
//                  shown, whatever has been closed. Desk goes to his desk.
//                  Grey file opens the arc's last case as if he had just
//                  handed it over (the arc is shown at stage 4 if it was
//                  earlier). At stage 5 with the last case not played, the
//                  name that closes it is fetched, so that the Worker
//                  serves the desk as it is afterwards.
//   (readout)      the voice check: what the open voice line is doing, for
//                  telling a silent server from a silent phone on a device
//                  nobody can attach a debugger to. `?voicecheck` still
//                  switches the panel on, as it did when this was all there was.
//
// With no case on screen, the two skips go to the first case, and the list
// of cases to record starts at the first (it follows the case on screen until
// a case is chosen from it). The panel folds
// down to a small tab at the left edge (the DEV key), and folds itself when one
// of its keys is used, so the game is seen as a player sees it. It is plain DOM
// outside the game's own page, so it is in reach whatever the game is doing,
// Conan's tour included.
import { ApiError, MOCK, api, closingVerdict } from './api';
import { AFTER, ARCS, FILE, lastCaseOf, lastClosed, stageNow, useArc } from './arc';
import { CASES, caseById } from './cases';
import { WIPE } from './fresh';
import type { Wanted } from './record';
import { type View, useStore } from './store';

const KEY = 'five-liars.dev';
const SHUT = 'five-liars.dev.shut';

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
#dev{position:fixed;left:6px;top:6px;z-index:99;max-width:calc(100vw - 12px);font:11px/1.35 ui-monospace,Menlo,monospace;color:#d8ffd0;pointer-events:none}
#dev.is-shut{left:0;top:42%}
#dev.is-shut>:not(#dev-bar),#dev.is-shut #dev-bar>:not(#dev-fold){display:none}
#dev-bar,#dev-rec,#dev-arc{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-bottom:4px}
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
`;

const store = () => useStore.getState();
/** A case's number as the panel's keys show it; a last case has none, and is the grey file. */
const number = (caseId: string) => (caseById(caseId)?.lastOf ? 'grey file' : String(CASES.findIndex((c) => c.id === caseId) + 1).padStart(2, '0'));
/** The case the skips act on: the one on screen, or the first. */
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
  pick.setAttribute('aria-label', 'The case whose comics are recorded');
  pick.title = 'Which case Rec comics records. It follows the case on screen until one is chosen here.';
  for (const c of CASES) {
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
  pick.disabled = MOCK;
  for (const key of [recTour, recCase, recAll]) {
    key.disabled = MOCK;
    if (MOCK) key.title = 'Recording needs the real voice: open the game without ?mock.';
  }
  rec.append(recTour, pick, recCase, recAll, stop);
  bar.append(fold, clear, gathering, ending);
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
  toFile.onclick = async () => {
    const arc = useArc.getState().arc;
    const last = arc && lastCaseOf(arc);
    if (!arc || !last) return void (note.textContent = "This arc's last case is not written yet.");
    if (stageNow(useArc.getState()) < 4) useArc.getState().setForce(4);
    toFile.disabled = true;
    try {
      // He hands it over, as he would at his desk: the file's own title is the Worker's to give.
      const d = useArc.getState().desks[arc];
      if (!d.last) {
        const res = await api.desk({ arc, stage: stageNow(useArc.getState()), seen: d.seen, out: d.out, event: { type: 'file' }, history: [] });
        if (!res.last) return void (note.textContent = 'He did not hand the file over.');
        useArc.getState().patch(arc, (x) => ({ ...x, last: res.last, out: Math.max(x.out, res.out), seen: x.seen.includes(FILE) ? x.seen : [...x.seen, FILE] }));
      }
      const state = store().cases[last.id];
      note.textContent = '';
      setShut(true);
      jump(state?.result ? { name: 'verdict', caseId: last.id } : state?.briefed ? { name: 'board', caseId: last.id } : { name: last.opening ? 'open' : 'brief', caseId: last.id });
    } catch (err) {
      note.textContent = err instanceof ApiError ? err.message : 'The grey file could not be fetched.';
    } finally {
      toFile.disabled = !useArc.getState().arc;
    }
  };
  useArc.subscribe(arcLabel);
  arcLabel();
  void prove();
  box.append(bar, rec, trial, note, readout);

  const shut = () => {
    try {
      return Boolean(sessionStorage.getItem(SHUT));
    } catch {
      return false;
    }
  };
  const label = () => {
    const n = number(target());
    box.classList.toggle('is-shut', shut());
    fold.textContent = shut() ? 'DEV' : 'DEV: hide';
    fold.setAttribute('aria-expanded', String(!shut()));
    gathering.textContent = `Gathering ${n}`;
    gathering.title = `Go straight to the gathering of ${n === 'grey file' ? 'the grey file' : `case ${n}`}. A closed case is opened again; what was gathered is kept.`;
    if (!picked && CASES.some((c) => c.id === target())) pick.value = target();
    const chosen = number(pick.value);
    recCase.textContent = `Rec comics ${chosen}`;
    if (!MOCK) recCase.title = `Record the narrator reading the opening and closing comic of case ${chosen}, a panel a take, and download the takes as a zip. A few minutes.`;
    ending.textContent = `Ending ${n}`;
    ending.title = `Close ${n === 'grey file' ? 'the grey file' : `case ${n}`} as solved and go to its verdict: the stamp, the closing comic and the verdict sheet.`;
  };

  const setShut = (to: boolean) => {
    try {
      if (to) sessionStorage.setItem(SHUT, '1');
      else sessionStorage.removeItem(SHUT);
    } catch {
      /* it stays as it is */
    }
    label();
  };
  fold.onclick = () => setShut(!shut());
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

  gathering.onclick = () => {
    const caseId = target();
    store().patchCase(caseId, (c) => ({ ...c, briefed: true, result: undefined, summation: undefined, closingSeen: undefined }));
    note.textContent = '';
    setShut(true);
    jump({ name: 'gathering', caseId });
  };

  ending.onclick = async () => {
    const caseId = target();
    const suspects = caseById(caseId)!.suspects.map((s) => s.id);
    ending.disabled = true;
    note.textContent = 'Asking the server for the verdict…';
    try {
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

  const mount = () => {
    document.head.appendChild(style);
    document.body.appendChild(box);
    label();
  };
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
  // The skips say which case they act on, and that changes with the screen.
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
