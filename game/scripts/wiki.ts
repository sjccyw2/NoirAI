// Builds the case wiki: ../wiki/index.html and one page per case.
//
// The wiki is separate from the game and is nothing but spoilers. It has no
// data of its own: every word on it is read here from the game's case files,
// so a change to a case shows in the wiki the next time this runs.
//
//   worker/src/cases/case_00N.ts   the case, its character study (the `study` fields)
//                                  and the author's ground-truth notes at its foot
//   worker/src/casting.ts          voices, languages, the partner's outfits
//   play/                          the pictures (the pages point at them; nothing is copied)
//   wiki/wiki.css, wiki/wiki.js    hand-written look and behaviour, no case data
//   wiki/*.html                    generated here; do not edit
//
// The study is prose about the facts, so it can fall behind them. Two things
// catch that. A clock time the study mentions that is nowhere in the case is
// reported. And worker/src/cases/studies.lock.json keeps a fingerprint of each
// part of each case as it stood when its study was last read against it; when a
// part has changed since, the page says so on the study that leans on it.
//
//   npm run wiki                       write the pages
//   npm run wiki -- --stamp            the studies have been re-read: record every case as it now stands
//   npm run wiki -- --stamp case_003   the same, for one case
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { artPath } from '../../worker/src/art';
import { CASES } from '../../worker/src/cases';
import { CASTING, PARTNER_OUTFITS } from '../../worker/src/casting';
import type { ComicPanel, Scenario, Suspect } from '../../worker/src/types';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../..');
const out = join(repo, 'wiki');
const lockFile = join(repo, 'worker/src/cases/studies.lock.json');

// ---- Small helpers ----

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const paras = (s: string) =>
  s
    .trim()
    .split(/\n\s*\n/)
    .map((p) => `<p>${esc(p.trim())}</p>`)
    .join('\n');
const num = (c: Scenario) => Number(c.id.replace(/\D/g, ''));
const page = (c: Scenario) => `${c.id}.html`;
/** A picture in the game's built art. The wiki sits beside play/ on the same site. */
function img(path: string): string {
  if (!existsSync(join(repo, 'play', path))) throw new Error(`No built picture at play/${path}. Run "npm run build:pages" in game/ first.`);
  return `../play/${path}`;
}
const portrait = (c: Scenario, s: Suspect) => img(`cases/${c.id}/${s.id}.webp`);

/** BCP-47 tag for the language a case is written in. */
function langOf(c: Scenario): string {
  const l = CASTING[c.id]?.language ?? 'en';
  return l === 'yue' ? 'zh-HK' : l === 'zh' ? 'zh-CN' : 'en';
}
const LANGUAGE: Record<string, string> = { en: 'English', 'zh-HK': 'Cantonese', 'zh-CN': 'Mandarin' };
/** ` lang="…"` for text quoted from a case file that is not in English. */
const la = (c: Scenario) => (langOf(c) === 'en' ? '' : ` lang="${langOf(c)}"`);

/** The author's notes at the foot of a case file: the last block comment in it. Empty if the case has none. */
function groundTruth(c: Scenario): string {
  const src = readFileSync(join(repo, 'worker/src/cases', `${c.id}.ts`), 'utf8');
  const at = src.lastIndexOf('/*');
  const end = src.lastIndexOf('*/');
  if (at < 0 || end < at || !/GROUND TRUTH|WHAT REALLY HAPPENED/.test(src.slice(at, end))) return '';
  return src.slice(at + 2, end).replace(/^\s*\n/, '').trimEnd();
}

/** A case written in Chinese has its English title in the heading of the ground-truth notes. */
function englishTitle(c: Scenario): string | null {
  if (langOf(c) === 'en') return null;
  const m = groundTruth(c).match(/CASE \d+:\s*(.+)/);
  return m ? m[1].trim() : null;
}

/** A romanised name for a character whose name is not in Latin script, read off the portrait's file name (LinWei.png). */
function gloss(s: Suspect): string | null {
  if (/[a-z]/i.test(s.name)) return null;
  const file = decodeURIComponent(s.portraitUrl.split('/').pop() ?? '').replace(/\.[a-z0-9]+$/i, '');
  return file ? file.replace(/([a-z])([A-Z])/g, '$1 $2') : null;
}
const named = (s: Suspect) => (gloss(s) ? `${esc(s.name)} <span class="gloss">${esc(gloss(s)!)}</span>` : esc(s.name));

/** A suspect's name as a link to their entry, with their face. */
function chip(c: Scenario, id: string, href = `#${id}`): string {
  // The victim is not a suspect: no portrait and nothing to link to.
  if (id === 'victim') return `<span class="chip is-victim"><span${la(c)}>${esc(c.crimeScene.victimName)}</span></span>`;
  const s = c.suspects.find((x) => x.id === id);
  if (!s) throw new Error(`${c.id}: no suspect ${id}`);
  return `<a class="chip${s.isKiller ? ' is-killer' : ''}" href="${href}"><img src="${portrait(c, s)}" alt="" loading="lazy" width="28" height="28"><span${la(c)}>${esc(s.name)}</span>${gloss(s) ? `<span class="gloss">${esc(gloss(s)!)}</span>` : ''}</a>`;
}

/** The ground-truth notes, with their capitalised headings set as headings and the rest left as typed. */
function notesHtml(text: string): string {
  const blocks: string[] = [];
  let run: string[] = [];
  const flush = () => {
    while (run.length && !run[run.length - 1].trim()) run.pop();
    while (run.length && !run[0].trim()) run.shift();
    if (run.length) blocks.push(`<pre>${esc(run.join('\n'))}</pre>`);
    run = [];
  };
  for (const line of text.split('\n')) {
    if (/^[A-Z][A-Z0-9 '’()&/,-]{3,}:?\s*$/.test(line.trim()) || /^GROUND TRUTH\b/.test(line.trim())) {
      flush();
      blocks.push(`<h4>${esc(line.trim().replace(/:$/, ''))}</h4>`);
    } else run.push(line);
  }
  flush();
  return blocks.join('\n');
}

// ---- Is the study still true to the case? ----

/** JSON with its keys in a fixed order, so that reordering a case file's fields is not a change. */
function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object')
    return `{${Object.keys(v)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`)
      .join(',')}}`;
  return JSON.stringify(v) ?? 'null';
}
/** Every piece of text in a value, as plain text. */
function words(v: unknown): string {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map(words).join('\n');
  if (v && typeof v === 'object') return Object.values(v).map(words).join('\n');
  return '';
}
const print = (v: unknown) => createHash('sha256').update(stable(v)).digest('hex').slice(0, 12);

/** The facts of a case, in the parts a study leans on, without the study itself. */
function parts(c: Scenario): { key: string; label: string; value: unknown }[] {
  const facts = ({ study: _s, portraitUrl: _p, secretFound: _f, ...rest }: Suspect) => rest;
  return [
    { key: 'facts', label: 'the victim, the briefing or the exhibits', value: [c.crimeScene, c.killerId, c.introText, c.commonKnowledge] },
    { key: 'timeline', label: 'the timeline', value: c.globalTimeline },
    { key: 'ending', label: "the closing comic or the author's notes", value: [c.finale?.panels ?? null, groundTruth(c)] },
    ...c.suspects.map((s) => ({ key: s.id, label: `${s.name}'s entry`, value: facts(s) })),
  ];
}
const fingerprint = (c: Scenario) => Object.fromEntries(parts(c).map((p) => [p.key, print(p.value)]));

type Lock = Record<string, Record<string, string>>;
const lock: Lock = existsSync(lockFile) ? JSON.parse(readFileSync(lockFile, 'utf8')) : {};

/** What the build found out about a case's study. */
interface Review {
  /** Parts of the case that have changed since the study was last read against it (keys from `parts`). */
  changed: { key: string; label: string }[];
  /** The study has never been recorded as read against the case. */
  unread: boolean;
  /** Things in the study that no longer match the case. */
  problems: string[];
}

function review(c: Scenario): Review {
  const problems: string[] = [];
  const st = c.study;
  const ids = new Set(c.suspects.map((s) => s.id));
  const written = !!st || c.suspects.some((s) => s.study);
  if (!written) return { changed: [], unread: false, problems };

  if (st) {
    for (const h of st.victim.holds) if (!ids.has(h.over)) problems.push(`The victim's study names "${h.over}", who is not a suspect in this case.`);
    if (st.evidence.length !== c.crimeScene.clues.length)
      problems.push(`The study explains ${st.evidence.length} exhibits and the case has ${c.crimeScene.clues.length}, so explanations may sit against the wrong exhibit.`);
    for (const [i, e] of st.evidence.entries()) for (const id of e.points) if (!ids.has(id)) problems.push(`The study of exhibit ${i + 1} points at "${id}", who is not a suspect in this case.`);
  } else problems.push('The suspects have studies but the case as a whole has none.');
  for (const s of c.suspects) if (!s.study) problems.push(`${s.name} has no study.`);

  // Every clock time the study mentions should be somewhere in the case itself.
  const clock = (text: string) => new Set([...text.matchAll(/\b\d{1,2}:\d{2}\b/g)].map((m) => m[0].replace(/^0/, '')));
  const canon = clock(words(parts(c).map((p) => p.value)));
  const said = clock(words([st ?? null, c.suspects.map((s) => s.study ?? null)]));
  for (const t of said) if (!canon.has(t)) problems.push(`The study mentions ${t}, a time that is nowhere in the case file.`);

  const was = lock[c.id];
  const now = fingerprint(c);
  const all = parts(c);
  if (!was) return { changed: [], unread: true, problems };
  const changed = all.filter((p) => was[p.key] !== now[p.key]).map(({ key, label }) => ({ key, label }));
  for (const key of Object.keys(was)) if (!(key in now)) changed.push({ key, label: `a suspect who has been removed (${key})` });
  return { changed, unread: false, problems };
}

// ---- Page furniture ----

const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Special+Elite&display=swap" rel="stylesheet">';

function shell(opts: { title: string; body: string; cls: string; current?: Scenario; sections?: [string, string][] }): string {
  const cases = CASES.map((c) => {
    const here = c === opts.current;
    const subs =
      here && opts.sections
        ? `<ol class="rail-sections">${opts.sections.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ol>`
        : '';
    return `<li${here ? ' class="here"' : ''}><a href="${page(c)}"${here ? ' aria-current="page"' : ''}><span class="n">${num(c)}</span><span><span${la(c)}>${esc(c.title)}</span>${englishTitle(c) ? ` <span class="gloss">${esc(englishTitle(c)!)}</span>` : ''}</span></a>${subs}</li>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#232b29">
<title>${esc(opts.title)}</title>
${FONTS}
<link rel="stylesheet" href="wiki.css">
<script src="wiki.js" defer></script>
</head>
<body class="${opts.cls}">
<a class="skip" href="#main">Skip to the file</a>
<div class="shell">
<nav class="rail" aria-label="Case wiki">
<a class="brand" href="index.html"><b>Five Liars</b><span>Case wiki</span></a>
<p class="rail-warn">Every page here gives the answer away.</p>
<details class="rail-menu" open>
<summary>All cases</summary>
<ol class="rail-cases">
${cases}
</ol>
</details>
</nav>
<main id="main">
${opts.body}
<footer class="foot">
<p>Every word here is read from the game's case files in <code>worker/src/cases</code> by <code>npm run wiki</code>. The game does not link here.</p>
</footer>
</main>
</div>
</body>
</html>
`;
}

/** A comic, laid out as a strip: each panel with the words lettered on it and what the narrator says. */
function comic(c: Scenario, list: ComicPanel[]): string {
  return `<ol class="comic">${list
    .map((p) => {
      const art =
        p.image === 'lineup'
          ? `<div class="lineup">${c.suspects.map((s) => `<img src="${portrait(c, s)}" alt="${esc(s.name)}" loading="lazy">`).join('')}</div>`
          : `<img src="${img(artPath(c.id, p.image))}" alt="" loading="lazy">`;
      return `<li><figure>${art}<figcaption><strong${la(c)}>${esc(p.caption)}</strong><span${la(c)}>${esc(p.say)}</span></figcaption></figure></li>`;
    })
    .join('\n')}</ol>`;
}

/** A block of the character study: label and text pairs on the yellow pad. */
const pad = (rows: [string, string][]) => `<dl class="pad">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('\n')}</dl>`;
/** A block from the case file: label and value pairs on the typed sheet. */
const sheet = (rows: ([string, string] | null)[]) =>
  `<dl class="sheet">${rows
    .filter((r): r is [string, string] => !!r)
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`)
    .join('\n')}</dl>`;

// ---- A case ----

/** Said where a study would go and none has been written. */
const NO_STUDY = '<p class="nostudy">No study has been written for this yet. It goes in the <code>study</code> field of the case file.</p>';

function casePage(c: Scenario, rv: Review): string {
  const st = c.study;
  const loose = st?.continuity ?? [];
  /** The suspect ids a list names, less any who are not in the case. */
  const known = (list: string[]) => list.filter((id) => c.suspects.some((s) => s.id === id));
  /** True when the facts a suspect's study leans on have changed since it was read against them. */
  const behind = (id: string) => rv.unread || rv.changed.some((x) => x.key === id || x.key === 'timeline');
  const flag = (on: boolean) => (on ? '<p class="behind">The case file has changed since this was last read against it.</p>' : '');
  const whole = rv.unread || rv.changed.length > 0;
  const killer = c.suspects.find((s) => s.id === c.killerId)!;
  const cast = CASTING[c.id];
  const L = la(c);
  const english = englishTitle(c);
  const cs = c.crimeScene;
  const hotspot = (i: number) => c.scene?.hotspots.find((h) => h.clue === i);
  const notes = groundTruth(c);

  const sections: [string, string][] = [
    ['truth', 'What really happened'],
    ['briefing', 'The briefing'],
    ...(c.opening ? ([['coldopen', 'The cold open']] as [string, string][]) : []),
    ['victim', 'The victim'],
    ['scene', 'The scene and the exhibits'],
    ['timeline', 'The sacred timeline'],
    ['suspects', 'The five suspects'],
    ['relations', 'Who is what to whom'],
    ['solution', 'The solution'],
    ...(notes ? ([['notes', "The author's notes"]] as [string, string][]) : []),
    ...(loose.length ? ([['continuity', 'Loose ends']] as [string, string][]) : []),
  ];

  // The infobox.
  const infobox = `<aside class="infobox">
<img src="${img(`cases/${c.id}/scene.webp`)}" alt="The scene as the player first sees it">
<dl>
<div><dt>Setting</dt><dd>${esc(c.era)}</dd></div>
<div><dt>Difficulty</dt><dd>${esc(c.difficulty)}</dd></div>
<div><dt>Played in</dt><dd>${LANGUAGE[langOf(c)]}</dd></div>
<div><dt>Victim</dt><dd${L}>${esc(cs.victimName)}</dd></div>
<div><dt>Cause of death</dt><dd${L}>${esc(cs.causeOfDeath)}</dd></div>
<div><dt>Where</dt><dd${L}>${esc(cs.location)}</dd></div>
<div><dt>Time of death</dt><dd${L}>${esc(cs.timeOfDeath)}</dd></div>
<div><dt>Killer</dt><dd>${chip(c, killer.id)}</dd></div>
<div><dt>Conan wears</dt><dd>${esc(PARTNER_OUTFITS[c.id] ?? '')}</dd></div>
</dl>
</aside>`;

  // The victim.
  const victim = `<section id="victim">
<h2>The victim</h2>
<h3 class="who"${L}>${esc(cs.victimName)}</h3>
${sheet([
  ['Cause of death', `<span${L}>${esc(cs.causeOfDeath)}</span>`],
  ['Found', `<span${L}>${esc(cs.location)}</span>`],
  ['Time of death', `<span${L}>${esc(cs.timeOfDeath)}</span>`],
  ['Background', `<span${L}>${esc(cs.backgroundStory)}</span>`],
])}
${
  st
    ? `${flag(whole)}${pad([
        ['Who they were', esc(st.victim.who)],
        ['How they saw it', esc(st.victim.perspective)],
        ['What they felt', esc(st.victim.emotions)],
        ['What they wanted', esc(st.victim.motivations)],
        ['What they feared', esc(st.victim.fears)],
        ['Their last hours', esc(st.victim.lastHours)],
      ])}
<h3>What stood between the victim and each suspect</h3>
<table class="holds pad-table">
<tbody>
${c.suspects
  .map((s) => `<tr><th scope="row">${chip(c, s.id)}</th><td>${esc(st.victim.holds.find((h) => h.over === s.id)?.what ?? 'Nothing written yet.')}</td></tr>`)
  .join('\n')}
</tbody>
</table>`
    : NO_STUDY
}
</section>`;

  // The scene: the panorama as a flat map with a pin for each exhibit, then the exhibits.
  const map = c.scene
    ? `<figure class="pano">
<div class="pano-frame">
<img src="${img(artPath(c.id, c.scene.panorama))}" alt="The scene the player walks, unrolled flat" loading="lazy">
${c.scene.hotspots
  .map((h) => {
    const x = (h.yaw / c.scene!.hspan + 0.5) * 100;
    const y = (0.5 - h.pitch / c.scene!.vspan) * 100;
    return `<a class="pin" href="#exhibit-${h.clue + 1}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%" title="${esc(h.label)}"><span>${h.clue + 1}</span></a>`;
  })
  .join('\n')}
</div>
<figcaption>The scene walk, unrolled. Each number is an exhibit below. On arrival Conan says: <q${L}>${esc(c.scene.greeting)}</q></figcaption>
</figure>`
    : '';
  const exhibits = cs.clues
    .map((clue, i) => {
      const h = hotspot(i);
      const e = st?.evidence[i];
      return `<li class="exhibit" id="exhibit-${i + 1}">
<div class="exhibit-n">${i + 1}</div>
${h ? `<img class="exhibit-photo" src="${img(artPath(c.id, h.photo))}" alt="" loading="lazy">` : '<div class="exhibit-photo none">No close-up: not a marker at the scene</div>'}
<div class="exhibit-body">
<h4${L}>${esc(h?.label ?? `Exhibit ${i + 1}`)}</h4>
<p class="typed"${L}>${esc(clue)}</p>
${h ? `<p class="conan"><b>Conan, at the scene:</b> <span${L}>${esc(h.line)}</span></p>` : ''}
${e ? `<div class="means"><b>What it really is.</b> ${esc(e.meaning)}${known(e.points).length ? ` <span class="points">${known(e.points).map((id) => chip(c, id)).join(' ')}</span>` : ''}</div>` : ''}
</div>
</li>`;
    })
    .join('\n');
  const extras = c.scene?.extras.length
    ? `<h3>Also in the room</h3>
<p class="aside">The scene is a closed inventory. Besides the exhibits, this is everything Conan may speak about, and all he may say of it.</p>
${sheet(c.scene.extras.map((x) => [x.name, `<span${L}>${esc(x.detail)}</span>`] as [string, string]))}`
    : '';

  // The sacred timeline: one row per event, one column per suspect, marked where they saw it.
  const seen = (w: string[], id: string) => w.includes('all') || w.includes(id);
  const timeline = `<section id="timeline">
<h2>The sacred timeline</h2>
<p class="aside">What actually happened, as the case file has it. A mark means that suspect saw it or was part of it; a row with no marks is something none of them witnessed. Choose a face to follow one person through the night.</p>
<div class="follow" role="group" aria-label="Follow one suspect">
<button type="button" class="follow-all" data-follow="" aria-pressed="true">Everyone</button>
${c.suspects.map((s) => `<button type="button" data-follow="${s.id}" aria-pressed="false"${s.isKiller ? ' class="is-killer"' : ''}><img src="${portrait(c, s)}" alt="" width="28" height="28"><span${L}>${esc(s.name)}</span></button>`).join('\n')}
</div>
<div class="scroll">
<table class="sacred">
<thead><tr><th scope="col">When</th><th scope="col">What actually happened</th>${c.suspects
    .map((s) => `<th scope="col" class="who-col${s.isKiller ? ' is-killer' : ''}" data-s="${s.id}"><img src="${portrait(c, s)}" alt="${esc(s.name)}" title="${esc(s.name)}" width="32" height="32"></th>`)
    .join('')}</tr></thead>
<tbody>
${c.globalTimeline
  .map((e) => {
    const who = c.suspects.filter((s) => seen(e.witnesses, s.id)).map((s) => s.id);
    return `<tr data-w="${who.join(' ')}"${who.length ? '' : ' class="unseen"'}><th scope="row"${L}>${esc(e.time)}</th><td${L}>${esc(e.description)}${who.length ? '' : ' <em class="unseen-tag">None of the five saw this</em>'}</td>${c.suspects
      .map((s) => `<td class="mark${seen(e.witnesses, s.id) ? ' on' : ''}" data-s="${s.id}">${seen(e.witnesses, s.id) ? `<span class="dot" title="${esc(s.name)} saw this">●</span><img class="face" src="${portrait(c, s)}" alt="${esc(s.name)}" width="28" height="28" loading="lazy">` : ''}</td>`)
      .join('')}</tr>`;
  })
  .join('\n')}
</tbody>
</table>
</div>
<h3>What each of them said, and what each of them did</h3>
<div class="scroll">
<table class="accounts">
<thead><tr><th scope="col">Suspect</th><th scope="col">The account they give</th><th scope="col">What they really did</th></tr></thead>
<tbody>
${c.suspects
  .map(
    (s) => `<tr><th scope="row">${chip(c, s.id)}</th><td class="typed"${L}>${esc(s.timeline)}</td><td class="pad-cell">${
      s.study ? `${flag(behind(s.id))}<ol class="moves">${s.study.truth.map((t) => `<li><b>${esc(t.time)}</b> ${esc(t.what)}</li>`).join('')}</ol>` : NO_STUDY
    }</td></tr>`,
  )
  .join('\n')}
</tbody>
</table>
</div>
</section>`;

  // The suspects.
  const suspects = c.suspects
    .map((s) => {
      const p = s.study;
      const voice = cast?.cast[s.id];
      const rel = s.relationships.length
        ? `<ul class="rel">${s.relationships.map((r) => `<li>${c.suspects.some((x) => x.id === r.targetId) ? chip(c, r.targetId) : `<b${L}>${esc(r.targetId)}</b>`} <b${L}>${esc(r.type)}</b> <span${L}>${esc(r.description)}</span></li>`).join('')}</ul>`
        : 'No strong feelings on file.';
      return `<article class="suspect${s.isKiller ? ' is-killer' : ''}" id="${s.id}">
<header>
<img class="print" src="${portrait(c, s)}" alt="${esc(s.name)}" loading="lazy">
<div>
<h3${L}>${named(s)}</h3>
<p class="role"${L}>${esc(s.role)}</p>
<p class="stamp ${s.isKiller ? 'guilty' : 'cleared'}">${s.isKiller ? 'The killer' : 'Innocent'}</p>
</div>
</header>
<div class="cols">
<div>
<h4>On file</h4>
${sheet([
  ['How they come across', `<span${L}>${esc(s.description)}</span>`],
  ['Temperament', `<span${L}>${esc(s.personality)}</span>`],
  voice ? ['Voice', esc(voice.design + (voice.accent ? ` ${voice.accent}` : ''))] : null,
  ['The account they give', `<span class="typed"${L}>${esc(s.timeline)}</span>`],
  ['Reason to want the victim dead', `<span${L}>${esc(s.motive)}</span>`],
  ['The secret', `<span${L}>${esc(s.secret)}</span>`],
  s.secretKeywords?.length ? ['Sore subjects', `<span class="tags"${L}>${s.secretKeywords.map((k) => `<span>${esc(k)}</span>`).join('')}</span>`] : null,
  ['What they admit, once it is earned', `<q class="typed"${L}>${esc(s.truthPayload)}</q>`],
  ['Read out after the verdict', `<span${L}>${esc(s.postGameReveal)}</span>`],
  ['How they feel about the others', rel],
])}
</div>
<div>
<h4>Character study</h4>
${
  p
    ? `${flag(behind(s.id))}${pad([
        ['How they see it', esc(p.perspective)],
        ['What they feel', esc(p.emotions)],
        ['What they want', esc(p.motivations)],
        ['What they fear', esc(p.fears)],
        ['Why they lie', esc(p.whyTheyLie)],
        ['What they really did', `<ol class="moves">${p.truth.map((t) => `<li><b>${esc(t.time)}</b> ${esc(t.what)}</li>`).join('')}</ol>`],
        [s.isKiller ? 'What catches them' : 'What the detective gets from them', esc(p.gives)],
        ['The tell', esc(p.tell)],
      ])}`
    : NO_STUDY
}
</div>
</div>
</article>`;
    })
    .join('\n');

  // Who is what to whom.
  const relations = `<section id="relations">
<h2>Who is what to whom</h2>
<p class="aside">Read across: how the person on the left feels about the person at the top. A blank is nothing on file.</p>
<div class="scroll">
<table class="matrix">
<thead><tr><td></td>${c.suspects.map((s) => `<th scope="col">${chip(c, s.id)}</th>`).join('')}</tr></thead>
<tbody>
${c.suspects
  .map(
    (from) =>
      `<tr><th scope="row">${chip(c, from.id)}</th>${c.suspects
        .map((to) => {
          if (to === from) return '<td class="self"></td>';
          const r = from.relationships.find((x) => x.targetId === to.id);
          return r ? `<td${L}><b>${esc(r.type)}</b>${esc(r.description)}</td>` : '<td class="blank"></td>';
        })
        .join('')}</tr>`,
  )
  .join('\n')}
</tbody>
</table>
</div>
</section>`;

  // Said at the head of the page when the study has fallen behind the case, or no longer fits it.
  const notice =
    whole || rv.problems.length
      ? `<div class="notice" role="note">
${rv.unread ? '<p><b>The yellow pages of this case have not been read against the case file yet.</b> The white sheets are the file as it stands.</p>' : ''}
${rv.changed.length ? `<p><b>The case file has changed since the yellow pages were last read against it.</b> The white sheets are the file as it stands; the yellow pages may lean on what it used to say. What changed: ${esc(rv.changed.map((x) => x.label).join('; '))}.</p>` : ''}
${rv.problems.length ? `<ul>${rv.problems.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<p class="how">Once the study has been re-read and put right: <code>npm run wiki -- --stamp ${c.id}</code></p>
</div>`
      : '';

  const body = `<article class="file">
<header class="case-head">
<p class="case-no">Case ${num(c)}</p>
<h1${L}>${esc(c.title)}</h1>
${english ? `<p class="english">${esc(english)}</p>` : ''}
<p class="tags">${c.tags.map((t) => `<span${L}>${esc(t)}</span>`).join('')}</p>
</header>
<div class="spread">
<div class="spread-main">
<p class="legend"><span class="key-sheet">White sheets</span> are the case file the game runs on, word for word. <span class="key-pad">Yellow pages</span> are a character study written for this wiki from that file: a reading of it, which the game does not use.</p>
${notice}
<section id="truth">
<h2>What really happened</h2>
${st ? `<div class="pad lead">${esc(st.premise)}</div>` : NO_STUDY}
</section>
<section id="briefing">
<h2>The briefing</h2>
<p class="aside">What the player is told. On the cover the case is sold as: <q${L}>${esc(c.summary)}</q></p>
<div class="sheet prose"${L}>
${paras(c.introText)}
</div>
${sheet([['What everybody knows', `<span${L}>${esc(c.commonKnowledge)}</span>`]])}
</section>
</div>
${infobox}
</div>
${
  c.opening
    ? `<section id="coldopen">
<h2>The cold open</h2>
<p class="aside">The comic that opens the case: the words lettered on each panel, then what the narrator says over it.</p>
${comic(c, c.opening)}
</section>`
    : ''
}
${victim}
<section id="scene">
<h2>The scene and the exhibits</h2>
${map}
<ol class="exhibits">
${exhibits}
</ol>
${extras}
</section>
${timeline}
<section id="suspects">
<h2>The five suspects</h2>
<p class="jump">${c.suspects.map((s) => chip(c, s.id)).join(' ')}</p>
${suspects}
</section>
${relations}
<section id="solution">
<h2>The solution</h2>
<p class="verdict">${chip(c, killer.id)} <span${L}>${esc(killer.role)}</span></p>
${
  st
    ? `${flag(whole)}${pad([
        ['How', esc(st.solution.how)],
        ['Why', esc(st.solution.why)],
        ['The chain of proof', `<ol class="proof">${st.solution.proof.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`],
      ])}`
    : ''
}
${sheet([['Read out after the verdict', `<span${L}>${esc(killer.postGameReveal)}</span>`]])}
${c.finale ? `<h3>The closing comic</h3>\n<p class="aside">Shown once the verdict is in: what really happened, in pictures.</p>\n${comic(c, c.finale.panels)}` : ''}
</section>
${
  notes
    ? `<section id="notes">
<h2>The author's notes</h2>
<p class="aside">The ground-truth notes kept at the foot of the case file, exactly as written.</p>
<div class="sheet notes">
${notesHtml(notes)}
</div>
</section>`
    : ''
}
${
  loose.length
    ? `<section id="continuity">
<h2>Loose ends</h2>
<p class="aside">Places where the case file disagrees with itself, found while writing the study.</p>
<ul class="pad loose">${loose.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</section>`
    : ''
}
<nav class="turn" aria-label="Other cases">
${num(c) > 1 ? `<a class="prev" href="${page(CASES[CASES.indexOf(c) - 1])}">Case ${num(c) - 1}<span${la(CASES[CASES.indexOf(c) - 1])}>${esc(CASES[CASES.indexOf(c) - 1].title)}</span></a>` : '<span></span>'}
${CASES.indexOf(c) < CASES.length - 1 ? `<a class="next" href="${page(CASES[CASES.indexOf(c) + 1])}">Case ${num(c) + 1}<span${la(CASES[CASES.indexOf(c) + 1])}>${esc(CASES[CASES.indexOf(c) + 1].title)}</span></a>` : '<span></span>'}
</nav>
</article>`;

  return shell({ title: `Case ${num(c)}: ${c.title} | Five Liars case wiki`, body, cls: 'case', current: c, sections });
}

// ---- The index ----

function indexPage(reviews: Map<string, Review>): string {
  const folders = CASES.map((c, i) => {
    const killer = c.suspects.find((s) => s.id === c.killerId)!;
    const english = englishTitle(c);
    return `<li class="folder" style="--tab:${i % 5}">
<a href="${page(c)}">
<span class="tab">Case ${num(c)}</span>
<span class="folder-body">
<img src="${img(`cases/${c.id}/scene.webp`)}" alt="" loading="lazy">
<span class="folder-text">
<span class="folder-title"${la(c)}>${esc(c.title)}</span>
${english ? `<span class="english">${esc(english)}</span>` : ''}
<span class="folder-era">${esc(c.era)}, ${esc(c.difficulty.toLowerCase())}</span>
<span class="folder-dead"><span${la(c)}>${esc(c.crimeScene.victimName)}</span>: <span${la(c)}>${esc(c.crimeScene.causeOfDeath)}</span></span>
<span class="folder-killer"><span class="q">Who did it</span><span class="a"><span${la(c)}>${esc(killer.name)}</span>, <span${la(c)}>${esc(killer.role)}</span></span></span>
</span>
<span class="folder-faces">${c.suspects.map((s) => `<img src="${portrait(c, s)}" alt="${esc(s.name)}" title="${esc(s.name)}" loading="lazy">`).join('')}</span>
</span>
</a>
</li>`;
  }).join('\n');

  const people = CASES.flatMap((c) => [
    `<tr data-find="${esc(`${c.crimeScene.victimName} ${c.title} ${englishTitle(c) ?? ''} ${c.era} victim`.toLowerCase())}"><th scope="row"><a href="${page(c)}#victim"${la(c)}>${esc(c.crimeScene.victimName)}</a></th><td>The victim</td><td><a href="${page(c)}">${num(c)}. <span${la(c)}>${esc(c.title)}</span></a></td><td class="fate">Dead</td></tr>`,
    ...c.suspects.map(
      (s) =>
        `<tr data-find="${esc(`${s.name} ${gloss(s) ?? ''} ${s.role} ${c.title} ${englishTitle(c) ?? ''} ${c.era} ${s.isKiller ? '' : 'innocent'}`.toLowerCase())}"><th scope="row">${chip(c, s.id, `${page(c)}#${s.id}`)}</th><td${la(c)}>${esc(s.role)}</td><td><a href="${page(c)}">${num(c)}. <span${la(c)}>${esc(c.title)}</span></a></td><td class="fate"><span class="a">${s.isKiller ? 'The killer' : 'Innocent'}</span></td></tr>`,
    ),
  ]).join('\n');

  const loose = CASES.reduce((n, c) => n + (c.study?.continuity.length ?? 0), 0);
  const behind = CASES.filter((c) => {
    const r = reviews.get(c.id)!;
    return r.unread || r.changed.length || r.problems.length;
  });
  const body = `<article class="file">
<header class="index-head">
<h1>The closed files</h1>
<p class="standfirst">Everything the game knows about its ${CASES.length} cases and keeps from the player: who did it, what each of the five was hiding and why, what the victim was to them, and what actually happened, minute by minute.</p>
<p class="spoil"><button type="button" id="spoil" aria-pressed="false">Show who did it</button> <span>Names are covered on this page until you ask. The case pages cover nothing.</span></p>
</header>
<ol class="drawer">
${folders}
</ol>
<section id="people">
<h2>Everyone in the files</h2>
<p class="aside">${CASES.length} victims and ${CASES.reduce((n, c) => n + c.suspects.length, 0)} suspects.</p>
<p class="find"><label for="find">Find a name, a role, a case or a setting</label><input id="find" type="search" autocomplete="off" placeholder="physician, Mary, Paris"></p>
<div class="scroll">
<table class="people">
<thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Case</th><th scope="col">Verdict</th></tr></thead>
<tbody>
${people}
</tbody>
</table>
</div>
<p class="none" id="find-none" hidden>Nobody by that name is in the files.</p>
</section>
<section id="reading">
<h2>How to read a file</h2>
<p><span class="key-sheet">White sheets</span> are the case file the game runs on, quoted word for word: the briefing, the exhibits, each suspect's account, motive, secret and admission, the timeline of what actually happened, and the author's own ground-truth notes. Cases 11 and 12 are played in Cantonese and Mandarin, and their files are quoted in the original.</p>
<p><span class="key-pad">Yellow pages</span> are a character study written for this wiki: how the victim and each suspect saw that night, what they felt, wanted and feared, why each one lies, and what each exhibit really is. It is a reading of the case file and adds no facts to it. The game does not use it.</p>
<p>Nothing here is kept in the wiki itself. Both papers are read from the game's case files each time the wiki is built, so a change to a case is a change here. Because a study is prose about the facts, a page says so when the facts under it have changed since the study was last read against them.</p>
<p>Writing the studies turned up ${loose} places where a case file disagrees with itself. Each case lists its own under “Loose ends”.</p>
${
  behind.length
    ? `<div class="notice" role="note"><p><b>The yellow pages of ${behind.length === 1 ? 'one case' : `${behind.length} cases`} need reading again</b>, because the case file has changed under them: ${behind.map((c) => `<a href="${page(c)}">Case ${num(c)}</a>`).join(', ')}.</p></div>`
    : ''
}
</section>
</article>`;
  return shell({ title: 'Five Liars case wiki', body, cls: 'index' });
}

// ---- Stamp, then write ----

const at = process.argv.indexOf('--stamp');
if (at >= 0) {
  const named = process.argv.slice(at + 1).filter((a) => !a.startsWith('-'));
  // The last cases (LAST_CASES) are not in the wiki, for now: only the numbered cases are read here.
  for (const id of named) if (!CASES.some((c) => c.id === id)) throw new Error(`No case "${id}" in the wiki. Cases are named like case_003; the last cases are left out.`);
  const which = CASES.filter((c) => !named.length || named.includes(c.id));
  for (const c of which) lock[c.id] = fingerprint(c);
  for (const id of Object.keys(lock)) if (!CASES.some((c) => c.id === id)) delete lock[id];
  writeFileSync(lockFile, `${JSON.stringify(lock, null, 1)}\n`);
  console.log(`Recorded ${which.length === CASES.length ? 'every case' : which.map((c) => c.id).join(', ')} as it now stands.`);
}

const reviews = new Map(CASES.map((c) => [c.id, review(c)]));
const files = new Map<string, string>([['index.html', indexPage(reviews)], ...CASES.map((c) => [page(c), casePage(c, reviews.get(c.id)!)] as [string, string])]);

// A page for a case that no longer exists is removed.
for (const name of readdirSync(out)) if (name.endsWith('.html') && !files.has(name)) rmSync(join(out, name));
for (const [name, html] of files) writeFileSync(join(out, name), html);
console.log(`Wrote ${files.size} wiki pages to wiki/.`);

for (const c of CASES) {
  const r = reviews.get(c.id)!;
  if (r.unread) console.warn(`${c.id}: the study has not been read against the case file yet.`);
  if (r.changed.length) console.warn(`${c.id}: changed since the study was last read against it: ${r.changed.map((x) => x.label).join('; ')}.`);
  for (const x of r.problems) console.warn(`${c.id}: ${x}`);
}
