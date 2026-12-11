# Mine (last_8): picture audit

The auditor made none of these pictures. Every one was looked at with the Read tool at full size, and each was
checked against `build/looks.md`, `ending.md`, `briefs/public.md` ("The cold open"), `build/rulings.md` and the
`opening`, `crimeScene.clues`, `scene` (hotspots and extras), `finale` and `epilogue` blocks of
`worker/src/cases/last_8.ts`. Conan was compared with `game/public/art/conan.webp`, and epilogue 9 with
`game/public/art/desk.webp`. The panorama was checked with `CASE=last_8 scene-art.ts check`, which writes
`/tmp/scene-check-last_8/hotspots.jpg`, a start view, six hotspot phone views and a seam view.

Verdicts: `REMAKE` (a player would notice it, or it contradicts an exhibit or a line), `NOTE` (it is there,
but most players would not see it) and `OK`. The rulings in the launching message are not flagged: Conan
clean-shaven only in epilogue 2, the blue work jacket only in the closing comic, the coat on the hall hook
from comic panel 2 on, the cardigan reading brown-grey, the brown jacket in the epilogue, and the room in
mid-afternoon.

## Every picture

### Before the verdict

| File | Verdict | Why |
|---|---|---|
| `AssuntaCuomo.png` | OK | Matches looks.md: tight grey curls, the mole on her left cheek, gold studs, the rose housecoat. Three keys (long iron with a round bow, brass, small steel) hang on a white string with no ring and no fob. |
| `RinoAmato.png` | OK | Lean, tanned, crooked nose, rust-orange zip jacket over a white T-shirt, clean-shaven. The quiff is short rather than swept up. |
| `LuciaSerra.png` | OK | Red kerchief, flour at the hairline, freckles, strong brows, a short-sleeved side-buttoned baker's jacket, silver hoops. |
| `CarmineLoRusso.png` | OK | Fair. The light, background, head size and calm look are the same as the others', and the eyes are clear behind thin steel frames. Green V-neck over a cream button-down. Nothing blue, nothing held. He is no colder or darker than the other five. |
| `ConanChristie.png` | OK | Recognisably the Conan of `conan.webp`: the eyes, crinkles, nose and grey-flecked short beard. He wears the shawl-collar cardigan (ruled brown-grey). He is the only beard in the case. |
| `ImmaEsposito.png` | OK | Small white-haired woman, lace collar, coral cameo of a woman's head, gold drop earrings. Her eyes and crinkles match her son's. |
| `Crimescene.png` | NOTE | Everything the case needs is right: three whole tell-tales, three slivers under the window (bottom left), the full cup by the end chair, the printout at the near end, the bolt out into the keeper with no key, the empty hook, the clock at 3:10 with strokes only, no body and no stain. The pencilled "dates" are painted as `II`, `II` and `—`, which read as Roman numerals but not as dates. |
| `open/01-gate.png` | OK | Rain before dawn, one lamp, wet stones, festival lights, the arched iron gate with its wicket, shut. Nobody is about. The scooters carry no brand and no plate. |
| `open/02-pews.png` | OK | Five old women in black, seen from behind, with rosaries. Candles and an empty apse: no saint and no figure. No face shows. |
| `open/03-cup.png` | OK | The empty end chair, the full cup on its saucer at the corner, and the niche with the red glass and bay. The window and the wall above it are out of frame. Nobody is in the room. |
| `open/04-lock.png` | OK | Black box lock, its brass bolt fully out into the keeper, no key, a plain keyhole. |
| `open/05-door.png` | **REMAKE** | The table corner by the empty chair has no cup, and the bearded man holds a cup. Panel 3 has just shown the cup there, so the picture tells the player that he took the little monk's cup. Exhibit 5 says it was still full by the chair at 7:55. See below. |
| `scene/panorama.png` | **REMAKE** | **The three slivers of glass under the window are missing:** the floor below the window is bare. Exhibit 4 and looks.md put them there, and `Crimescene.png` shows them. The rest is right. All six markers sit on their things, the start view (yaw -40, pitch -15) shows the table, the empty chair and the cup, the clock reads 3:10, and the seam joins cleanly. |
| `scene/clue-1.png` | OK | The empty brass double hook on its dark board beside the door. |
| `scene/clue-2.png` | OK | Bare hexagonal tiles between the table and the hall door, with no mark. The dark stroke under the chair at the left is a rung, not an object. |
| `scene/clue-3.png` | OK | Two clipped sheets of dashes, which cannot be read. |
| `scene/clue-4.png` | NOTE | Box lock, no key, bolt into the keeper. Imma's line says "the bolt half out", but this bolt reaches the keeper exactly as the fully-shot bolt of `open/04-lock.png` does. The two pictures cannot be told apart, so the one turn is not shown. |
| `scene/clue-5.png` | NOTE | Three whole tell-tales across the crack, with the thumbprint in the resin of the middle one (as the exhibit says). The marks beside them are `II`, `III` and `=`. The `III` reads as a Roman three, though not as a date. |
| `scene/clue-6.png` | OK | The full cup on its saucer by the empty end chair, with no spoon. |

### The closing comic (after the verdict)

| File | Verdict | Why |
|---|---|---|
| `finale/m8q2r-1.png` | NOTE | The story is right: the landing at dawn, the wet raincoat, the ring with a black teardrop fob, and Lo Russo in cobalt drill with the black tool bag at his shoulder. Three small faults: (1) the key in the lock is a loose key, while the ring hangs from his other hand; (2) Malinconico's hair is grey, not dyed a flat dark brown; (3) the band is on the right wrist, not the left. |
| `finale/m8q2r-2.png` | NOTE | He is on the chair pressing a glass slip, Malinconico steadies the chair, and the hammer, chisel, strips, resin tube and bag are on the table. The cup is full by the end chair, the coat is on the hook, slivers lie under the window, and the clock reads about 6:20. The plaster marks are painted as `-III-` three times, like Roman numerals. |
| `finale/m8q2r-3.png` | OK | Half down from the chair; Malinconico smiles with one finger raised. The two men are about level rather than Malinconico looking "up", which does not matter. |
| `finale/m8q2r-4.png` | OK | Alone, a square-faced club hammer held low at his side. Nothing below the frame edge is shown. The cup is full and the coat is on the hook. The clock reads 6:40 against the caption's 6:41. The hand on the handle is sound. |
| `finale/m8q2r-5.png` | OK | Turning a key that hangs on the ring, bag in his other hand, face calm. A brass keyhole plate is on the landing side. |
| `finale/m8q2r-6.png` | NOTE | Bearded, from behind, lifting the pale belted raincoat off the hook beside the door. The bolt is fully out. The hair at the back of his head is much greyer than the portrait's "greying at the temples". |

### The epilogue (after the verdict)

| File | Verdict | Why |
|---|---|---|
| `finale/v7kd3-1.png` | **REMAKE** | The line says "Three cups on the table, and one by the empty chair." The picture has **two** on the table (Conan's and Assunta's) and the one in Imma's hand. Everything else is right: dusk, Greco's back and ponytail at the front door, the brown corduroy, Assunta's keys on a string. See below. |
| `finale/v7kd3-2.png` | NOTE | Conan is clean-shaven, about 32, in a white vest, laughing with the cup, and the card on the table is blank. Two faults. (1) Only his younger face says "ten years earlier"; nothing else does, and the light reads as full morning rather than first light. (2) The red-and-white tablecloth fills most of the bottom fifth, which is the busiest caption ground in the case. |
| `finale/v7kd3-3.png` | OK | Imma wags a finger and Conan laughs with both hands up (five fingers each). The cup by the empty chair sits between them. |
| `finale/v7kd3-4.png` | OK | Late night, an oil lamp, a rosary in one hand, setting the cup with the other, her lips parted. The crucifix on the rosary is not a saint or a vision. |
| `finale/v7kd3-5.png` | OK | Assunta looks down into the cup with a small smile, and Imma's hand rests on her arm while she looks out. The faces match the portraits, and the keys hang on a string. |
| `finale/v7kd3-6.png` | OK | Conan with the reading glass over the card. The card has no countable lines and nothing to read. The coin has no legend, and the coffee is untouched by the end chair. |
| `finale/v7kd3-7.png` | NOTE | The hand, pencil, card and steaming cup are right, and the card shows no lines. The pencil tip sits right on the card's top edge, though the line asks for "above the card, not yet touching it". |
| `finale/v7kd3-8.png` | NOTE | Imma pushes a drawer shut without looking round; Conan grins with his cup; the card lies blank side up. **No pencil is seen**, so "puts a pencil back in a drawer" is not shown. The kitchen also gains a second, glass-fronted cupboard in the left foreground. |
| `finale/v7kd3-9.png` | OK | The desk of `desk.webp` (green leather, brass lamp), rain on the window. The card is by the magnifying glass and the heap of coins, a new file sits at the corner, two poured cups are on the desk, and a dark coat hangs on the hook behind him. He smiles up. No legend can be read on any coin. |

## Remakes: what is wrong and the smallest fix

1. **`open/05-door.png`: the cup by the empty chair is missing.** At 7:44 the cup should still stand full by
   the chair at the end of the table (exhibit 5, looks.md "the cup in Conan's hand at 7:44 is a second
   cup"). The foreground chair is the end chair, and the tablecloth corner beside it (about x 100-480,
   y 615-700) is bare. Meanwhile he holds a cup, two panels after the player was shown the cup by the chair.
   Read together, the pictures say he took that cup. That is false, and it points the player away from the
   full cup.
   *Smallest fix (retouch):* paint the small white cup on its white saucer, full of black coffee, on the
   tablecloth at the corner next to the foreground chair (about x 330-400, y 640-690). *If remade instead,* add to
   the prompt: "on the table, at the corner by the empty chair in the foreground, a small white cup full of
   black coffee on its saucer, untouched; the cup in his hand is a second, different cup." The same remake
   can drop the small framed photograph of young Conan on the dresser. A suspect's face in the cold open is
   against the brief's letter, though it gives nothing away.

2. **`scene/panorama.png`: no slivers under the window.** Exhibit 4 ends "Under the window, three slivers of
   old glass". They are evidence that the old glass was chipped off. A player who looks under the window in
   the room sees bare tiles. The tell-tales close-up does not reach the floor, so the panorama is the only
   place to see them.
   *Smallest fix (retouch, not a new panorama):* paint three thin, pale glass slivers, small and catching the
   light, on the terracotta floor just below the window, as at the bottom left of `Crimescene.png`. On the
   equirectangular image that is about x 700-950, y 1620-1720 (yaw about -107, pitch about -50 to -60), clear
   of the nadir. Keep them small. The hotspot stays on the tell-tales.

3. **`finale/v7kd3-1.png`: two cups on the table, not three.** The narration counts the cups, so the
   picture must agree with it.
   *Smallest fix (retouch):* add a third white cup on a saucer at an empty place on the table, for Imma: for
   example on the near side between the printout and Assunta's cup (about x 520, y 1000). *If remade:* "three
   cups on saucers on the table, at Conan's, Assunta's and Imma's places, and a fourth in Imma's hand as she
   sets it by the empty chair."

## Cross-picture inconsistencies

- **The bolt.** One turn (`scene/clue-4`, panorama, `Crimescene`) and two turns (`open/04-lock`,
  `finale/m8q2r-6`) look the same. Each time the bolt runs from the case into the keeper. Imma's "half out"
  is a backbone clue that only the words carry.
- **The pencilled dates.** They are painted differently each time: `II II —` (scene, panorama), `II III =`
  (close-up), `-III-` ×3 (comic 2). None reads as a date, but `III` reads as a numeral.
- **Malinconico's hair.** It is grey-brown and greying in comic panels 1 to 3, where looks.md has it dyed a
  flat dark brown.
- **Conan's grey.** It runs from a fleck at the temples (portrait, epilogue) to a mostly grey back of the
  head (`m8q2r-6`).
- **Lo Russo's hair.** It is fuller and less receding in the comic than in his portrait. He is still
  plainly the same man (spectacles, face).
- **The kitchen's plan.** The panorama, the scene and the close-ups agree: the window on the north wall,
  the long table east-west with two chairs a side, the hall door beside the stove. The cold open's
  `05-door` puts the window on the far wall and the stove on the right, which is a mirror image for a view
  from the hall. The comic and the epilogue use a shorter table and add a hanging lamp that the panorama
  ceiling does not have. `v7kd3-8` adds a second glass cupboard. These are naive-painting liberties that few
  will map.
- **The photograph on the dresser.** It is in the scene, the panorama, `05-door` and the comic, and absent
  from every epilogue kitchen. That is harmless, and 2016 is consistent with it.
- **The panorama's nadir.** The floor tiles pinch into a star straight down. The phone views for the floor
  and the printout show it at the bottom edge. This is the format's pole and needs no fix.

## Counts and scope

- 34 pictures: 6 portraits, the scene photograph, 5 cold-open panels, the panorama, 6 close-ups, 6 closing-comic
  panels and 9 epilogue panels. `Last8/samples/` holds style samples that the game does not use, and they were not
  audited.
- **3 REMAKE, 9 NOTE, 22 OK.**
- Crops at full resolution, about 40, covered: the scene's clock, lock, tell-tales, slivers and printout; the
  panorama in four strips plus the seam, the window floor, the chairs, the lock and the hook; the scooters
  and gate in `01`; the hands in `02`; Conan, the cup hand and the table corner in `05`; the comic's clocks
  (6:20, 6:40), the ring and key, the tools and the hammer hand; and the epilogue's cups, card, coin, pencil
  hand, drawer hand and coin heap.
- Nothing before the verdict gives the solution away. There is no surveyor, nobody is on the stair, there
  is no box file, tool, key ring or coat on the hook, and Assunta is not in the flat. No body, no blood, no
  wound, and no clock at 7:25. The one fair-play fault is the missing cup in `05-door`, and it misleads
  about the cup, not about the killer.
