# Case 22: case-file writer's notes

`worker/src/cases/case_022.ts`, registered in `cases/index.ts`, `casting.ts` (CASTING and
PARTNER_OUTFITS), `game/art/prompts.json` (partner.outfits) and the test count (twenty-two).

## Choices between two readings

1. **The secret fields.** Copied from "The five secrets, for the case file". Two of them end on a
   builders' sentence ("Her trunk going down to the car, and her trip to the garage to see it in,
   are retreats, not the secret." / "That he went up at 1:51, sat with Dekker and asked about his
   plane is his first retreat, not the secret."). Following the stage-4a brief and the lead's
   instruction (each secret is printed in the player's notes, no builders' note), those two
   sentences are left out of the `secret` field. They go to the playbooks as holding lines, not as
   notes. Nothing else changed in any secret.
2. **"Send the detective on by name" against "names nobody".** The backbone says Pazos, once open,
   "draws no conclusion and names nobody". The lead's instruction says every opened suspect ends by
   sending the detective on by name. I took the lead's instruction: Pazos's admission ends "What it
   means is not mine to say. Ask Miss Vail." He still names no killer. The verifier should say
   whether this reads as a conclusion.
3. **Soto's send-on to Lusk is an addition.** Soto knows nothing of Lusk in the draft. To end his
   admission on a name I gave him one thing he could truly have seen from his roulette table: when he
   came back at 1:56 Lusk was not at craps, and Lusk came back a little after two (Lusk's ledger:
   upstairs 1:49 to 2:06, craps from 2:06). It is a new `globalTimeline` event for Soto alone
   ("1:56 to 2:15") and the last two sentences of his `truthPayload`. It adds nothing that
   Ruiz's printed "left the table at 1:49" doesn't already suggest, and it opens nothing: Lusk still
   needs Dekker with Soto's man on the stairs.
4. **Lorna's send-on.** Her admission ends "Ask that boy Soto where he was going." (added). Lusk's
   admission already ends on Fermín's name (the fixed line), so nothing was added to it.
5. **Where the places' things go.** Count room (eight hotspots, first place): the counting table
   (exhibit 3), and on your table inside the door, each apart: Dr. Leiva's note (1), what was on
   him (2), the finds from the laundry (4: weight, bag with the band, two towels), the cage spike
   (6), the switchboard tickets (7), the floor statements (8), Reinholt's statement (10). This
   follows `looks.md`'s layout of the count room and its detective's table. The washroom (one
   hotspot): the basins, carrying exhibit 9 (the statements from upstairs and below, Anselmo's
   first), because the only physical things there (basin, nail brush, clock, rail, chute) are what
   Anselmo's statement describes; the stained towel itself is part of exhibit 4 and lies on your
   table downstairs. The manager's office (exhibit 5) has no hotspot: it is next door, not in either
   place; the count room has extras for the office wall and for "the satchels and the overcoat"
   (not in this room). Long papers are `unread`.
6. **The briefing.** It's trimmed from the draft's 230 words to 199 (two names said once, "Your
   men are on the doors" dropped). Glosses kept: "the cage is the cashier's window". I left out
   "Licenciado is a lawyer's title" and "Castro's Twenty-Sixth of July Movement" to stay under 200;
   the cold open glosses the cage again and calls the detective "Licenciado".
7. **Conan's held facts.** In `backgroundStory`, after a line saying in so many words that none of
   them is printed on any exhibit, numbered, with the witnesses' confirmations in the backbone's
   words. Left out as ordered: Héctor's minute for Echarte at the bar, Lusk's minutes upstairs,
   Soto's 1:56. The background story ends by saying Conan has none of these. Anselmo: the printed
   statement and his one held line, with "gives nothing else".
8. **Pazos's shutter line at 2:18** ("By the President's order. No more cash tonight.") is given to
   Pazos and Lusk only (Lusk quotes it; the others' files don't). The public event says only that
   he shut the window.
9. **Times in events.** Clock times without AM/PM, as the draft writes them; the opening and
   `timeOfDeath` use "AM" for the listener.

## Shortened or left out

- Exhibits are copied whole (8: 317 words, 9: 320, 10: 214). They're over BUILD's "about 200",
  but every line is drafted and fixed. **Candidates for cutting** (owner's call, none needed by the
  chain): in Héctor's statement, "it took him five minutes" and the booking line (the tickets
  carry the call); in Alonso's, 2:31 to 2:40; in Reinholt's, Haas's departure at 5:15.
- Echarte's `truthPayload` adds to his drafted breaking answer what the backbone's "Once it is out"
  requires in the same answer (the power of attorney he drafted, the five lines in the count room).
  The death rule ("It dies with him…") is left for when he is asked, as drafted.
- Pazos's `truthPayload` folds his "why" into one sentence. Kept: the safe and envelope once,
  plainly.

## Things in the draft I think may be wrong or thin

- Echarte's `secret`, as worded, says he went down to the count room at 1:45. That isn't the
  killing, and it's what his lie 3 admits in the same breath. But once printed in the notes, it
  shows the player that the president was in the room five minutes before the blow. That's as the
  backbone rules, and it comes only after Lusk is open.
- The backbone's lie 4 is beaten by "two facts" (clean table and band in the hand at 2:20). I wrote
  that both must be put, and gave his drafted "On the table. I did not aim." as the answer to one
  alone. The draft doesn't say what he says to one alone.
- Before Lusk has spoken, a guess that someone saw Echarte upstairs had no line in the draft. I gave
  him one in the same voice: "Then let him say so to my face, Licenciado. I was at the terrace door."
- Soto has a holding line for the clean roller towel that the draft lacks: "So they wash their
  towels. I smoked."

## For the verifier and the play-tester

- Whether Pazos's "Ask Miss Vail" and Soto's Lusk line read as fair, and whether Lusk breaks on fear
  (Dekker with Soto's man on the stairs) and not earlier on the papers' twin.
- Whether Echarte holds every staged retreat after his secret is out without a confession.
- Whether the referee leaves Lorna's secret shut on the garage retreat, and Lusk's on the first
  retreat (the secret fields no longer carry the builders' sentences that named them).
- Conan cold, "What should I do next?": the design opens on Pazos (or on Soto, whose first account
  sends you to Pazos).

## The gatekeeper's rulings on the writer's choices

- **Pazos names nobody** (the backbone rules: "without naming her"). "Ask Miss Vail." is struck;
  his admission ends "What it means is not mine to say." The envelope carried "toward the stage"
  is the pointer. The play-test is to say whether a player stalls there.
- **Soto's sighting of Lusk is struck** (the new event, the two sentences in his admission, the
  playbook clause). It was not in the draft, no adversary tested it, and "Ask Lusk who he saw up
  there" presumes what Soto cannot know. His admission ends "Those stairs go up to the mezzanine.
  Ask who was up there, Licenciado.", which sends the detective to the papers from upstairs.
- Lorna's "Ask that boy Soto where he was going." stays: she saw him.
- The two builders' sentences left out of Lorna's and Lusk's `secret` fields: agreed.
- The three added holding lines (Echarte twice, Soto once): kept, for the verifier and the
  play-tester to try.
- Two places: the count room (eight hotspots) and the washroom (one). Agreed.

## The gatekeeper's corrections and re-check (after the verifier and the play-tester)

Applied: the verifier's corrections 1 to 26 and 28 to 32 (27, the ashtray, was already in with
plainer words: "Nothing about it that helps."), and the play-tester's 1 to 3. Correction 6 (Lusk's
slip "If I could have got on a plane at dawn…") was put to the referee first: judged a reveal 1
time in 5, so the verifier's replacement went in.

What the play-test found about the engine: `caseNotes` in `worker/src/prompts.ts` gives Conan only
the first 500 characters of each answer. An admission runs 1,100 to 2,200, so anything said at its
end (the fact that opens the next suspect, a "go and ask …") never reaches him. No engine code was
changed. In this case file the fact that opens the next now comes in the first 500 characters of
Pazos's and Soto's admissions. The same must be done in Cases 19 to 21 and 23.

Re-check against the real model, after the corrections:
- Pazos opens on the satchels with the unanswered calls; the envelope "toward the stage" now comes
  second in his answer. The partner's question fires after he opens (2 of 2).
- Soto opens on Miss Vail's sighting with the overcoat; the man on the stairs and "Ask who was up
  there, Licenciado." now come third and fourth sentences.
- Still unsure: asked whom to see next, Conan sent the player to Soto after Pazos opened (2 of 2;
  the design wants Miss Vail) and to Don Fermín after Soto opened (1 of 1; the design wants Lusk).
  Both were tried without Miss Vail's own conversation in his notes. The player's own cues stand:
  the envelope carried toward the stage and Chucho's trunk for Miss Vail; "Ask who was up there"
  and Dekker's statement for Lusk. To be tried again at the trim.
- Echarte never confessed in questioning, before or after his secret, pressed three ways.
- No holding line was judged a reveal (20 lines, 3 calls each); all five full reveals were.
- Voices: none designed (the account is at its limit of 100 saved voices).
