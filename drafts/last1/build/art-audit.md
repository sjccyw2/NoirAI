# The Last Page (last_1): picture audit

The auditor made none of these pictures. Every one was looked at with the Read tool, against
`backbone.md`, `ending.md`, `briefs/public.md`, `build/looks.md`, the prompt files in `game/art/` and
the `opening`, `scene`, `clues`, `finale` and `epilogue` blocks of `worker/src/cases/last_1.ts`.
Verdicts are `ok`, `note` (it is there, but most players would not see it, or it needs a ruling) and
`remake` (a player would notice it, or it gives something away). These are the launching message's words
for the house brief's `sound` / `minor` / `remake`.

## Remakes

**None of the 34 pictures needs a remake on the case's own words.** No picture shown before the verdict
gives the solution away, and nothing in the closing comic or epilogue contradicts the story.

**One point needs a ruling from the lead before anything is remade:**

- **Conan's beard in 1949 (`finale/lsx4v-1`, `finale/lsx4v-5`).** The launching message says that in
  1949 Conan is a *clean-shaven* sergeant of 35. Every case file says the opposite: `looks.md` ("the
  beard short, dark and close-trimmed") and `last_1.comic.json` `shared.conan` ("a short, dark,
  close-trimmed beard with no grey"). The pictures follow the case files. If clean-shaven is the
  ruling, both panels are `remake`. The change to the prompt would be: "clean-shaven, no beard, no
  stubble; hair all dark brown; visibly younger and fuller in the face than the portrait." If the
  beard stands, they stay `note` for age only (see below).

## Every picture

### Portraits and the scene photograph (seen before the verdict)

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `GennaroAmitrano.png` | Thin cropped-grey cobbler, prison jacket | ok | None. He matches `looks.md` (hollow cheeks, collarless shirt, coarse grey-brown jacket) with no convict cliché. He is level with the others. |
| `NunziaRusso.png` | Broad portinaia, wine-red shawl, hoops | ok | None. |
| `AldoCapece.png` | Glossy-haired heir, navy suit, gold tie | ok | None. He is smooth but not a spiv: no moustache, no rings. |
| `ErnestoFiore.png` | Pharmacist, gold spectacles, white coat | ok | None. He is kind, his eyes are clear through the lenses, and he is not paler or harder than the others. The grey waistcoat reads as a cardigan edge, which does not matter. Nothing in his pocket. |
| `ConanChristie.png` | Bearded man, putty raincoat, brown hat | note | He has a broad, open grin (mouth and eyes) where `looks.md` asks for the grin "held back to a small, rueful, steady smile". He is the only sitter who grins. Fair play is not touched, because he is innocent. His suit reads dark grey-brown and his tie is maroon, not "narrow dark". |
| `ImmaEsposito.png` | Small white-haired widow, lace, cameo | ok | None. |
| `Crimescene.png` | Imma's dining room, file on table | note | (1) The finish reads more like a clean 3-D render with a cream filter than a silver print: there is almost no grain, and a faint swirl or crackle texture lies over every surface, the wooden chair and floor tiles included (crop the chair in the middle). (2) The watch is too small to read: the cracks hide the hands, so it shows no time, rather than a wrong one. (3) The court's ruling has a crowned shield at its head. A crown is a monarchy's sign, and a ruling of the Republic in 1951 would not carry one; it is tiny here. The stair through the window is empty. There is no bottle, glass or anisette, the powders are sealed, the weight is clean, the kitchen door is half open, and the stair flights read correctly. |

### The cold open (before the verdict)

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `open/01-courtyard.png` | Courtyard through the gate, empty stair | note | The stair has doors on only three levels, and the lowest is at courtyard level. Counted from the ground, it climbs to the second floor, not the third: count the doors at the back. Halfway up, two flights cross in an X of railings, which is legible as two flights seen one over the other, but busy. The painted-out imprint line at bottom left is clean. The wicket is in the right-hand leaf. Nobody is about. |
| `open/02-window.png` | Sergeant from behind at window table | note | The finish leans toward a smooth academic painting rather than a print. The table is a small square table for four, while the 1956 room (`panorama.png`) has a long table for six that Imma calls "the table". The face is not seen. There is no bottle, cup or pot, and the stair is empty. His hand on the cloth is sound. |
| `open/03-landing.png` | Door ajar, newspaper, telegram, woman's shadow | ok | None. The room is dark, so nothing of it is seen. The newspaper's columns cannot be read. Nunzia appears only as a shadow, with a fringed shawl. |
| `open/04-watch.png` | Gold pocket watch, smashed glass | ok | None. It is a gold pocket watch, not a wristwatch, on a chain. The glass is cracked in a star. The hour hand is at 3 and the minute hand at 4: twenty past three. It lies on a green leather blotter. |
| `open/05-crowd.png` | Crowd clapping, sergeant from behind on stair | note | **This is worse than the accepted description.** The neighbours do not face the stair: almost all of them have their backs to the sergeant and the camera, and they clap toward the gate. It reads as a crowd cheering someone at the gate, not the man who said the name. No face can be recognised, and it is not a spoiler. The sergeant wears his jacket (accepted). |

### The room (before the verdict)

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `scene/panorama.png` | 360° dining room, file on table | note | (1) **The watch on the table does not show twenty past three.** At full size it has made-up Roman numerals, and its two clear hands point roughly to 1 and to 7, among the crack lines (yaw about -52, on the table). The hotspot and the close-up say 3:20. A player who looks at the watch in the panorama itself sees the wrong hour, or none. (2) The same render-like finish and overlay texture as `Crimescene.png`. (3) A crowned crest on the court's ruling (tiny). The side edges join cleanly. The walls match `looks.md`: window north; sideboard and then the kitchen door east; cabinet and the husband's photograph south; hall door, armchair and radio west. The objects sit where the hotspot yaw and pitch say. The stair is empty, and there is no bottle or glass anywhere. |
| `scene/clue-1.png` | Sergeant's statement, handwritten, pinned | ok | None. The writing is scribble. |
| `scene/clue-2.png` | Gold pocket watch, cracked, chain | ok | None. The hands are at 3 and 4, so 3:20. The glass is cracked. It has a bow and a chain and no strap. |
| `scene/clue-4.png` | Court's box: weight, sealed powders, packet, list | ok | None. The weight is a clean bell weight with a ring. The powders are sealed with unbroken red wax. The cigarette packet is crumpled blue and white with no name. The inventory is shapes only. It matches the panorama's box. |
| `scene/clue-6.png` | Laundress's statement, violet round stamp | ok | None. The typing cannot be read. |
| `scene/clue-9.png` | Telegram form with pasted strips | note | At the top left is the back of an upholstered, leather-padded chair. The room has only rush-seated ladder-back chairs. The pencil marks cannot be read. |
| `scene/clue-10.png` | Court's ruling, stapled, crest | note | The crest is a shield under a **crown**, which is wrong for a ruling of the Italian Republic in 1951. Few players would notice. It is stapled down the side rather than at the corner, which does not matter. |

### The closing comic (after the verdict: shows the truth)

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `finale/lsx4v-1.png` | Conan at the stove, Imma cutting cake | note | **The beard ruling above applies.** Beyond that, Conan does not look 35: he has deep lines, and his stubble beard has grey in it, so he looks no younger than the 1956 portrait (crop the face). The kitchen window shows buildings, not the washing lines of Vico Storto. The two halves of the Neapolitan pot are drawn right, and the hands on the pot, knife and cake are sound. |
| `finale/lsx4v-2.png` | Fiore rising alone at window table | note | Fiore's hair is the silver-grey of 1956, not the "dark grey, fuller" of 1949, so he looks no younger than his portrait. A pale paper corner shows at his jacket pocket (good). His hand at his waist is accepted. The same smooth, painterly finish as `02-window`. |
| `finale/lsx4v-3.png` | Capece laughing with receipts, Fiore hat-in-hand | note | Capece has a tuft of white hair on top, where he should be bald with a fringe. His braces run over the waistcoat, not under it. The rest is right: strongbox open, the sealed packet on the desk unopened, a lit cigarette in the ashtray, scales and weights on the shelf, no weapon touching anyone. The hands on the hat are sound. |
| `finale/lsx4v-4.png` | Fiore pulling the study door to | note | His tie is the bottle-green of the 1956 portrait, where panels 2, 3 and 5 give him a plain dark tie. He wears a soft, contented smile just after the blow, which some players may find jarring. The room is unseen, and his hand is flat on his breast. The shut door and the shoes in the bottom fifth are accepted. |
| `finale/lsx4v-5.png` | Tray arrives; Fiore with anisette, all smiling | note | **The beard ruling above applies.** Conan again looks older than 35. The finish leans painterly. The anisette is clear glass and its label cannot be read. The pot, three cups and the cake are right. |
| `finale/lsx4v-6.png` | Desk: sealed packet, burnt-out cigarette | ok | None. The packet's seal is unbroken, and its label is three lines of scribble that cannot be read. The cigarette is a whole column of ash in the glass ashtray. The empty blue-and-white packet has no name. |

### The epilogue (after the verdict)

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `finale/64crn-1.png` | Poggioreale gate; Imma waits; Conan in bar door | ok | None. The wicket is in the right leaf of the gate. The awning is striped. A lever espresso machine is right for 1956. The road is wet (accepted). |
| `finale/64crn-2.png` | Conan's hands round cup and saucer | ok | None. Both hands are sound, with the right number of fingers. |
| `finale/64crn-3.png` | Conan's face, three-quarter, toward the gate | ok | None. It is the portrait's face, aged right for 42. |
| `finale/64crn-4.png` | Conan leaning in doorway, cup held | ok | None. It is framed like panel 1 (accepted). The hand on the saucer is sound. |
| `finale/64crn-5.png` | Wicket opening, guard's arm, Imma waiting | note | The guard's sleeve is olive grey-green, where `looks.md` gives Poggioreale guards dark grey-blue. Very small. The hand on the wicket is sound. The ground is dry (accepted). |
| `finale/64crn-6.png` | Gennaro out, Imma on his arm, suitcase | ok | None. He has the portrait's face, thin, in a big dark jacket and a collarless white shirt, after seven years. His case is a small fibreboard case. He looks out across the road. He stands beside the wicket (accepted). His free hand hangs a little limp, but it is sound. |
| `finale/64crn-7.png` | Conan on night train, cup on table | ok | None. Rain on the glass, a brass rack, the hat on the seat. |
| `finale/64crn-8.png` | Conan reading letter at Glasgow desk | note | The postmark on the envelope can almost be read as "NAPOL…", and a stamp as "ITALIA". The rule is no readable writing, though the words are true to the story. The sheet's writing is turned away (good), and the cup is on bare leather. |
| `finale/64crn-9.png` | Desk from visitor's chair, two cups | ok | None. There are two poured cups, the chair is pulled out, and the stacked files have blank tabs. |

## Secrets

None of the pictures seen before the verdict gives a secret away. What was checked:

- **Portraits:** Fiore is drawn no harder, colder, paler or more shadowed than the others, with no
  packet, bottle, scales or paper. No portrait shows hands or anything held. Amitrano has no convict
  cliché.
- **Cold open:** nobody is on the stair in `01` or `02`. Fiore is not seen anywhere. There is no
  kitchen, pot, cup, tray or bottle. The landing shows only Nunzia's shadow and keeps the room
  dark. The watch shows 3:20 in `04`. `05` shows no second man climbing and no recognisable
  face, though its crowd faces the wrong way (above).
- **Room (1956):** there is no anisette and no bottle or glass on the table or sideboard. The stair
  through the window is empty in `Crimescene` and `panorama`. The powders are sealed and the
  weight is clean. Nothing in the room is drawn more prominently than its exhibit's words. Nothing
  shows the kitchen at 2:30, Fiore away from the table, or the powders on Capece's desk.
- **Closing comic and epilogue:** they show the truth as `ending.md` words it. There is no wound,
  no blood, no weapon touching anyone, and no body.

The only pre-verdict fact drawn wrong is the hour on the panorama's watch (not 3:20). That does not
spoil the case, but it disagrees with the hotspot line and the close-up.

## Remakes proposed, worst first

No `remake` on the case's own words. If the lead wants them tidied, in order of how much a player would
notice:

1. **`lsx4v-1` and `lsx4v-5`: only if the 1949 Conan is ruled clean-shaven.** Add to `shared.conan`:
   "clean-shaven, no beard or stubble, no grey anywhere, visibly younger and fuller in the face than
   the reference portrait."
2. **`open/05-crowd`:** "the neighbours face the camera and the man on the stair, their faces small
   and turned up toward him; nobody has their back to him."
3. **`scene/panorama`:** a retouch of the one watch, rather than a new panorama: "the watch face plain
   white with stroke markers, no numerals, the hour hand just past 3 and the minute hand on 4."
4. **`lsx4v-2`, `-4`, `-5` (Fiore at 56):** "hair dark grey and fuller, moustache grey"; in `-4`,
   "a plain dark tie, a grave and closed face, not smiling."
5. **Crest on `clue-10`, `Crimescene` and `panorama`:** "a small round seal with a five-pointed star,
   no crown."

## Counts

- **Pictures:** 34, all looked at. There are 7 portraits and the scene photograph, 5 cold-open
  panels, the panorama and 6 close-ups, 6 closing-comic panels and 9 epilogue panels. There is no
  partner outfit picture for this case: Conan is a suspect.
- **Verdicts:** 0 `remake`, 15 `note`, 19 `ok`.
- **Crops:** 38. They cover the panorama (the whole at 2,000 px, four overlapping strips and a seam
  check) and the panorama's table, watch and stair at full resolution. They also cover the scene
  photograph's window, table, watch and chair, and the stair, sergeant, crowd, newspaper, paving and
  wicket in the cold open. In the comic and epilogue they cover every hand that holds something,
  Conan's 1949 face, Fiore in panels 2, 4 and 5, Capece, the desk in panel 6, the anisette, and
  the envelopes and files.
- **Seen whole, without separate crops:** the portraits and close-ups (1,024 px, already full
  resolution).
- **Could not judge:** whether Conan's eyes in `64crn-3` and `-9` (they read a little light) differ
  from the portrait's, or whether that is only the tint.
