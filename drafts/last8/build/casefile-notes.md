# Mine (last_8): case-file notes

Built into `worker/src/cases/last_8.ts` from, in order of authority, `build/rulings.md` (including "The room as
painted"), `ending.md`, `briefs/public.md`, `backbone.md`, the five perspectives and `build/looks.md`.

## Word table (`cd game && npx tsx scripts/words.ts last_8`) against BUILD.md

| What | last_8 | BUILD.md limit | |
|---|---|---|---|
| `briefing` | 196 | 200 | ok |
| `exhibits` (all) | 635 | 500; a document puzzle 700 (public.md: about 630) | ok as a document puzzle |
| `longest` exhibit | 150 (exhibit 0, Greco's note) | 200 | ok |
| `opening` (captions and says) / says alone | 179 / 148 | says 90 to 150 (check-case) | ok |
| `extras` (all, 14) | 282 | 25 words each | longest 25 |
| `admit` (five admissions) | 636 | 150 each | Assunta 150, Rino 146, Lo Russo 140 (version B 145), Lucia 132, Conan 68 |
| `notes` (five secrets) | 172 | 40 each | Assunta 40, Rino 38, Lucia 27, Lo Russo 29, Conan 38 |
| `ending` (comic and reveals) | 363 | 150 for the comic, 40 each reveal | comic 150; reveals 38, 37, 40, 37, 39 |
| hotspot lines | 17 to 22 | 22 | ok |
| greeting | 23 | 25 | ok |
| `file` | 831 | | |
| `all` | 2,611 | | |

The epilogue is 349 words by the game's count (ending.md says 343); it has no limit. Suspect descriptions run
50 to 70 words against BUILD.md's "about 35": each carries the looks.md details the case uses as evidence (Assunta's
keys, Conan's lent cardigan and the raincoat taken), and none is shown to the player.

## Decisions no draft settled

- **Imma's guide fields.** `persona` (first sentence is the gathering's guide line), `manner` and `people` are
  mine, built from the backbone's "The guide" and public.md. None says "boss", none says who drinks the cup, where
  Assunta was, or what the glass was for. `people` says Rino once asked to buy her flat (his own harmless line).
- **Tags** written in last_1's form: `#LockedDoor`, `#TheManInTheCoat`, `#ThePartnerOnTheList`.
- **`timeOfDeath`** gives the band's 6:41 and 6:47, which exhibit 1 prints.
- **`counts`** for Assunta, Rino, Lucia and Lo Russo (the brief asked for Assunta's "spare at 7:44", Rino's
  "number nine" and Lucia's "lost in 2024"; Lo Russo's comes from the brackets in his secret). The bracketed
  "not secret" notes in the drafted secrets moved into `counts`, so each `secret` opens on the hidden thing.
- **`secretKeywords`** for Assunta: the draft's `cup`, `two turns`, `the spare` are harmless true answers, so I used
  `bakery`, `Via Vergini`, `half past six`, `ten to seven`, `blue work jacket`, `the cup`.
- **`postGameReveal`** for Assunta, Rino, Lucia and Lo Russo are mine (Conan's is conan.md's).
- **Wronged lines.** The engine says `wronged` in every case, broken or not. Assunta's and Rino's "secret still kept"
  lines are used, because their other lines give away the bakery and the guests to a room that may not have them.
  Lucia's has one line only; it gives nothing that is not public.
- **New fixed lines the rulings call for** (wording mine where no draft gave it): Rino on "the log has nothing at
  twenty to eight" (his own "toy" line, so he invents no open gate), on the second case ("Just inside the gate. I
  didn't go out again; the log would have me twice."), on the calendar, and on why the inspector missed it (the
  statements came before the log). Lucia on why a lost fob opens the office (the councillor's fob). Assunta, Rino
  and Lucia: "he went out after the geometra" on Thursday, and nothing more (Lo Russo 8). Assunta: "Mine. I locked
  it as I found it, at five to seven." for the two turns at 7:44 after her break (Assunta 4).
- **Timeline.** 58 events. `all` carries only the house, the lock, the cup custom, San Gennaro and Conan's going in
  2016. The fobs, ring, works and Thursday are given to the four who live or work in the house; Conan has them in
  his own commissariato event, "from the inspector and from his mother, today". Imma, the baker and the inspector
  are never witness ids. Details taken from looks.md: Conan takes a second cup from the dresser; he wears a lent
  cardigan at the commissariato. Lo Russo's 6:55 event is his own (Lo Russo 3).
- **Casting.** Accent: "Speak fluent English with a Neapolitan Italian accent of today: warm and plain, never a
  caricature." Pool is case 16's Italian pool; partner `meridian`, as last_1. Voices reused (all distinct in the
  case): Assunta = case 16 s_002; Rino = case 14 s_004; Lucia = case 14 s_003; Lo Russo = case 14 s_001; Imma
  (`host`) = last_1's Imma (case 5 s_003); Conan `same: 'partner'`. Rows added to `drafts/proposals/voices-reused.md`.

## Departures from a draft, and why

1. **Cold open, two cuts (public.md):** "as every year," (panel 2) and "Five to question." at the head of panel 6's
   say (the caption already says it). public.md counts 154 words; check-case allows 150. Now 148.
2. **Closing comic, panel 5 (ending.md):** "He locked the door behind him, two turns..." loses "behind him".
   ending.md counts 148; check-case counts 152 (it counts "6:12 a.m."-style tokens and the quotations differently)
   and allows 150. Now 150. Nothing of the sense is lost.
3. **Exhibit 0 (public.md):** "reported missing from this address on 19 September 2016." became "on 19 September
   2016 reported missing from this address." The epilogue's caption "September 2016." was a substring of the
   exhibit, and `gen.ts` refuses any ending caption found in public text. Same words, reordered.
4. **Imma's grille extra (public.md):** 27 words against the 25 limit; now "Iron on every window; my son called
   down through that one. The police searched the flat and the lane: no key, no ring, no weapon." ("under it" cut.)
5. **Reveals and Conan's secret trimmed to 40:** Assunta's loses "in the kitchen"; Rino's "at five to seven";
   Conan's conan.md secret (55 words) becomes 38, with "at 6:41" for "when the man was struck".
6. **Conan (rulings over conan.md):** gathering line "It is the first answer, boss. It always is."; wronged
   "every single time" (ending.md); "When I lived here, one, boss. Always." without "It is her door; she will tell
   you today's."; his "never says" list loses "that the 2016 cup was the monk's, his mother's prayer" (it says how
   he came: ruling 5); "I have that from the inspector, boss. I was not here." added, and his "does not know"
   allows the fobs, ring and works as told by the inspector (ruling 4). Description: the lent charcoal cardigan,
   the raincoat kept by the police (ruling 4, looks.md), not conan.md's raincoat.
7. **Lo Russo:** Retreat 1 says "From the third floor" (ruling 1). Retreat 3's condition is ruling 4's (the
   administrator's own hand at 6:12; the wet coat or the rain may support it; the bare entry gets "The log gives a
   number"), not lorusso.md's three-piece condition. Conan's word never forces Retreat 1 (Conan 6). "When the
   inspector has her paper..." answers any request to look, at every position (ruling 7). Description per looks.md
   (green pullover), not lorusso.md's blue jacket, which is the closing comic's alone.
8. **Assunta's first account:** her note says it "always ends" with the spare and the two turns, but the drafted
   words end "Madonna." The playbook says it "always contains, in that same answer" them, and keeps the words.
9. **Lucia's tie to Conan:** ruling 5's "photograph on the sideboard" is kept in her words; looks.md and Imma's new
   extra call the piece of furniture a dresser. Same photograph.
10. **commonKnowledge** gains "The office door opens only to the administrator's fob and the owners' councillor's."
    (Lucia 2).
11. **Scene** uses "The room as painted": hotspots lock 31/4, hook 44/21, floor 8/-50, tell-tales -106/44, cup
    -27/-22, printout -73/-52; start -40/-15; close-ups `scene/clue-<exhibit+1>.png`; Imma's two extras added (the
    photograph on the dresser; the niche with the red glass). `scene-art.ts check` drew every marker on its object.

## Contradictions found in the drafts, and how they were resolved

- Word counts in public.md (opening 154) and ending.md (comic 148) do not match check-case's own count or limit:
  trimmed as in departures 1 and 2.
- ending.md's epilogue caption is a substring of public.md's exhibit 0: departure 3.
- public.md's grille extra breaks its own 25-word limit: departure 4.
- Assunta's first-account note against its words: departure 8.
- conan.md against rulings Conan 1, 4, 5 and 7, and lorusso.md against Lo Russo 1 and 4: rulings applied.
- Backbone's Imma leaves at 5:40, public text "before six": consistent; public fields say "before six", Lo Russo's
  private event has 5:40.
- The dead man's telephone ("nothing to or from Lo Russo since March") is in the background story only, by
  public.md; Lo Russo keeps his fixed answer to it, in case the player raises it.

## Standard prompts against the playbooks

What `prompts.ts` tells every suspect's director, and where each playbook overrides it.

- **Earned rule 1 (the substance stated).** Each playbook names its own break in substance and gives example
  phrasings, so rule 1 and the playbook agree.
- **Earned rules 2 and 3 (evidence against the cover story; a contradiction pressed twice).** The risk is that a
  director opens a secret on the wrong lever (Assunta on the baker alone, Rino on the bare fob number, Lucia on
  "lost in 2024"). Each innocent playbook lists those as near misses with fixed holding lines, and the prompt
  introduces the playbook as "more exact than the general rules". For Lo Russo every retreat says "General rules
  never move it", and his secret says "general rules 2 and 3 never earn it". Conan's block opens "THESE RULES COME
  BEFORE EVERY OTHER RULE YOU ARE GIVEN" and says rules 2 and 3 never earn his secret. Some risk remains for the
  innocents: their playbooks do not carry an explicit "general rules never earn it" sentence, as last_1's did not.
- **The slip rule ("give one small, involuntary slip").** Every playbook says "makes no slips beyond those written
  here". Rino's three true slips are written out. Lo Russo's Risk 1 sentence forbids kitchen slips before Retreat 3.
- **"A lie is allowed only where the cover story or the secret requires it."** Rino's "with my fob, like every day"
  is a lie the log exposes, and his playbook says so, so the model does not dress it up with an invented open gate.
  Conan's block forbids any lie.
- **Revealed state: "answer truthfully from the ground truth, including what they saw and when".** For Conan this
  would give the how; his first rule shuts it ("before or after his admission"), and after the break allows only
  the clock and the fifteen minutes. For Lo Russo the killer's version ("Apart from the killing itself") would put
  him in the kitchen; "After his secret is out every staged answer about the morning still stands" covers it.
- **Killer clause (never confesses).** Matches his playbook. Lo Russo's terminal line is fixed.
- **The referee does not read the playbook.** So each `counts` field lists the harmless truths that must not open
  a secret. Conan's is the writer's note, word for word.
- **The gathering director does not read the playbook** (it reads `personality`, `timeline`, `secret`,
  `truthPayload`, `motive`). So these drafted gathering lines cannot be fixed from the case file: Lo Russo's
  "Show me the key in my hand, Detective...", his 14-word cold denial, and Assunta's "Leave him
  in his mother's kitchen"; Lo Russo's "I have told you what I did" when another is named. Conan's silence rests on
  one sentence in his `personality`. If the lead wants any of these fixed, the gathering prompt needs a field for
  them (an engine change, not made).
- **The voice actor** reads `description`, `personality`, `timeline` and `relationships` only. None says how Conan
  came. Lo Russo's personality leaves out "he double-locks everything", so the actor does not offer that clue;
  Lucia carries it.

## Rulings "Conan 8": the gathering's opening beat (corrected in the second pass)

Met by the engine. `prompts.ts` (the gathering's `open` task) now adds, for any `lastOf` case, "(never Conan
Christie, who says nothing until he is spoken to)", so the uneasy opening line is never his; the play-test drew 8
openings and none was Conan's. His `personality` line ("At the gathering he says nothing unless he is named") stays
as a second guard. The killer now has a fixed `confession` field, and the gathering director gives it word for
word when Lo Russo breaks; last_8.ts carries lorusso.md's 38 words there (ruling 9), so the engine no longer writes
its own from `postGameReveal`.

## Second pass (verifier and play-test)

Applied to `worker/src/cases/last_8.ts` only, in the verifier's words unless the rulings' second-pass section amends them.

- M1: done. "The morning" split: courtyard statements, search and log for s_001, s_002, s_004; the calendar and the guests at nine for s_002 alone.
- M2: done. The 6:12 hand before Retreat 2 now gets "The log gives a number, Detective, not a hand. Whose hand ... I was in my bed."
- M3: changed, per ruling 1. Position 2: "Did he know Ettore was in her flat" is "No." (secret hidden) or "I knew he meant to be. I would not go, and I did not go to look." (secret out); "When I used it I did not know where he was." became "I did not know he was dead." Retreat 3: after Retreat 2, the Friday-ring question (three example phrasings) forces it, version A or B by the secret. Before Retreat 2: the verifier's holding line with the secret out, and "Ettore carried his ring, Detective. What he did with it this morning is the inspector's question." with it hidden (my line: the ruling gives none for that state). "He names no other key, no other copy and no open door, ever."
- S1: done, all four places (hook line, persona, 8:40, 8:10).
- S2: done. `truthPayload` is the neutral 131 words; the playbook keeps versions A and B whole.
- S3: done. The other way out forces Retreat 3 after Retreat 2; before it, "The log gives a number, Detective, not a hand. I was in my bed."
- S4: done. S5: done, both lists. S6: done.
- S7: done, at the head of all three WHAT BREAKS sections.
- S8: done, in the playbook and the `personality`. His question labels ("Rino Amato:", "The surveyor, Lo Russo:") are the director's prompts, not his words, and stay.
- S9: done, both parts.
- S10: done, ending.md's new panel 3 and caption ("The other full morning."). check-case and the gen guard pass with them.
- W1: done, in the tester's words. W2: done, the tester's extra (23 words). W5: done, in Conan's `personality`.
- Notes accepted: 1 (briefing only; exhibit 0 keeps "on him"), 2 (exhibit 0 is now 154 words, exhibits 639), 6 ("which line he would strike" out of the two lists, and "which line" out of HE NEVER SAYS; "I find I like it this way" stays, as the ruling does not name it), 7 (also in HE NEVER SAYS: "any time of his own"), 9 (all three "sideboard"s), 11: done.
- Notes not taken, as ruled: 3, 4 (now met by the engine), 5 (Rino's two turns stay), 8, 10, 12 to 16.
- Checks: worker tsc clean, vitest 95/95; gen, game tsc clean; check-case "all checks passed"; words: briefing 194, exhibits 639, longest exhibit 154, longest admission 150, extras 306 (longest 25), all 2,624.
