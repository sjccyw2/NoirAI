# Prompt: the next five cases (Cases 19–23)

Paste everything below the line into a new session opened on this repository.

---

You are going to design, build and publish five new cases for **Five Liars**, the voice-first
detective game in this repository, working with me, its owner. Eighteen cases exist. The last
five (Cases 14–18) were made by the process described here, and everything they taught is written
down in the repository, so start by reading rather than by inventing:

- `README.md`: what the game is and how its parts fit.
- `drafts/BUILD.md`: how a drafted case becomes a playable one. Who knows what in the game, the
  case file's fields, the art, fair play, the builders and their order, and the rule on how much
  text a case may carry. It is the brief every builder works from.
- `drafts/case14` … `drafts/case18`: five finished designs to use as models. Each has a ruling
  `backbone.md`, the public brief and exhibits (`briefs/`), what each suspect privately knows and
  what they say (`perspectives/`), the rounds of testing the design went through (`tests/`), and
  build notes (`build/`).
- `worker/src/cases/case_014.ts` … `case_018.ts`: the same five as built, trimmed and audited,
  with their character studies. `case_005.ts` shows the length and plainness of an original case.

## What I am asking for

Five original cases, numbered 19 to 23, each in a setting and with a puzzle unlike any of the
eighteen. The standard is a golden-age detective story a clever player can solve and is glad to
have solved: one elegant trick, a cast of people who behave like people, and logic with no hole
in it. The logic must be impeccable. If a case cannot be made airtight, say so and change the
case; do not paper over it.

Work on the cases **one at a time, in order**. Finish a case before starting the next, so that
your attention is never spread across two. Within a case, use parallel Opus subagents for the
work that can be done independently (the brief says where).

*Owner's instruction, 9 December 2026:* the suspects (stage 3: the briefs and the perspectives of
every suspect and victim) are written for all five cases in parallel by Opus subagents. The
cases themselves are still built one at a time, in order, from stage 4 on, with the lead as
orchestrator and gatekeeper.

## The order of work for each case

Do not skip ahead. Each stage rests on the one before, and a mistake in an early stage is cheap
to fix there and expensive later.

**1. The setup and the trick.** Before anything else, state in one sentence each: the truth
(who killed whom, and why) and the trick (why the obvious reading of the evidence is wrong).
The trick should be simple enough to say aloud at the gathering in a sentence, and it should not
be a stock device. Melting ice, a twin, a hidden passage, a recording played to fake a voice: a
reader of detective stories has met these and will feel cheated or bored. Look for a trick that
grows out of something particular to the setting, that the player could in principle work out
from ordinary knowledge, and that makes them say "of course" rather than "how was I to know".
Bring me the setup and the trick for all five before you go further, with two alternatives for
any you are not sure of. I decide.

**2. The backbone: the sacred timeline, the facts, the motives.** Write `drafts/caseNN/backbone.md`
in the form of the existing ones: the truth; the trick; the false trails; the ground rules of the
place; the people (the victim and five suspects: what each wants, what each fears, and what each
cannot help); the sacred timeline, minute by minute, with where everyone is and what each could
see or hear from there; what the detective is told and what the suspects are told; the exhibits;
the solution chain, step by step, each step resting on a named exhibit or on what a named person
says; the elimination, showing for each innocent why they cannot have done it; the limits you
accept; the liberties you took with history. Three rules govern it:

- *One truth.* Every fact has one version, and the timeline is its only source. A suspect's lie
  is a lie about that truth, never a second truth.
- *People act for reasons.* The victim and every suspect act in their own interest as they see
  it. Someone may act against their interest only because of who they are (temper, fear, pride,
  love, illness, a slow mind), and the backbone must say which. Nobody does anything, including
  each step of the killing and of covering it, because the plot needs it.
- *Exactly one solution.* The evidence must close every other door: for each innocent, and for
  an outsider, an accident and a suicide.

Bring me the backbone. My decisions go in a final section, "Decided by the owner", which
overrides everything above it.

With the backbone, **propose the case's art style** (BUILD.md, "The look of the case"). I like
the cases to look different from one another, Conan included: an oil painting, an inked comic, a
poster, a print of the period. A photograph is allowed and is sometimes best, but it is a choice,
and no more than two cases in a batch of five. Say why the style suits the place and year, show
me one sample portrait in it, and I decide.

**Names.** No person in a new case, on stage or off, takes a name from an earlier case or from
another new case: not the full name, and not the surname or the first name of a suspect or a
victim elsewhere. Check the backbone's cast against every earlier case before the perspectives are
written, and run `game/scripts/names.ts` on the built case file; the same full name twice is an
error. (Case 20's victim was first named after Case 1's killer, and nobody caught it until the
case was built.)

**3. The perspectives.** With the backbone settled, give one Opus subagent to each of the five
suspects and one to the victim. Each is given the timeline and only its own person's vantage
point, so that no one's knowledge leaks into another's. Each writes what that person privately
knows, thinks of the victim and of each of the others, could plausibly have seen and heard, wants
hidden, and says: the first account, what they give when pressed, what breaks them, and what
they give once broken. The victim's is the story of their last day from the inside. Then test
the design before building anything: a blind solver, given only what a player would be given,
tries to solve it and says where they were stuck or could guess; an adversary, given everything,
hunts for a second solution, a contradiction, or a person acting without a reason. Repeat until
both come back clean, and keep each round in `drafts/caseNN/tests/`.

**4. The build.** Follow `drafts/BUILD.md` exactly: the case file, the cast and their voices, the
opening and closing comics, the scene and its close-ups, then a verifier who only reports and a
play-tester who questions the real models. Apply what they find and test each fix again. Every
picture is in the case's chosen art style. When the pictures are all made, a **picture auditor**
who made none of them looks at every one (BUILD.md, "Picture auditor"): nothing weird (hands,
feet, bodies, objects, the physics of the room) and nothing that gives a secret away before the
ending. Pictures marked for remaking are remade and looked at again before you bring me the case.

When you bring me the built case, bring with it the **length table**: the case's row from
`game/scripts/words.ts` beside the medians for Cases 1 to 13 and Cases 14 to 18, for everything
the player reads or hears. New cases have run long every time; I want to see by how much.

**5. The trim.** A finished case is always too long. Cut what the player reads and hears (the
briefing and the exhibits first, then the admissions, what Conan says of things in the room, the
secrets printed in the notes and the ending) to the limits in BUILD.md's section "How much text:
write sparse", and show me the length table again after the cut. Real
crimes give a detective sparse information, and much of the pleasure is in bridging the gaps
oneself: state what was found, do not explain it, do not draw the inference, and give enough
that a careful player can bridge each gap and no more. Character belongs in how a suspect
talks, not in text shown to the player. Facts that only shut out far-fetched alternatives go
where Conan can give them when asked. Then audit the cut against the three rules above, and
check with the real models that Conan, asked cold what to do next, still opens on the suspect
the design intends and does not hand over the trick. Where he would, give the case a partner
question (`partnerQuestion`), as Cases 15, 17 and 18 have.

**6. The study and the publishing.** Write the case's character study for the wiki (the `study`
fields; Cases 14–18 are the models), have a second reader check it against the case, stamp it, run
every check and test the brief names, rebuild `play/` and the wiki, and commit. The briefs are
`drafts/proposals/briefs/stage6-study-brief.md` and `stage6b-study-review-brief.md`.

## The five settings

These are my leftover ideas from last time and one new one. They are starting points; propose a
better trick or a better setting where you see one, and avoid any setting close to the eighteen
that exist (list them from the case files before you begin).

1. **An imperial examination compound, Qing dynasty.** Thousands are sealed inside for three days
   and the chief examiner is dead. Scripts are recopied in red ink so that no examiner can know a
   candidate's hand. Could be in Mandarin, like Cases 11 and 12; ask me.
2. **A travelling magic show, 1934.** A death on stage before eight hundred witnesses. Every
   performer lies to protect how an illusion is done, so solving the murder means exposing a trick.
3. **A seaside retirement village, 2025.** A gentle comedy. Five sincere, contradictory memories,
   and the medication rounds are the only reliable clock.
4. **Havana, New Year's Eve 1958.** A casino hotel on the night the government falls. Gunfire in
   the streets at midnight; a thief robbing the cage found the body first and moved it.
5. **A newspaper on election night, 1960s.** The building works to the deadlines of its editions,
   and each edition is a dated record of what was known when it went to press.

Across the five, vary the shape of the puzzle and the kind of killer. The eighteen lean on "who
was alone with the victim in the window", on poison, and on a trusted subordinate as killer.
Cases 14–18 used: a poison carried on something held in public view; an hour that happened
twice; a time of death falsified by heat, with an impersonation; a dying message made on another
machine; and a microphone that stayed where its wearer did not. Do not reuse those. Shapes not
yet used at all include the wrong victim, two crimes overlapping, a false confession, a death in
full public view, and the person who found the body. One of them, the honest but mistaken
witness, would need a new kind of suspect in the engine (today an innocent lies only for a
reason and stops once caught); if a case wants it, tell me what the engine would need first.

## How we work together

- Stop and bring me your work at three points in each case: the setup and trick, the finished
  backbone (with the proposed art style and a sample), and the built case before it is trimmed
  (with the picture audit and the length table). Between those points, do not wait for me.
- Tell me plainly what failed, what you could not close, and what you are unsure of. A reported
  weakness is worth more to me than a confident summary.
- When a test with the real models disagrees with your reading of the case file, the test is
  right about what the player will meet.

## Constraints

- Original work only: no real people, no existing fictional characters or cases.
- Develop on the branch you are given, commit and push as you go, and open no pull request and
  deploy nothing unless I ask.
- Picture and voice generation cost money. Keep to the per-builder picture limits in BUILD.md,
  read `game/scripts/ledger.ts` after each case, and tell me the running total.
- Subagents never commit or push, and each edits only the files its brief names.
