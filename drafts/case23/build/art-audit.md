# Case 23, A New Day: picture audit (stage 4d)

Auditor did not make the pictures. Read first: `worker/src/cases/case_023.ts` (killer s_002 Kolar,
secrets, exhibits, scene hotspots and extras, opening, finale, descriptions), `build/looks.md`, and
the backbone's solution and "For the builders". Working copies in
`/tmp/claude-0/s/245386682188/scratchpad/audit23/`. No picture was made, no model called, no other
file changed.

## 1. Every file

| File | What it shows | Verdict | Fault, and where to look |
|---|---|---|---|
| `Case23/EdwardFallon.png` | Young man, grey suit, polka-dot bow tie | sound | None. Hands, cuffs, pins, pocket square all absent; ears, eyes, collar and bow tie clean at full size. |
| `Case23/HarryKolar.png` | Big man, grey crew cut, navy | sound | None. Healthy ruddy colour, civil half-smile, no harder than the others; ears, eyes, tie knot clean. |
| `Case23/AmosWheelock.png` | Old man, white moustache, black waistcoat | sound | None. Four-in-hand tie, no watch chain or spectacles; face and collar clean. |
| `Case23/RuthAbernathy.png` | Woman, dark bob, blouse, grey cardigan | sound | None. Both stud earrings sit on the lobes; round collar, no necklace or pencil. Unsmiling, like Danaher, but not shiftier than the rest. |
| `Case23/PhilipDanaher.png` | Lean man, horn-rims, charcoal suit | sound | None. Both glasses arms reach the ears; tie stripe is only one thin line near the knot's lower edge, which is harmless. |
| `Case23/Crimescene.png` | Brice's office from inside the door | minor | The desk telephone (left of the desk) has no dial, although the switchboard sheet prints that house calls are "dialled direct". Otherwise it matches the file: lamp on, no body, no folder, no clock, no spike, the envelope in the wastebasket. |
| `Case23/scene/panorama.png` | Brice's office, full 360 degrees | minor | Same dial-less desk telephone (centre left, on the desk). Through the open door (right third) the passage runs away from the door like a corridor, with the stair door at its far end, not straight across a short passage. Side edges join cleanly; door open, key in the outside of the lock, wire in the basket on the outside face. |
| `Case23/scene/clue-1.png` | The desk telephone, close up | remake | The telephone fills the frame and has no dial anywhere on its base, so a player can see Brice could not have dialled from it, against the printed "dialled direct" and the 12:14 call the solution rests on. The scuff on the front of the base is grey, not red, which is right. |
| `Case23/scene/clue-2.png` | The marked Extra, blue pencil | sound | None. The blue-pencil scrawl and the type are blurred shapes; nothing readable. |
| `Case23/scene/clue-4.png` | Killed page proof, one stroke | minor | The kill stroke is grey graphite here but blue on the proof on the sergeant's table in the panorama (left table, second item). No readable lettering. |
| `Case23/scene/clue-5.png` | Copy cutter's book, ruled columns | sound | None; columns only, no readable entries. |
| `Case23/scene/clue-6.png` | Mae's spiral pad, shorthand | sound | None; shorthand squiggles, unreadable. |
| `Case23/scene/clue-7.png` | Switchboard sheet, two lines | sound | None; heading and two entries blurred. |
| `Case23/scene/clue-8.png` | Carlton call sheet, hotel crest | minor | The crest at the top of the sheet holds a blurred ornate capital that reads more like "E" or "F" than a "C" for Carlton; most players will not see it, but it should not suggest an initial. Handwriting unreadable. |
| `Case23/scene/clue-9.png` | Kerrigan's inventory on clipboard | sound | None; typed lines blurred, no folder, no money. |
| `Case23/scene/clue-10.png` | Stack of typed statements | sound | None; text blurred. |
| `Case23/open/01-ledger.png` | Ledger building at night, wet square | minor | Every one of the four lit upper floors (centre) is packed with standing guests, although the party is in one board room on the fourth floor and the third floor is a working newsroom. Street figures and cars sound. |
| `Case23/open/02-extra.png` | Pressroom, papers on the conveyor | sound | None. Two pressmen seen from behind; no faces, no lettering. |
| `Case23/open/03-correction.png` | Adding machine, tape, two hands | sound | None. Both hands checked at full size: pencil grip and crank grip are right, five fingers each where visible. |
| `Case23/open/04-door.png` | Night editor at the darkened door | sound | None. Glass dark, key in the outside of the lock, wire in the basket, Gus's hand right; balding and shirt-sleeved, not like any suspect. The door stands at the end of the passage rather than in its side wall, which only the panorama's doorway shares. |
| `Case23/finale/w4k8r-1.png` | Brice on the telephone, blue pencil | sound | Weirdness: none (coiled cord runs to the base; pencil hand right). The same dial-less desk set as the scene. |
| `Case23/finale/w4k8r-2.png` | Brice laughing, Kolar leaning on desk | sound | None. Kolar matches his portrait in profile; both men's hands right at full size. |
| `Case23/finale/w4k8r-3.png` | Brice phoning, Kolar's hand on set | sound | None. No blow shown; hands right. |
| `Case23/finale/w4k8r-4.png` | Kolar locking the door from outside | minor | Kolar holds the key with bare fingers while the handkerchief only hangs from his palm (lower centre); the story has the cloth on the key. Basket empty and glass dark, both right for 12:15. |
| `Case23/finale/w4k8r-5.png` | Kolar still, board room cheering | sound | None. Background crowd soft but no melted faces; Kolar matches his portrait. |
| `game/public/art/partner/case_023.webp` | Conan: eyeshade, coffee cup, newsroom | remake | A wall clock (top left, on the pillar) shows its hands plainly enough to read a time of about ten past one or two, against the rule that no clock may show a time in this case. Hands, cup and handle checked: right. |

Counts: 18 sound, 6 minor, 2 remake.

## 2. Secrets

None of the pictures shown before the ending gives a secret away. What I checked:

- **The portraits:** all five are under the same light against the same backdrop, with no hands, cuffs,
  wristwatch, pins, pocket square or handkerchief. Kolar is not pale, not shadowed, and has a civil
  half-smile, so he looks no harder than the rest; Ruth and Danaher are unsmiling but not shifty, and
  nobody looks so harmless that the five are not level. The bow tie is on Fallon alone.
- **The scene photograph and the panorama:** no body, blood, chalk or person; the floor behind the
  desk is hidden by the desk's solid front. No manila folder, red label, carbon, Carlton card, money
  or second envelope; the one envelope, plain, is in the wastebasket. No spike and no clock. Lamp on.
  Key in the **outside** of the lock, wire in the basket on the outside face, door open. The telephone
  is at the left front corner and is not drawn out more than the exhibit's words; its scuff is grey.
  The sergeant's table carries only loose papers, a ledger, a pad and a clipboard.
- **The close-ups:** none has a readable word, time or initial. The Carlton crest (clue-8) is the only
  doubtful case (an ornate blurred capital, see the table); I judge it not readable.
- **The cold open:** no suspect's face or dress. The only person seen close is Gus Lindqvist from
  behind, balding and shirt-sleeved. It shows nothing of the call, the stair, the carbon or a minute.
- **Conan's picture:** nothing of the case's people or evidence. The wall clock breaks the no-time rule.
  It does not show 12:14, so it gives away no minute, but it must go.

## 3. Remakes proposed (worst first)

1. `game/public/art/partner/case_023.webp`: in the prompt, take the wall clock out of the background
   (a plain pillar or a calendar-free notice board in its place), so no clock face shows anywhere.
2. `Case23/scene/clue-1.png`: ask for a 1950s black desk telephone with a **rotary dial on the front of
   its heavy steel base**, receiver on its cradle, a small dull grey scuff on the front edge of the base.
   Note for the owner: the desk set in `Crimescene.png`, the panorama and the comic has no dial either.
   Those three are marked minor because the set is small there. If clue-1 is remade with a dial, the
   close-up will differ from the room; the owner may prefer to remake the scene photograph's and the
   panorama's telephone too, or to accept the dial-less set across the whole case.

Minor, if anything is regenerated anyway: draw clue-4's kill stroke in blue, to match the panorama; give
the clue-8 crest a plain "C" or no letter; in the panorama, show the stair door straight across a short
passage; in 01-ledger, show crowds only on the top floor; in finale 4, put the handkerchief between
Kolar's fingers and the key.

## 4. What was looked at

- 26 pictures, every one at about 1,400 pixels on its long side. The square close-ups and portraits
  are 1,024 pixels, so for them that copy is already more than full resolution.
- 53 full-resolution crops: portrait faces, ears, glasses and ties (13); the scene photograph's tables,
  desk, tube and floor (4); the panorama in four overlapping strips, the whole at 2,000 pixels, the seam
  across both side edges, the door's key and basket, the desk top, the sergeant's table and the window
  (10); close-up details: the telephone's cradle, the Carlton crest, the blue pencil and the proof's head
  (4); cold-open street, windows, pressmen and every hand (8); Conan's clock (twice), cup hand and visor
  hand (4); every hand and face in the comic, with Kolar beside his portrait (10).
- Could not judge: whether a 1965 AP teleprinter's paper would have sprocket holes, as drawn on the wire
  in the basket (panorama, 04-door). Teletype machines of the period could take sprocket-fed paper, so
  I have not counted it as a fault. I have also not counted the drawn clock's exact time; it is too
  blurred to read to the minute, but the hands are plainly there.
