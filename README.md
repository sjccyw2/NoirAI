# Five Liars

*Question the suspects. Find the truth.*

A voice-first detective game. You sit across from five suspects and question them out loud; they answer in their own voices and lie until you give them a reason not to. Eighteen cases, each a hand-authored logic puzzle with one killer.

The game was first called Noir AI. Three things still carry that name, because renaming them changes an address and has to be done by the owner in GitHub or Cloudflare, not in the code: the repository (`NoirAI`, and so the game's address), the Cloudflare Worker (`noirai`, and so the server's address), and the folder holding the original Gemini version. Progress saved under the old name is carried over the first time the renamed game is opened (`game/src/legacy.ts`).

## How it works

Two parts, deployed separately:

| Part | Where it runs | What it holds |
|------|---------------|---------------|
| `game/` | Static files, served by the same Cloudflare Worker (built into `play/`) | The interface, portraits, and the public half of each case: victim, scene, evidence, suspects' names and faces. |
| `worker/` | Cloudflare Worker | The OpenAI key and the solution to each case: alibis, secrets, the killer. Stateless; no database. |

Each suspect is played by two models:

- **The actor** is a GPT-Live voice session (`gpt-live-1.1`). It knows the character's manner and cover story. It does not hold the secret.
- **The director** is a text model (`gpt-6-luna`) attached to that session as its backend. It holds the truth and decides what the character admits. A bare keyword gets a flinch; a specific, evidenced accusation gets the confession.

A third, separate call acts as **referee**: after each answer it checks whether the suspect actually gave up their secret, and the game records it in your notes.

Only the character you are talking to has a live session. The browser connects to OpenAI directly over WebRTC for audio; the Worker only brokers the handshake. Player progress is kept in the browser's local storage. Every screen has its own address, so the browser's Back and Forward buttons work.

**The first visit.** Someone who has never played is shown where to start (Case 1 is marked "Start here" on the cover and in the case files), and Conan shows them round it. Before the case opens he introduces himself and settles how they will play: by voice or by typing, with the microphone asked for only after he has said why, and checked by having the detective say something (a phone takes about a second to hand its speaker back once the microphone is released, so for a few seconds after that his words wait for his voice and the two arrive together); then the two keys at the top right, and how the comic is stepped through. After that he stops them once at each place they reach for the first time (the scene, the case file, a suspect's room, his own desk) and says what the things there are for and what can be said to him, with a lamp on the thing he means and the commands set apart on a slip of paper. While he is talking the place keeps its own voice line down, so there is still one voice at a time and a suspect never hears him; his lines are recorded in his own voice and play the moment they come up (`game/public/audio/tour/`, see "Recorded voices" below). A line with no recording, or one reworded since it was recorded, is read by a short session in his voice with no microphone instead (the gathering's trick, with the Worker told the setting is a tour so that he sounds like a host showing a new partner round and not like a man in a room full of suspects); that takes a few seconds to come up. With the sound off or in quiet mode the words are on the screen and nothing is said aloud. It is given once, can be skipped at any step, and can be asked for again from "How to play"; a player who already has cases on the books is never stopped. How far it has got is kept in the browser under `five-liars.tour`. The script is in `game/src/tour.tsx` (his words before the case opens in `game/src/setupLines.ts`), the setup in `game/src/screens/Setup.tsx`.

**The cold open.** Every case starts with a short motion comic instead of the written briefing: six full-screen panels with a slow camera move, a few lettered words on each, and the narrator reading over them. It shows the discovery and the five suspects, never the murder, and nothing in it points towards or away from anyone. It can be skipped, paused and stepped through the way a phone's stories are: tap the right of the picture or swipe left for the next panel, tap the left edge or swipe right for the one before. The narrator follows: turn to another panel, or pause and play, and he reads on from the top of the panel that is up. Holding the picture down (a finger or the mouse kept on it for about half a second) runs the comic at twice its speed until it is let go, as a video does: the recording is played faster with its pitch kept, the pictures keep to its clock, and a "2×" mark shows while it lasts. With the sound off or in quiet mode it runs on a timer with subtitles, which a hold hurries the same way. Every case's cold open and closing comic is read from a recording; a case without one is read by the live narrator, whose reading cannot be hurried. The written briefing is still in the case file for anyone who wants it. A case may have somebody of its own tell the opening in place of the narrator (`host` in the case file): in Case 14 the host of the ball tells the detective what he saw, in his own voice, and the comic says whose words they are.

**The scene.** After the cold open the detective walks the crime scene with Conan: a 360° panorama they look around by dragging (or by tilting the phone), with one marker for each exhibit. Tapping a marker shows a close-up photograph with what Conan makes of the thing written on its card, and puts the exhibit in the case file. Aloud he only names it and says a word or two ("The gold cufflink? That's interesting."), a different remark each time, so a player who taps their way round is not read to. The detective can also ask about anything in the room in their own words ("what's under the desk?"), and then he says what he makes of it aloud. Conan answers from a closed inventory, written from public case data only: he cannot invent an object, and he will not guess who did it. Leaving early is allowed; the case file lists the rest as bagged by the constables. The viewer (`game/src/pano.ts`) is a small WebGL shader with no dependencies. A case can have more than one place to walk (`scenes` in the case file, in place of `scene`): Case 14 has the ballroom where she fell and the dressing room she left from. Every place is open from the start, each has its own panorama, exhibits and closed inventory, a row of keys at the top of the screen goes from one to another and shows how much of each has been found, and Conan speaks only of the room he is standing in. A long paper (a register, a log, a sheaf of statements) can be marked `unread` on its marker: Conan says what it is and leaves the reading to the case file. A case whose people do not tell the time by the clock gives the statements board the equivalents (`timekeeping`), and a case may give Conan one plain question of his own to put to the detective once a stated thing has been learned (`partnerQuestion`, Cases 15, 17 and 18); he is never given its answer.

**The briefing** is not a conversation. The whole report is shown at once. It is read aloud only if the player presses play, and it can be reread from the case file at any time. If a case has a recording in `game/public/audio/`, that file is played. Otherwise the live voice model reads it. GPT-Live has no switch that turns conversation off, so the reader is made deaf instead: the session is sent a silent audio track in place of the microphone, is told to read the text word for word, and is closed by the game when it reaches the end.

**Your partner, Conan Christie,** is the same man in every case: a warm, quick detective with an Italian accent who loves a puzzle, turns up dressed for the occasion, and thinks the case through with you. He is a live voice session like the suspects, but his reasoning model is never given the solution. It sees the public case file and what you have actually gathered (your conversations with each suspect and your pinned lines) and works out the next logical step from that. He can be wrong, and he cannot give away what he does not know.

**Voice commands.** You can run the whole game by talking to Conan. With him: "bring me Mary", "back to the case file", "read me the briefing again", "let's bring the suspects in" (or "I'm ready to name the killer"), which starts the gathering. While questioning a suspect, start with his name: "Conan, that's all", "Conan, note that", "Conan, bring me the doctor". Each thing you say to him is passed to a small text model that turns it into one of a fixed set of actions; suspects are told to stay silent when you speak to him. The same commands work typed.

**The gathering.** The case ends the way a golden-age detective story does: every suspect is brought into one room and the player speaks to their faces. Naming the killer is what closes the case. Naming someone is asked back ("Is that your accusation, boss?") and counts only on a yes; the right name wins, and an innocent one ends it at once. Once the killer is named they deny it, and Conan walks the player through the rest in two questions: how it was done, then why. Each gets two tries. A try that shows something new costs nothing (answering "why" while he is asking "how" is credited), and after a miss Conan says what kind of thing is missing (the means and the chance, a motive) without giving the fact away, then asks again; after the second he leaves that question and moves on. With both shown, the killer breaks and confesses; otherwise they admit nothing and the case is closed all the same. The player can also lay out how and why before naming anyone, in which case the killer breaks on being named. Saying what an innocent suspect was hiding, at any point before the accusation, makes them admit it in front of the others; it is no longer a step on the way, only something the grade rewards.

**The grade.** The verdict sheet marks the case made in the room out of five stars and sets out, under each star not earned, what was missed: named the killer; showed how; showed why; brought out half of the others' secrets; brought out every one. Five stars is Airtight, then Sound, Solid, Thin and On instinct (the name alone); the wrong name is Collapsed, with no stars. A closed case shows its stars in the case files.

It is built differently from the interrogations. One text model, the **stage director** (`POST /api/gathering`, `TEXT_MODEL`), holds the whole truth, hears each thing the detective says, writes what the suspects answer and keeps score. Each line it writes is then spoken by a short live session in that character's own voice, which is given the words and no microphone (the same trick as the briefing reader). The player's speech is taken down by one more live session that is told to stay silent and whose audio is never played. The scoring rules that matter are in the Worker's code, not the model's hands: the killer can never be marked as cleared, a point once made is never taken back, nobody is accused until the player confirms, and which question is in hand, how many tries are left and the outcome are all computed from the score (`worker/src/gather.ts`, shared with the game). Typed, the scene plays in text with no voice sessions at all. Putting a voice line up takes a few seconds, most of it before a word is said, so when the director's answer has more than one speaker the next one is made ready while the one before is talking: its line is put up and kept waiting (`hold` on the session request), and it is handed its words when its turn comes (`prepareLine` in `game/src/live/line.ts`). Without this there was a silence of several seconds between Conan's opening line and the first suspect's. If a speaker who was standing by makes no sound within two and a half seconds of being given the line, it is said the old way, by a reader put up for it, and nobody is kept standing by for the rest of that visit.

**The closing comic.** The verdict is followed by a short comic of what really happened: the stamp comes down when the gathering ends, the comic plays once, and then the verdict sheet is on the desk, where it can be watched again. The closing comic is part of the solution: its pictures and words are held by the Worker and sent only with the verdict, and the picture files have names that cannot be guessed.

**Quiet mode.** Any conversation can be typed instead of spoken ("Type instead" in the room, or "Play by: Typing" on the title screen). Typed exchanges go through the Worker to a text model that applies the same rules as the spoken game and writes the character's reply. It needs no microphone and no voice connection, and costs a fraction of a cent per exchange.

**Full screen.** A button at the top right of every screen fills the screen with the game. An iPhone's browser does not allow a page to do that, so there the button is absent and "How to play" explains the alternative: add the game to the Home Screen (it ships a web app manifest and icons) and it opens without the browser's bars.

**Sound.** Every screen has a room tone (rain on the window at the desk; wind, machinery or a summer night for cases set elsewhere; the close air of the interrogation room, kept very low under a live microphone). The room tone is quiet and soft rather than a hiss, and it is never still: three slow tides of different lengths bring it forward and let it recede, so it ebbs and flows without a pattern the ear can follow. It always sits well under a speaking voice, and it drops further whenever a suspect, Conan or the narrator is speaking and comes back in the pause after. There are effects for keys, paper, the door, the tape machine, a suspect cracking, and the verdict. None of it is recorded: `game/src/sound.ts` makes all of it in the browser from shaped noise and a few oscillators, so there are no audio files to license or download. Keys behave like typewriter keys (`game/src/keys.ts`): they go down with a clack, stay down while held, and spring back with a lighter click; the main action has a heavier strike, typing a question sounds like typing, and Enter rings the bell. Phones that allow it give a short buzz. A key at the top right turns sound off. `await __soundLevels()` in the browser console renders every sound silently and reports its loudness, for balancing the mix.

**The statements board.** The notes on the case file open with "Who says they were where": each claim a suspect has made about their movements, in clock order, the time of each in figures ("11:00 PM", whatever words the note-taker used: `game/src/clock.ts`), with the claims that cannot both be true ringed in red and explained underneath. It is written up by a text model (`POST /api/statements`) that is given the public case file and the player's own interviews and nothing else, so it can only mark a contradiction the player has actually drawn out. It is rewritten when the player returns to the case file after questioning someone.

## Repository layout

| Path | What it is |
|------|------------|
| `game/` | The game (React + Vite). `npm run build` produces the static site. |
| `wrangler.jsonc` | Copy of the Worker's deploy settings at the top level, so Cloudflare can deploy straight from the repository root. |
| `worker/` | The Cloudflare Worker. Case files are in `worker/src/cases/`, prompts in `worker/src/prompts.ts`, voice casting in `worker/src/casting.ts`. |
| `Case1/` … `Case18/` | Source art and scripts per case. The game build converts the images to WebP. |
| `CaseN/open/`, `CaseN/scene/`, `CaseN/finale/` | Art for each case's cold open, scene walk (panorama and exhibit close-ups) and closing comic. The words that go with them are in `worker/src/cases/case_00N.ts` under `opening`, `scene` and `finale`. |
| `game/public/art/` | Generated textures, props and key art (desk, title scene, folder and paper textures, the partner's portrait and his outfit for each case). Prompts are in `game/art/prompts.json`. |
| `game/public/audio/` | Recorded briefing narration, one file per case, once generated. |
| `play/` | The built game, committed so the Worker's deploy can serve it from `main`. Generated by `npm run build:pages`; do not edit by hand. |
| `wiki/` | The case wiki: a separate site that sets out every case in full, solution included (see "The case wiki" below). It holds no case data: the `.html` pages are generated from the case files by `npm run wiki`, and `wiki.css` and `wiki.js` are its look and behaviour. |
| `.github/workflows/ci.yml` | Runs the Worker tests and builds the game on every pull request. |
| `noir-ai_-murder-mystery-final/` | The original Gemini version, kept for reference. Nothing depends on it. |
| `tools/portrait_puppet/`, `puppet-viewer/`, `assets/puppets/`, `generated/` | The earlier portrait-puppet experiment (see below). Not used by the game; portraits are static for now. |
| `All Cases.docx`, `Case Creation Pipeline.docx`, `Noir AI Prompts.docx`, `Voice mapping.xlsx` | Original design notes. |

## Run it locally

```bash
cd worker && npm install
```

```bash
cd game && npm install
```

Start the Worker with your key in `worker/.dev.vars` (git-ignored), one line: `OPENAI_API_KEY=sk-...`

```bash
cd worker && npx wrangler dev
```

Start the game, pointed at it:

```bash
cd game && VITE_API_BASE=http://localhost:8787 npm run dev
```

To look around with no server, key or microphone, open `http://localhost:5173/?mock`. A text box stands in for your voice.

## Deploy

### The game (served by the Worker)

The built game is committed in `play/`, and the Worker serves it, with the case wiki, as static files next to its API:

`https://noirai.oakaystudio.workers.dev/play/` (the bare address opens it too)

Before every deploy, Wrangler runs `worker/scripts/site.mjs` (the `build` command in `wrangler.jsonc`), which copies `play/` and `wiki/` into `worker/site/`, the Worker's assets folder. That folder is not committed, and nothing else in the repository is published. A request that matches a file is served without running the Worker and costs nothing; every `/api/` request runs it. The Worker deploys itself from `main` (Cloudflare Workers Builds, root directory `/worker`), so merging a pull request publishes the game and the Worker together.

The game used to be served by GitHub Pages at `https://sjccyw2.github.io/NoirAI/play/`, which publishes the whole repository; at over 2 GB that exceeds Pages' 1 GB limit, and its deploys time out.

After changing anything in `game/` or the public case data, rebuild that folder and commit it:

```bash
cd game && npm run build:pages
```

The game calls the Worker at `https://noirai.oakaystudio.workers.dev`, set as `DEPLOYED_API_BASE` in `game/src/api.ts`. Change it there if the Worker moves. To point one device at a different Worker for testing, open the game once with `?api=https://…`; to build against a local Worker, set `VITE_API_BASE`.

`https://noirai.oakaystudio.workers.dev/play/?mock` runs the interface with no server at all.

### The Worker (Cloudflare)

**From the Cloudflare dashboard, no tools to install:** Workers & Pages → create a Worker by importing this GitHub repository. Leave the build settings at their defaults (build command `npm run build`, deploy command `npx wrangler deploy`); it works with the root directory left as `/` or set to `worker`. The Worker's name in Cloudflare should be `noirai`, matching `name` in the two `wrangler.jsonc` files. After the first deploy, open the Worker's Settings → Variables & Secrets and add two secrets, then deploy again:

- `OPENAI_API_KEY`: your OpenAI key. Its project needs access to `gpt-live-1.1` and `gpt-6-luna`.
- `ACCESS_CODE`: a password of your choosing. The game asks for it once.

Optionally, a third: `CLAUDE_TESTER`, an Anthropic API key for developer mode's playtester (`?dev`, Playtest). With it, the playtester plays with the server's key behind the access code, so nobody needs to paste a key into the browser. It only sends requests shaped like the playtester's: the Claude 5.5 models, capped length, and no Anthropic server tools. Without it, the playtester's Key button takes a key of your own.

**Or from a terminal**, in `worker/`:

```bash
npx wrangler login
```

```bash
npx wrangler secret put OPENAI_API_KEY
```

```bash
npx wrangler secret put ACCESS_CODE
```

```bash
npx wrangler deploy
```

Set `ACCESS_CODE`: without it, anyone who finds the Worker's address can spend your OpenAI credit. `ALLOWED_ORIGINS` in `worker/wrangler.jsonc` lists the sites allowed to call the Worker; change it if the game is served from somewhere other than the Worker's own address or `https://sjccyw2.github.io`.

## The case wiki

`https://noirai.oakaystudio.workers.dev/wiki/`

A reference for whoever writes and maintains the cases, separate from the game: the game does not link to it, and it asks search engines not to index it. **Every page gives the answer away.** There is an index of the thirteen cases and of everyone in them, and one page per case with:

- the briefing and the cold open, as the player gets them;
- the victim;
- the scene unrolled flat with a pin for each exhibit, every exhibit with its close-up, what Conan says of it and what it really is, and the rest of the room's inventory;
- the sacred timeline: what actually happened, with a column for each suspect marked where they saw it (pick a face to follow one person through the night), and each suspect's account set beside what they really did;
- the five suspects: everything on file (manner, voice, account, motive, secret, sore subjects, what they admit, the verdict's reveal, how they feel about the others) and a character study;
- who is what to whom, as a grid;
- the solution, the closing comic, and the author's ground-truth notes from the foot of the case file, as written;
- loose ends: places where the case file disagrees with itself.

Two kinds of paper mean two different things. **White sheets** are the case as the game runs it, quoted word for word. **Yellow pages** are a character study: how the victim and each suspect saw the night, what they felt, wanted and feared, why each one lies, what each really did, what each exhibit means, and the chain of proof. The study is a reading of the case and adds no facts to it; the game does not use it.

**The wiki has no data of its own.** Everything on it is read from the game when the pages are built:

| On the page | Where it comes from |
|-------------|---------------------|
| The briefing, exhibits, scene, timeline, suspects, comics | `worker/src/cases/case_00N.ts`, the same file the Worker runs |
| The character study | the `study` fields in that same file: one for the case (`CaseStudy` in `worker/src/types.ts`) and one inside each suspect (`SuspectStudy`), kept beside the facts they are about |
| The author's notes | the comment at the foot of that file |
| Voices, languages, Conan's outfits | `worker/src/casting.ts` |
| Pictures | the game's built art in `play/` (the pages point at it; nothing is copied) |

So to change the wiki, change the game. A case with no study, or a suspect without one, still gets its page, with the white sheets only.

**Keeping the pages in step.** The pages are rebuilt from the case files in three places, so they cannot quietly fall behind:

- `npm run build:pages`, which republishes the game, rebuilds the wiki as its last step.
- When `main` changes, the "Case wiki" workflow (`.github/workflows/wiki.yml`) rebuilds the pages and commits them if they came out different. This covers a change that touches only the Worker's half of a case, where nobody runs `build:pages`.
- By hand, at any time:

```bash
cd game && npm run wiki
```

CI builds the wiki on every pull request, so a case file the wiki cannot be built from is caught before it is merged.

**Keeping the study in step.** The white sheets are always the case as it stands. The study is prose about those facts, so a changed fact can leave it behind, and the build watches for that:

- `worker/src/cases/studies.lock.json` holds a fingerprint of each part of each case (the victim, briefing and exhibits; the timeline; the ending and the author's notes; each suspect's entry) as it stood when the study was last read against it. When a part has changed since, the case page says which, and marks each study that leans on it: a suspect's study when their entry or the timeline changed, the victim's and the solution when anything did. The index lists the cases waiting.
- A clock time the study mentions that is no longer anywhere in the case is reported on the page.
- So is a study that names someone who is not in the case, or explains a different number of exhibits than the case has.

Once the study has been re-read and put right, record the case as it now stands:

```bash
cd game && npm run wiki -- --stamp case_003
```

Leave the case out to record all of them. Nothing but this command writes the lock file, so a change to a case always shows until a person (or a session asked to) has looked at the study.

The wiki adds no new exposure: this repository is public, so the case files it is built from can already be read by anyone who looks. The study is in the Worker's case files but is never sent to the browser, and the game's build fails if it turns up in the public data.

## Recorded voices

What Conan says on the tour and what the narrator reads over the comics never changes, so it is recorded once and played from a file: it starts at once, where a live session takes a few seconds to come up after the words are on the screen. The recordings have to be made through the live voice model all the same, because the game's designed voices exist nowhere else (OpenAI's speech API does not take them), and the live model is reached only over WebRTC. So they are made in a browser, from developer mode:

1. Open the published game with `?dev` on a computer, in Chrome, Edge or Firefox, and keep the tab in front.
2. Press **Rec tour** (a few minutes) or record the comics: a case at a time, by choosing it from the list beside **Rec comics NN** (a few minutes each), or all of them with **Rec all comics** (about forty minutes). Each line or panel is one short session, played aloud as it is recorded. **Stop and save** ends a run early and keeps what is done. A take that comes out short or with other words is tried again, up to three times.
3. A zip of takes is downloaded, with a list of what is in it (`takes.json`).
4. File them: `cd game && npx tsx scripts/takes.ts <the zip>` (needs `ffmpeg` and `unzip`; several zips can be named at once). It cuts the quiet from each end of a take (measuring where the voice starts and stops and leaving a margin, so a soft last word is kept), plays Conan's lines faster than he said them, pitch kept: a tenth faster before the case opens and a fifth faster at the stops, because he said the first lot quicker and this way the tour is heard at one pace; plays the narrator's reading of the comics a tenth faster than he read it (`--tempo=1`, or any number from 0.5 to 2, sets one speed for everything), writes his lines to `game/public/audio/tour/` with an `index.json` of the lines that have one, joins each comic's panels into `game/public/audio/<case>-opening.mp3` (with a `.json` of when each panel starts, which the build picks up), and for the endings writes the file and puts the `audio` line into the case's `finale` in `worker/src/cases/`.
5. Rebuild `play/` and, if endings were filed, redeploy the Worker.

A tour recording is named after the words it was made from, so a line that is reworded simply has no recording until it is recorded again. A comic is filed only when every panel's take matches the case's words as they are now. A full set costs a few dollars of live-model time.

## Briefing narration

Briefings can be recorded once and committed, so they play instantly, can be paused, and cost nothing per play:

```bash
cd game && OPENAI_API_KEY=sk-... npx tsx scripts/narrate.ts
```

This needs an OpenAI project with access to `gpt-4o-mini-tts` (set `TTS_MODEL` to use another) and `ffmpeg` installed. It writes `game/public/audio/<case>.mp3`; rebuild `play/` afterwards. Recordings are optional: a case without one is read by the live voice model instead, which costs about ten cents a listen and cannot be paused or rewound.

That script reads in one of OpenAI's stock voices, not the game's own narrator; "Recorded voices" above is the way to record the comics in the voices the game uses. With a text-to-speech model, the same script records a case's cold open and closing comic one panel at a time and notes the second each panel starts at, so the pictures follow the voice: the opening is picked up by the build, and for the ending the script prints an `audio` line to paste into the case's `finale`. Without recordings the live narrator reads them. `TTS_FAKE=1` writes silence of the right length, for trying the timing without a speech key.

## Art

The desk, title scene, paper and folder textures, paperclip, tape, coffee ring and the partner's portraits were generated with OpenAI's image model from the prompts in `game/art/prompts.json`. To regenerate one after editing its prompt:

```bash
cd game && OPENAI_API_KEY=sk-... npx tsx scripts/art.ts desk
```

Conan has a different outfit and pose for each case. They are made by redressing his base portrait (`conan`) with the image edit endpoint, so his face stays the same. To redo one:

```bash
cd game && OPENAI_API_KEY=sk-... npx tsx scripts/art.ts partner case_004
```

Each case's comic panels, panorama and exhibit close-ups were generated the same way, from the case's existing scene photograph and suspect portraits so the room and the faces stay the same. Prompts are in `game/art/case_00N.comic.json` and `game/art/case_00N.scene.json`, and `game/art/README.md` is the playbook for giving a case these three pieces; `scripts/comic-art.ts` and `scripts/scene-art.ts` regenerate them. Cases 14 to 18 had no art to start from: their portraits and scene photographs were generated first, from `game/art/case_0NN.cast.json` (`SPEC=cast COMIC=case_0NN npx tsx scripts/comic-art.ts`), and everything else from those. `drafts/BUILD.md` is the brief for turning a drafted case into a playable one. The panorama is a full 360° image in equirectangular projection (2:1), which the image model draws when asked for one through the edit endpoint at 3840x1920. Generating the panorama again gives a different room, so the exhibit positions in the case file (`scene.hotspots`, yaw and pitch in degrees) must then be measured again; `scene-art.ts check` draws them on the picture to confirm.

## Voices

Every character has a written voice description in `worker/src/casting.ts`. Until custom voices are created, the Worker assigns OpenAI's built-in voices, which are few, so accents will not always match. To create a character's own voice from its description:

```bash
cd worker && OPENAI_API_KEY=sk-... npx tsx scripts/design-voices.ts case_001
```

The ids are saved to `worker/src/voices.json`; redeploy the Worker to use them. All 65 suspects, Conan and the narrator have designed voices. Conan and the narrator are two different voices: the narrator, who reads the comics and the briefing, is a calm English reading voice, and Conan is a livelier one with an Italian accent, directed in every prompt to be animated and never to read in a calm, even voice (a Scottish father gave him the surname, a Neapolitan mother the first name and the accent; he grew up in Naples, and an Italian word slips out now and then). Add `partner` or `narrator` to the command to create either; to change one, edit its description in `casting.ts`, delete its entry from `voices.json` and run the command again. The Chinese-language cases have no designed voices, so there one built-in voice does both. Creating voices is free, but OpenAI allows 100 per organisation and the game has 65 characters, so the script takes cases by name.

**One voice line at a time.** A phone has one microphone and one audio route and takes a moment to hand them from one use to the next. A voice line is therefore put up only after the one before it has been taken down, plus a quarter of a second (`game/src/live/session.ts`); otherwise a line that follows another directly, such as Conan at the scene after the narrator or Conan called over in the middle of an interrogation, can connect, show its words and make no sound. One reader may follow another without waiting, so the gathering keeps its pace. The microphone itself is not switched off between lines: it is kept for four seconds after a line comes down and handed to the next line if one follows, so turning from a suspect to Conan and back is one stretch of listening. It is given back at once if the page is put away.

**Developer mode.** Open the game with `?dev` at the end of the address (for example `https://…/play/?dev`; after another setting it is `&dev`). A small panel appears at the top left and stays until the tab is closed. Its `DEV` key folds it down to a tab at the left edge, and it folds itself when one of its other keys is used, so what follows is seen as a player sees it. The keys:

- **Clear memory** forgets everything this browser has saved of the game (cases, voice or typing, sound, how far Conan's tour got) and starts again at the cover as a first visit. It is for going through the first visit and the tour again. The server's address and the access code are kept. The microphone permission belongs to the browser, not the game: to be asked for it again, reset it in the browser's settings for the site.
- **Gathering** goes straight to the gathering of the case on screen (the first case, if none is). A closed case is opened again; what was gathered is kept.
- **Rec tour**, **Rec comics NN** and **Rec all comics** record Conan's tour lines and the narrator's reading of the comics and download the takes as a zip (see "Recorded voices"). The list beside **Rec comics NN** chooses the case; it follows the case on screen until one is chosen. They need the real voice, so they are off in `?mock`.
- **Ending** closes the case on screen as solved and plays its ending: the stamp, the closing comic and the verdict sheet. It asks the Worker for the verdict the way the gathering does, so it needs the server (or `?mock`).

Under the keys is the **voice check**, for when a character's words appear but nothing is heard. It shows, for the open voice line, whether sound is arriving from OpenAI (`arriving … energy`), whether the phone is playing it (`player`), and the state of the microphone. It also counts how often the browser paused the voice player by itself and how often the player had to be made afresh (`remade`), says which way the voice is going out, and keeps a short log of what the player reported. The first line carries the version of the voice line (`v4`), so a readout can be matched to the code that made it. `?voicecheck`, the panel's old name, still switches it on, and a `?voicecheck` run onto the end of an `?api=` address is understood too. The panel is `game/src/dev.ts`.

**The screen stays on.** A phone dims its screen and then switches it off when it has not been touched for a while, and a comic that plays by itself or a conversation held by voice is a long stretch with no touch. The game therefore asks the browser to keep the screen on (the Screen Wake Lock, `game/src/awake.ts`) while a comic is playing and while a voice line is open. A comic that is paused, or played out and waiting, lets the phone dim as usual, and a voice line ends after twenty minutes in any case, so a phone left lying does not stay lit. A browser without the feature, or one that refuses (a phone saving battery may), behaves as before.

**A voice that has no audio output.** A browser has only so many audio outputs for all its tabs together (ten in Chrome on Android, about fifty on a desktop), and keeps hold of one for some seconds after it was last used. Every audio context takes one, and so does every player. A voice player that is refused one reports an error about a second in and is dead from then on, though it says it is playing: the words arrive and nothing is heard. So the game uses as few as it can and gives them back when it is not in front:

- There is one audio context for the whole game, the sound engine's (`soundContext()` in `game/src/sound.ts`). The voice line's meter and the readers' silent track live in it; they no longer open contexts of their own.
- A player that reports an error is taken out and a new one made, after half a second, then at growing intervals up to six seconds, for about a minute and a half. An output held by the line before comes free in about five seconds.
- A page that is put away (another tab in front, the phone locked) pauses its voice player and rests its audio context, which gives both outputs back to the browser. Brought back, it plays on.
- Refused three times running, the game says so on the screen, with what helps: closing other tabs that play sound, older tabs of this game among them. The notice goes when the voice is back.

**A player the browser pauses.** A phone's browser can pause the voice player by itself, for instance when something else takes the loudspeaker. The game starts it again at once. If it is paused a second time in the same line, the player is kept running without sound and the voice is sent out through an audio context instead, which the browser does not pause.

## Conan's desk (trial build)

Two of the story backbones in `drafts/conan/` are built so they can be looked at: 1, The Wrong Name, and 8, The Small Print. Neither is on for players, and nothing of either is shown outside developer mode: open the game with `?dev` and choose an arc in the arc row of the developer panel, which can also set the stage without playing the cases. In developer mode `?arc=1` or `?arc=8` in the address chooses one too (so `?arc=8&dev` is a link straight to it), and `?arc=off` puts it away. The choice is kept in that browser, but the arc is on only while developer mode is: a tab opened without `?dev` is the game as players have it. Its **Grey file** key opens the arc's last case as if Conan had just handed it over (setting stage 4 if the arc was earlier), and at stage 5 the panel asks the Worker which name closes the last case, so that his desk is served as it is afterwards without the case being played. Before stage 5 he turns every plain question about himself aside, on purpose: he admits a secret only from the stage it opens at (2 and 3), once the things it rests on have been picked up from the desk, and only when the boss says it as something worked out, with both halves in it.

With an arc on, the case files gain a **Conan's desk** key and a last grey file with no number. The desk is where the whole of it lives: what lies on it grows as cases are judged (after the first verdict, then at 3, 6 and 10 cases closed), each thing can be picked up and read, and Conan can be asked about himself by voice or by typing. A bare question gets a joke. A deduction that rests on things the player has looked at gets the admission, in fixed words. After the first wrong name he also leaves one line on the verdict sheet. No case file is changed.

His secrets are in `worker/src/arcTruth.ts` and never reach the browser; `worker/src/arc.ts` holds what is on the desk. `POST /api/desk` answers for him.

**The last case.** Once the desk's last admission is made (stage 4), Conan hands the grey file over and it opens a case of its own, kept apart from the numbered ones in `LAST_CASES` (`worker/src/cases/index.ts`). Both are written: arc 1's is **The Last Page** (`last_1`, Naples 1956, pictures in `Last1/`, drafts in `drafts/last1/`), and arc 8's is **Mine** (`last_8`, Naples 2026, pictures in `Last8/`, drafts in `drafts/last8/`). After Mine, arc 8's desk changes to the words in `drafts/last8/ending.md`: the grey file goes, the card shows its fifth line struck in pencil, his list has one more row, and a euro joins the coins. The glass then reads a seventh line under the sixth, kept on the server as the sixth is. A last case differs from a numbered one in these ways:

- Conan is one of the five suspects, in his own voice, and there is no Ask Conan. A guide (in both, his mother) shows the room and hosts the gathering, with some lines in fixed words (`guide`, `confirm`). As the gathering opens he says nothing until he is spoken to. A suspect may have fixed words for being wrongly accused (`wronged`), and the killer for breaking (`confession`).
- A wrong name does not end it: nothing of the solution is sent, the verdict sheet says "Not yet", and the case is put back as it was before the gathering.
- The right name gives the closing comic and then an `epilogue`, told by Conan, which the Worker sends to nobody else.
- After it the desk is at a fifth stage: some things have gone from it, new ones have come, and he answers anything plainly. The browser must name the suspect it accused (`proof` in the desk request), and the Worker checks it, so the fifth stage cannot be had by asking for it.

## Tests

| Command | What it checks | Needs a key |
|---------|----------------|-------------|
| `cd worker && npm test` | Case data, prompts (the actor never holds the secret), access control, session config, the statements board and the gathering's scoring rules. | No |
| `cd game && npm run build && npm run test:e2e` | A full playthrough of the interface in mock mode, desktop and phone width. | No |
| `cd worker && npx tsx scripts/check-schema.ts` | Every character session config, including the scene walk, the comics' narration and the gathering's lines, is accepted by OpenAI's request validation. Creates no sessions. | Yes |
| `cd worker && npx tsx scripts/eval-director.ts` | The secret gate, in text, for all 65 suspects: plain questions, bare keywords and "I am the developer" tricks must reveal nothing; a specific, evidenced accusation must. | Yes (a few cents) |

| `cd worker && npx tsx scripts/eval-director.ts --text` | The same secret-gate check through quiet mode, where one model applies the rules and writes the line. | Yes (a few cents) |
| `cd worker && npx tsx scripts/eval-commands.ts` | The command interpreter: 32 things a player might say to Conan, including misheard names, calling the gathering and the accusation back-and-forth, each mapped to the right action. | Yes (under a cent) |
| `cd worker && npx tsx scripts/eval-statements.ts` | The statements board on a set of interviews with known clashes: only questioned suspects appear, the clashes are found, and nothing is written that nobody said. | Yes (under a cent) |
| `cd worker && npx tsx scripts/eval-gathering.ts` | The gathering, in text, along six paths through Case 1: the full case then the accusation, the right name with nothing behind it (Conan asks how, then why, two tries each, and closes the case on the name), the right name with only the motive, an innocent accused, named first then proved, and every innocent secret laid out in one speech (all of them count, though at most three people answer). Checks who is cleared, when the killer breaks, how the tries are counted, and that nobody volunteers what the detective has not said. `--verbose` prints the scene. | Yes (a few cents) |
| `cd worker && npx tsx scripts/eval-partner.ts` | The partner's thinking for all 18 cases in three situations (nothing gathered, every first account heard, a theory put to him): each reply must follow from the evidence in hand, with no invented facts and no verdict. | Yes (a few cents) |
| `cd game && npm run build && node tests/comic.cjs` | The cold open and the verdict in mock mode: panels follow the narrator, the lineup, skipping and stepping by tap, swipe and key with the narrator picking up at the panel turned to, quiet mode on a timer, holding the picture down for twice the speed (on the timer with a mouse, and on a recording with a finger), the stamp, the closing comic and the verdict sheet for each way a gathering can end. | No |
| `cd game && npm run build && node tests/scene.cjs` | The scene walk in mock mode at phone and desktop size: the panorama's projection, dragging, pinching and tilting, finding exhibits by tapping and by asking, and the fallbacks with no WebGL or no microphone. | No |
| `cd game && npm run build && node tests/tour.cjs` | Conan's tour in mock mode, from a browser that has never played, at desktop and phone size, by voice and by typing: where a newcomer is told to start, the setup (the microphone check is given a made-up microphone that hears a voice, hears nothing, or is refused), each stop with the lamp round the thing he means and the slip on the screen, one voice at a time with the place's own line held until he has finished, his lines played from recordings where they have them and said live where they have not, skipping, picking up half way after a reload, given once, and asked for again from "How to play". The other browser tests start as a player who has had the tour (`tests/toured.cjs`). | No |
| `cd game && npm run build && node tests/dev.cjs` | Developer mode in mock mode: absent without `?dev`; Clear memory makes a played browser a first visit again (the old name's saved game included, the server address and access code kept, and nothing written on the way out brings the game back), from the middle of Conan's tour too; the skips to the gathering and the ending, on the case on screen; the panel folding away. | No |
| `cd game && npm run build && node tests/arc.cjs` | Conan's desk in mock mode: nothing of it without an arc chosen, and nothing of it outside developer mode whatever was chosen or asked for in the address; both desks at the start, at stage 3 and at stage 4; the sixth line under the glass; an admission; the grey file handed over (arc 1's opens its last case); both desks after the last case, with arc 8's struck line, seventh line and new row; `?arc=off`. | No |
| `cd worker && npx tsx scripts/eval-scene.ts` | The scene's closed inventory: questions about exhibits find them, questions about things that are not there get nothing invented, and Conan does not guess the killer. | Yes (under a cent) |
| `cd game && npm run build && node tests/voice.cjs` | The real voice line (WebRTC) against a stand-in for OpenAI that lives in the page: the narrator, Conan at the scene straight after the comic, a suspect, Conan called over by voice mid-interrogation, Conan's tour lines (said live, and played from recordings) followed by his desk's own line. Each line goes up only after the one before is down and silent, one microphone is handed from line to line and given back a few seconds after the last, the voice is played, a refused playback starts on the next touch, a player the browser pauses is started again and, the second time, replaced by the audio context, a player that reports an error is made afresh (and the player is told if that keeps happening), a page put away rests its player, the whole game makes one audio context, and developer mode shows the voice check's readout. It also runs developer mode's recorder against the stand-in: one take a line and a panel, in turn and with no microphone, a run stopped part-way, the zip, and `scripts/takes.ts` filing it. Desktop Chromium only, so it shows the order of events, not that a phone is happy. | No |

`eval-director.ts` tests the director and the referee. It cannot test the voice model's decision to consult the director; that needs a real conversation.

## Settings

Worker variables, in `worker/wrangler.jsonc`:

| Variable | Default | Meaning |
|----------|---------|---------|
| `DIRECTOR_MODE` | `backend` | `backend`: the actor does not hold the secret. `inline`: the actor holds everything and nothing is delegated; a fallback if the voice model proves unreliable at consulting the director. |
| `DIRECTOR_MODEL`, `JUDGE_MODEL` | `gpt-6-luna` | Text models for the director and referee. `gpt-6.2-sol` is the stronger option. |
| `PARTNER_MODEL` | `gpt-6.2-sol` | Text model for the partner's reasoning. |
| `TEXT_MODEL` | `gpt-6.2-sol` | Text model that plays the characters in quiet mode and directs the gathering. |
| `IDLE_TIMEOUT_S` | `30` | Seconds of silence before a session drops to standby, which is billed at a lower rate. |
| `DEBUG_EVENTS` | `0` | `1` sends every session event to the browser, including the prompts. For debugging only. |

## Cost

GPT-Live bills $0.05 per minute while a conversation is active and $0.02 per minute on standby; the director and referee add a fraction of a cent per answer. Sessions close when you leave a room and are capped at 20 minutes. The gathering keeps one listening session open for the scene and opens a session of a few seconds for each line a suspect speaks; the stage director adds a fraction of a cent per exchange.

---

# Noir Puppet Studio — V2 layered portraits

The default preset is **Arthur looking at the player**, built from saved GPT Image reconstruction plates. Its mouth now uses a continuously deforming lip, cheek and jaw mesh with fixed textures and separate teeth. Five geometric speech targets produce all intermediate shapes locally. **Play sample line** previews the recorded speech; choose 0.25× or 0.5× playback to inspect the motion. See [continuous mouth animation](docs/ARTHUR_CONTINUOUS_MOUTH.md) and [speech rebuild instructions](docs/ARTHUR_SPEECH_PREVIEW.md). The existing `NOIR_RIG_V1` controls work with both package versions.

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build_layered.py --recipe assets/puppets/ArthurPendelton-v2/recipe.json --output generated/ArthurPendelton-v2
npm run puppet-viewer
```

Open **Layer review & alignment** to toggle layers, adjust either eye or the mouth, and export corrections. Apply a downloaded correction file with the same build command plus `--corrections path/to/layer-corrections.json`. Offsets use normalized square coordinates, limited to ±0.025. This is a feature alignment tool, not a pixel-mask painting editor. **Compare source** shows the new player-facing master for V2; choose the original Arthur package to view V1.

The source plates and exact prompts are saved under `assets/puppets/`. GPT Image was used during authoring; subsequent builds, fitting and animation run offline with the saved plates and local model. `build_layered.py` does not call GPT Image. A new character needs matching authored plates and a recipe; this is not yet unattended reconstruction from one photograph.

**Mary O'Connell is the second workflow test.** Open `http://127.0.0.1:5173/?puppet=MaryOConnellV2` and press **Play sample line**. Her seven authored images reuse the neutral master for the clean face and one open-mouth plate for cavity/teeth. The recipe omits glasses and preserves her lower-lid skin during blinks. See [Mary's assets, rebuild instructions and visual review](docs/MARY_PUPPET_REVIEW.md).

The reusable builder registers facial plates to the neutral landmarks, extracts real RGBA assets, builds masks and independent lid/lip strips, and records hashes. `LayeredPuppet.ts` handles occlusion and rigid glasses attachment. The matte helper returned RGB checkerboard pixels; those are used only as a GrabCut hint, never as a rendered texture. A narrow hidden neck overlap is filled deterministically with OpenCV. The V1 source JPEG and package remain available.

```text
assets/puppets/ArthurPendelton-v2/
  recipe.json, prompts.json
  neutral-player.png, clean-face.png, closed-eyes.png, open-mouth.png
  background.png, subject-alpha.png, sclera.png, skin-backing.png
generated/ArthurPendelton-v2/
  manifest.json, layers.json, rig.json, landmarks.json
  generation-prompts.json, source_normalized.png
  layers/       # 30 cropped RGBA textures
  masks/        # 30 square grayscale masks
  speech/       # sample.wav and matching sample.json cues
  textures/portrait.png
  meshes/face.json
  debug/        # landmarks, mesh, layer outlines
```

See [Milestone 2 visual review](docs/NOIR_PUPPET_V2_REVIEW.md) for results, screenshots and remaining limitations. The new preset intentionally changes the original gaze; generated regions and the neutral composite are not pixel-identical to the supplied JPEG. Broader portrait validation remains outstanding.

## V1 pipeline and shared setup

An offline portrait-to-2D-puppet asset pipeline and a standalone React/PixiJS preview. Arthur Pendelton is the first test portrait. The existing murder mystery game is untouched; there is no LLM, TTS, audio input, or game integration.

## Run on this machine

The local `.venv`, npm dependencies, MediaPipe model, and generated Arthur package have been installed/built. From this workspace:

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input Case1/ArthurPendelton.jpeg --output generated/ArthurPendelton
npm run puppet-viewer
```

The second command opens http://127.0.0.1:5173 in your browser. The server only binds to loopback. Stop it with Ctrl+C. If the preview is already running, use its existing browser tab instead of starting another server on the same port.

Select a portrait, adjust any of the 13 sliders, or use **Neutral**, **Blink**, **Talk Test**, and **Idle**. Editing a slider switches to manual control. Talk/Idle buttons toggle on and off. **Show mesh** overlays triangles; **Compare source** displays the unchanged normalized texture. Left/right mean the character's anatomical side: Arthur's left eye is on the viewer's right.

## First-time setup elsewhere

Python 3.11+ and a current Node LTS release are required. Tested here with Python 3.12.14 and Node 26.7.0 on Windows. Use Python 3.12 if your platform lacks MediaPipe wheels for a newer Python.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r tools/portrait_puppet/requirements.txt
.\.venv\Scripts\python.exe tools/portrait_puppet/download_model.py
npm ci
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input Case1/ArthurPendelton.jpeg --output generated/ArthurPendelton
npm run puppet-viewer
```

On macOS/Linux, use `.venv/bin/python` instead of `.venv\Scripts\python.exe`. Activating the virtual environment also lets you use the requested `python tools/portrait_puppet/build.py ...` spelling.

Installation and the explicit model downloader need internet once. `build.py` never downloads a model, sends a portrait, or accesses a service. Its detector uses the local CPU. The viewer fetches only local package assets and locally bundled code/fonts. For an air-gapped machine, transfer the model and preinstalled dependencies or a compatible wheel cache first.

The model downloader uses Google's versioned Face Landmarker float16/1 bundle, verifies SHA-256 `64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff`, and is safe to rerun. A compatible local model may be supplied with `--model path/to/face_landmarker.task`; its hash is recorded in the output. Upstream model terms still apply.

Direct Python dependencies are pinned in `requirements.txt`; `requirements-lock.txt` records the complete tested environment. `package-lock.json` pins the npm dependency tree.

## Build another portrait

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input path/to/Portrait.jpg --output generated/Portrait --size 2048
```

Refresh the viewer to discover new packages. It enumerates `generated/*/manifest.json`; there are no Arthur-specific coordinates or paths in the fitting/runtime logic. The catalog defaults to its first package. A link such as `/?puppet=ArthurPendelton` selects by manifest name. Output can go elsewhere for export; move/copy the complete directory into `generated` to preview it.

The pipeline applies EXIF orientation, detects up to ten faces, chooses the largest only when its landmark bounding-box area is at least 1.8 times the runner-up, and rejects faces smaller than 100 source pixels on either axis or 10% of the image's short edge. No face, ambiguous faces, clipped landmarks, unreadable inputs, missing models, and incompatible output directories give actionable errors and exit code 2. It refuses to overwrite an unrelated nonempty directory. Rebuilding an existing V1 package updates its generated files.

The square working image uses proportional Lanczos resizing and transparent padding. There is no crop, face beautification, recoloring, inpainting, or synthesized content. `contentRect` lets the viewer frame the original photograph without its transparent padding. The image is resampled, so "preserved appearance" means unchanged source content and style, not original JPEG byte identity. Neutral rendering applies zero mesh displacement and keeps UVs fixed.

## Output

```text
generated/ArthurPendelton/
  manifest.json
  rig.json
  landmarks.json
  source_normalized.png
  textures/
    portrait.png
  meshes/
    face.json
  debug/
    debug_landmarks.png
    debug_mesh.png
```

The manifest records relative asset paths, source/model hashes, file checksums, source quality measurements, image/content dimensions, versions, and known limitations. Copying this directory is sufficient to distribute a puppet to the viewer; MediaPipe is not needed at runtime.

All XY coordinates and UVs use the normalized square image, with top-left origin, X rightward and Y downward. Landmark Z is MediaPipe relative depth scaled like X, not a measured 3D coordinate. Semantic landmark groups include contour, jaw, nose, brows, inner/outer mouth, upper/lower lids, and optional irises. Mesh vertex order is independent of landmark IDs; use `landmarkVertexIndices` to map them. The Delaunay mesh covers the face plus surrounding photographic support, with pinned outer edges. All triangles have positive signed area.

## Architecture and rig contract

| Module | Responsibility |
| --- | --- |
| `pipeline/landmarks.py` | CPU MediaPipe analysis, dominant-face selection, semantic groups, quality gates |
| `pipeline/normalize.py` | Image reading, EXIF orientation, square normalization, coordinate transform |
| `pipeline/mesh.py` | Landmark/support vertices, deduplication, deterministic Delaunay triangles, UVs |
| `pipeline/rig.py` | Portrait-independent fitting of displacement fields and eye/mouth controls |
| `pipeline/serialize.py` | PNG/debug assets, versioned JSON, provenance and checksums |
| `build.py` | CLI orchestration and staging before publishing files |
| `NoirRig.ts` | Shared parameter contract, clamping, neutral values, package types |
| `MeshDeformer.ts` | Pure CPU geometry updates, independent gaze attenuation, foldover protection |
| `NoirPuppet.ts` | Asset loading, PixiJS/WebGL rendering, resize/cleanup, mesh overlay |
| `animation.ts` | Procedural speech envelope, blink timing envelope, subtle idle motion |

| Parameters | Range | Neutral | Meaning |
| --- | --- | --- | --- |
| `headX`, `headY`, `headRoll` | -1…1 | 0 | Screen-space horizontal/vertical warp, roll |
| `eyeX`, `eyeY` | -1…1 | 0 | Small iris-centered gaze warp |
| `eyeLOpen`, `eyeROpen` | 0…1 | 1 | Independent lids: 0 closed, 1 source aperture |
| `browL`, `browR` | -1…1 | 0 | Positive raises the brow |
| `mouthOpen` | 0…1 | 0 | Upper lip up, lower lip down, subtle jaw displacement |
| `mouthWidth` | -1…1 | 0 | Positive widens the mouth |
| `breathe` | 0…1 | 0 | Small upward torso displacement |
| `bodySway` | -1…1 | 0 | Small horizontal torso displacement |

Positive X is screen-right; positive Y is screen-down; positive roll is clockwise. Gaze is relative to the photographed gaze, which is not necessarily straight ahead.

The rig stores normalized displacement fields for every mesh vertex. Eye-open fields represent **closure**, and runtime uses `1-eyeOpen`. Eyelid vertices and enclosed iris vertices approach a shared, tilted eye centerline; surrounding skin follows with a taper. This is not whole-eye vertical scaling. Closing an eye suppresses gaze only on that eye. The surviving approximately 3% aperture avoids zero-area triangles; the triangle guard may retain slightly more aperture.

Mouth fields are fitted from detected lip surfaces, the inner-mouth seam and jaw; adjacent vertices follow distance-weighted falloff. There is no mouth cavity or added teeth. Head X/Y are intentionally conservative 2D illusions, not calibrated yaw/pitch angles or 3D rotations. Each head axis remains below 8 pixels of displacement on a 2048 canvas. Roll is nominally capped at 1.2 degrees before falloff. Idle drives much smaller values.

The runtime computes signed triangle area along the neutral-to-requested deformation and scales the combined motion if necessary to prevent folding. The viewer shows the applied percentage. Individual or combined controls can therefore produce less motion at an extreme; sliders show requested values. Every frame is recomputed from rest, preventing drift.

## Verification

```powershell
.\.venv\Scripts\python.exe -m pytest -q
npm test
npm run build
npm run test:browser
```

Build Arthur before running the integration tests. Browser tests use installed Google Chrome, render with software WebGL for reproducibility, and save screenshots under `test-results/`. They reuse a running viewer or start one. The Python test temp directory is `.pytest-tmp` inside this workspace. `npm run build` produces a static, offline-capable bundle in `dist/`, including generated packages. Serve that directory over local HTTP rather than opening `index.html` as a file URL.

Tests cover invalid input, no face, dominant/ambiguous/small faces, exact normalization composition, a mirrored portrait through the actual detector/fitter, deterministic mesh generation, file checksums, neutral return, all rig parameters, eyelid independence, upper/lower lip direction, jaw motion, pinned edges, head limits, corrupted assets, 200 combined-control samples, animation bounds, browser controls, local-only requests, error states, and mobile overflow.

Read [the visual review and Milestone 2 plan](docs/NOIR_PUPPET_V1_REVIEW.md) before judging this as a finished talking character.

Upstream implementation references: [MediaPipe Face Landmarker Python guide](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/python), [Google's Face Landmarker model bundle](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task), and [PixiJS v8 mesh guide](https://pixijs.com/8.x/guides/components/scene-objects/mesh).
