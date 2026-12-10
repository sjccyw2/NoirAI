# Stage 1 brief: setup and trick for one new Five Liars case

You are a designer of golden-age detective puzzles working for the lead author of **Five Liars**,
a voice-first detective game (repo: /home/user/NoirAI). The player is a detective who arrives after
a death, reads a short briefing and a handful of exhibits, walks the scene, questions five suspects
aloud (each is played by a model that lies according to a private playbook and gives up a secret
when the right fact is put to it), and then names the killer and says how and why at a gathering.

Your job now is **only stage 1**: the setup and the trick for ONE setting (named in your task).
Do not write a backbone. Do not edit anything except the one proposal file your task names.
Never commit or push.

## Read first (in this order, and no more than this)

1. `/home/user/NoirAI/drafts/NEXT-FIVE.md`: the owner's instructions. Stage 1 is the paragraph
   "The setup and the trick". Read "The five settings" and the paragraph after it too.
2. `/home/user/NoirAI/drafts/backbones/README.md`: the seven rules every case follows.
3. The **Truth**, **Trick**, **proofs** and **false trails** sections (the top ~50 lines only) of
   `/home/user/NoirAI/drafts/case15/backbone.md`, `case16/backbone.md`, `case17/backbone.md` and
   `case18/backbone.md`. These four are the standard of trick you must reach or beat. Notice what
   they have in common: each rests on ONE plain fact that is native to the place (an hour that is
   repeated when a ship flies west; naked, a man of rank looks like a slave; a cipher machine never
   prints the key pressed; a microphone sewn into a jacket), the fact is either common knowledge or
   fairly given, and once seen it turns the whole case over.

## The eighteen cases that exist (do not come near any of them)

| # | Setting | Death | Killer | Shape / trick |
|---|---------|-------|--------|---------------|
| 1 | Luxury train, London 1885 | cyanide | personal physician | who had access |
| 2 | Cyberpunk Tokyo penthouse 2099 | neural overload, locked room | android butler | locked room |
| 3 | Harlem speakeasy dressing room 1924 | strangled | pianist | who was alone with victim |
| 4 | Space station 2150 | spaced through airlock | executive officer | access logs |
| 5 | Tuscan wine cellar 2024 | shot | uncle | family motive |
| 6 | Paris Opera 1890 | soprano poisoned ON STAGE via throat spray | understudy | poison prepared beforehand |
| 7 | Self-driving car, San Francisco 2024 | suffocated in sealed car | co-founder | tech lock |
| 8 | Deadwood saloon poker room 1870 | shot in the back | lawman | who was in the room |
| 9 | Antarctic station 2040 | frozen outside airlock | biologist | isolation |
| 10 | Kyoto tea house 1600 | poisoned matcha | tea master | poison |
| 11 | Hong Kong restaurant VIP room 1988 (in Cantonese) | throat cut in a blackout | right-hand man | blackout |
| 12 | Beijing courtyard house 2024 (in Mandarin) | blunt instrument, snowed-in locked study | favourite pupil | locked room, forgery |
| 13 | SF tech startup 2025 | poisoned CEO | executive assistant | poison, corporate |
| 14 | Venice masked ball 1756 | poison on the button of a mask held in the teeth | husband | impossible poisoning in public view |
| 15 | Airship over Atlantic 1936 | stabbed | stranger with old grievance | the hour from 1 to 2 happened twice (clocks set back) |
| 16 | Pompeii bathhouse AD 79 | drowned in hot plunge | political rival | naked, a gentleman passes as a slave; nobody counted him |
| 17 | Codebreaking hut 1943 | poker | junior colleague (grief) | forged dying message typed on the wrong machine |
| 18 | New Orleans TV cooking show 2026 | stabbed | ex-wife / business partner | recorded alibi: the microphone stayed in the jacket on her chair |

Overused across the eighteen: "who was alone with the victim in the window", poison, a trusted
subordinate as killer, a log or record that gives a false alibi, a falsified time of death.
Avoid all of these unless your idea is plainly better than anything without them.

Stock devices that are banned outright: melting ice, a twin or double, a hidden passage, a
recording played to fake a voice or presence, a stopped/altered clock or watch, a dying message
misread, poison in a shared drink with a switched glass, hypnosis, an animal, a mirror trick
explaining a vanishing, "the detective/narrator did it", a faked death that later becomes real,
the victim's own suicide staged as murder for revenge.

## What the engine can and cannot do (design inside this)

- Exactly five suspects, one killer, no accomplice who knows it is murder. (An innocent may have
  helped unknowingly, or tampered with the scene for their own reasons.)
- The killer's guarded *secret* is never the crime itself: it is something else they hide, which,
  once out, moves the player closer. The killer never confesses in questioning.
- An innocent lies only for a reason of their own, and tells the truth once their secret is out.
  (A sincerely mistaken witness who goes on being wrong is not supported today. If your best idea
  needs one, say exactly what it would need, and also say how the case could work without it, e.g.
  by putting the mistaken account in an exhibit, or in a non-suspect's statement.)
- Evidence reaches the player as: a 200-word briefing; 6 to 10 short exhibits (objects found,
  documents, a doctor's note, brief statements of non-suspect witnesses); a scene (one or two
  rooms) whose objects can be tapped; and what the five say. Non-suspects exist only as exhibit
  statements. There is no forensics lab beyond what the era would give a detective on the night.
- Each exhibit is useful but does not point at one person on its own.
- "How" must be sayable in one sentence at the gathering, and "why" in another.
- The detective arrives after the fact; the circle is closed (say what closes it).
- Original work only: no real people, no existing fictional characters, cases, plots or tricks
  lifted from published mysteries. If your trick resembles a known story's, say so and drop it.
- Nothing graphic: these are cosy puzzles. No sexual violence, no harm to children.

## What makes a trick good enough (the gate you must pass)

1. **Native.** It grows out of something particular to this place, trade or night. Moved to
   another setting it would not work.
2. **One plain fact.** The whole reversal rests on one fact that a clever player either knows from
   ordinary life or is fairly handed, in passing, among the exhibits or first accounts. Not expert
   knowledge sprung at the end. Say what the fact is and exactly how the player meets it.
3. **Sayable.** One sentence, aloud. Write that sentence.
4. **"Of course", not "how was I to know".** The obvious reading of the evidence must be really
   tempting, and really wrong, and the true reading must explain every exhibit better.
5. **Airtight in principle.** One solution: you can say, for each of the four innocents, for an
   outsider, for accident and for suicide, what kind of evidence closes that door. The proof must
   not rest on the killer's slip alone, nor on one uncorroborated witness.
6. **People act for reasons.** The killing, each step of the trick, and each step of the cover
   make sense for THAT killer, at THAT moment, knowing only what they knew. So does everything the
   victim does. If the trick needs someone to do an odd thing, the setting must make it their
   ordinary habit or duty. Say whether the killing was planned or not, and why the trick was
   available to them without luck.
7. **Not stock, not a repeat** of the eighteen or of the banned list, and not the first idea any
   mystery reader would have for this setting. Name the nearest stock device and say why yours is
   different.

## What to deliver

Write ONE markdown file at the path your task names. Use web search where a historical or
technical fact carries weight: check it, and give the source in a line. In the file:

**Three candidate cases, genuinely different from one another** (different trick, different
killer, at least two different puzzle shapes; your task names the shape the lead author would
like at least one of them to have). Spend real time inventing before you write: come up with at
least eight raw ideas, kill the weak ones yourself, and only write up the three that survive.
For each candidate:

- **Working title**, place, date, difficulty.
- **Truth**: one sentence (who killed whom, and why).
- **Trick**: one sentence (why the obvious reading is wrong), then the "how" sentence the player
  would say at the gathering.
- **Shape**: which puzzle shape it is.
- **The one fact** it rests on; why it is true (source if historical or technical); and how the
  player fairly meets it.
- **The obvious reading**: what everyone believes at the start, and why it is tempting.
- **The five suspects**: one or two lines each: who they are to the victim, what they want,
  what they hide (and for the killer, the secret that is not the crime), and who is the false
  trail and why. Say who the killer is and what kind of killer (planned or not; cold, desperate,
  loving, proud...).
- **Outline of the night**: ten or so timeline beats, with times, enough to show the mechanism
  works physically and that nobody acts without a reason.
- **The proof**: the three to five links of the chain, and for each, the exhibit or the person's
  statement it would rest on. Then, in one line each, what clears each innocent, an outsider,
  accident, suicide.
- **Why it is not stock**: nearest known device; how this differs.
- **Honest weaknesses**: where it could break, what you could not close, what the engine might
  struggle with, what history you bent.

Then, at the end of the file:

- **Your ranking** of the three with reasons, and
- **A hostile reading of your top pick**: spend real effort attacking it as a sceptical mystery
  reader and as a logician (second solutions; a simpler way the killer could have done it; a
  reason the trick would not fool the people in the story; a step no sane person would take).
  Report what the attack found and how you changed the candidate in answer, or that you could not.

Plain English, no padding, about 1,800 to 3,000 words in all. Your final message back to the lead
author should be a five-line summary: the three titles with their one-sentence tricks, and which
you recommend. The file is the deliverable.
