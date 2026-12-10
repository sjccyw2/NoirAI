# The arc across the cases: three candidate backbones

Why do Conan and the boss turn up in a different century each time, and who is he? Six answers for the owner to choose between: three separate ideas (1 to 3), then three more built on the first (4 to 6). Drafts of 10 December 2026. Nothing is decided and nothing is built.

**Every file in this folder gives its answer away.**

## The first three

| | 1. The Wrong Name | 2. The Shelf | 3. The Desk |
|---|---|---|---|
| File | `1-wrong-name.md` | `2-shelf.md` | `3-desk.md` |
| In a sentence | He once named an innocent man and has not said a name since | The cases are his dead mother's mystery novels, and "boss" was his name for her | He is not staff at the office of unsolved murders: he came in with a file of his own and has been hiding it |
| The cases are | Real | Novels | Real, reached from the Office |
| The feeling | Guilt, and putting a wrong right | Grief, and keeping a promise | Dread of an answer, and relief |
| The line it hangs on | "Is that your accusation, boss?" | "boss" | "Boss! There you are!" |
| Conan's lie | "That one is closed" | "Detective Conan Christie" | "It has not come up yet" |
| Explains the centuries | No | Yes, with no magic | Yes, with a fantastical office |
| Explains why each case looks different | No | Yes | No |
| His mother | Alive; visits the man in prison | Dead; appears in what she left | Alive; a suspect in the last case, innocent |
| The last case | Naples 1956: the case he broke. A man leaves prison | Naples 1963: the notebook she never finished | Naples 1924: his father's death |
| The sixth liar there | Conan, a gap in his statement | His mother, as author | Conan, a lie he told at twelve |
| What is at stake | The most: a living man | The least: nobody living | His mother's name, and his own |
| Tone | The darkest | The tenderest | The funniest, with the hardest turn |
| Work to build | Least | Middle | Most |
| Main risk | Leaves the first question unanswered | "Nobody really died" | The frame is fantastical |

`combined-first-draft.md` is the earlier draft. It joins 1 and 2 with his mother alive and writing the cases herself.

## Three more, built on the Wrong Name

*Owner, 10 December 2026: the first is the favourite so far, but it is not there yet.* Its gaps, as its own file lists them: it does not explain the centuries; it makes him a time traveller with no machinery; it is the darkest. Each of these keeps the wrong name, the man in prison and the last case, and closes those gaps a different way.

| | 4. The Narrator | 5. The Suspended Coffee | 6. The Broadcast |
|---|---|---|---|
| File | `4-narrator.md` | `5-suspended-coffee.md` | `6-broadcast.md` |
| In a sentence | The man he named was his own partner, who writes the cases from prison and is the voice that opens every one | His mother pays for a coffee in Naples every morning, the wrongly named dead carry it, and drinking it is how they get there | *Five Liars* is a live mystery programme; he is a real detective hiding in a game, and the man he named is its most faithful listener |
| The cases are | Stories, written by the wronged man | Real | A programme, played by a company of actors |
| How the centuries are bridged | One author with seven years and a prison library | Two real Neapolitan customs | A new setting every week |
| Magic | None | A little, and all of it Neapolitan | None |
| The line it hangs on | The narrator's first sentence in every case | "The usual way, boss! Coffee?" | The title, with six at the microphones |
| "Is that your accusation, boss?" | His friend's last words to him | The question nobody asked him | The rule he wrote into the format |
| Already in the game, and now a clue | Every cold-open recording; the comic outfits | The cup in his hand; the offer of a coffee | The actor and director; the reused voices; the grade |
| The man he named | A character with a voice, heard since Case 1 | In prison, silent | Heard only in his letters |
| The last case | The player questions the narrator | He drinks the cold cup | Live from the courtyard, with no envelope |
| Tone | Dry, a quarrel between friends | Warm, a little uncanny | The lightest |
| Main risk | Nobody really died in the numbered cases | It is a ghost story, lightly | The cases shrink to entertainment |

### A turn that can be laid over 1 or 4: The Visitor

Not written up as a backbone, because it is a single turn and it breaks shared rule 6.

**The boss is the man he named.** The desk is a prison visiting room. Conan comes every week with a coffee and a mystery, wearing a visitor's pass with nothing written on it, and has done for seven years. "He turns up on every case the boss works" is the visits. "Boss" is literal: the player was his inspector. The last case is the player's own.

It gives the player the highest stake of any version and answers "why me?" completely. It costs the rule that the boss has no past, and some players will not want to be told who they are.

## What the three share

These hold whichever is chosen. Each backbone assumes them and does not repeat them.

### Ground rules

1. **The firewall.** Nothing in the arc is ever a fact inside a numbered case. No solution depends on it, Conan is never a suspect in a numbered case, and no case contains anything supernatural.
2. **He lies about himself, never about a case.** His reasoning inside a case is exactly what it is today, and his hints can be trusted as before.
3. **Only at the desk.** Inside a case he stays in the case. The arc lives on the desk screen and the verdict sheet; the scene, the rooms and the gathering are untouched.
4. **No case file changes.** Cases 1 to 23 keep their words, art and recordings.
5. **Any order.** The arc moves on how many cases the player has closed, never on which.
6. **The boss is never given a past.** No name, rank or history.
7. **Solved by the game's own rule.** A bare question gets a joke. A specific one, with the evidence on the desk, gets the admission.
8. **Skipping costs nothing.** A player who never talks to him at the desk can still open the last case at the final stage; he says his piece briefly and hands it over.

### The stages

| Stage | Opens when | At the desk | He will admit |
|-------|------------|-------------|---------------|
| 0 | The start | The first exhibits; the last file under his cup, unopenable | Nothing |
| 1 | The first verdict, right or wrong | One more exhibit; the first "my mother always said" | Nothing |
| 2 | 3 cases closed | The exhibits that prove Secret 1 | Secret 1 |
| 3 | 6 cases closed | The exhibits that prove Secret 2 | Secret 2 |
| 4 | 10 cases closed and Secret 2 out | He lifts his cup | He hands over the last case |

The first time the player names the wrong suspect in any case, he has one line of his own. In each backbone it is the most revealing thing he says.

### What the engine needs

- Tappable exhibits on the desk and their art, and a closed list of what Conan may say about himself at each stage.
- The stage, counted in the browser from saved cases and sent with each desk request. The Worker stays stateless.
- A desk director that holds the two secrets and the rule for giving them. The existing referee marks them.
- The fixed lines recorded in his voice, as the tour's are.
- The last case shown in the case files from the first day, opened at stage 4. It needs its own backbone, made and tested like any other, with a sixth person to question.

## Mixing

Parts that can be moved between them:

- **The first-collapse line, the locked file under the cup and the stages** work in all three.
- **1 into 2** is the combined draft: it gains a living wrong to right, and loses "boss was her name" because she has to be alive to write.
- **The pencilled guess on the verdict sheet** (2) needs the cases to be stories.
- **The tally, the tray and the returned collapsed file** (3) need the Office.

Parts that cannot: the three disagree on whether the cases are real, whether his mother is alive, and whether he was ever a detective. One of each has to be chosen.

## The author's view

Among the first three: for feeling, 2; for fit to the game as a game, 3; for stakes, 1.

Among the three built on 1:

- **5 is the truest to 1.** The cases stay real and every piece of the first backbone survives. Its mechanism is something the game already shows in every case, and his dodge turns out to be the answer.
- **4 has the best single turn.** The player has been listening to the wronged man since the first minute of Case 1, and no recording has to change.
- **6 fits the workings best** and is the lightest, at the cost of making the cases a show.

If one had to be built as it stands: 5 if the cases must be real, 4 if they need not be.
