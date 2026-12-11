# The Last Page (last_1): how everyone and everything looks

**Portrait files (the case-file writer uses exactly these):**

- s_001 Gennaro Amitrano: `Last1/GennaroAmitrano.png`
- s_002 Nunzia Russo: `Last1/NunziaRusso.png`
- s_003 Aldo Capece: `Last1/AldoCapece.png`
- s_004 Dr Ernesto Fiore: `Last1/ErnestoFiore.png`
- s_005 Conan Christie: `Last1/ConanChristie.png`
- The guide, Immacolata (Imma) Esposito: `Last1/ImmaEsposito.png`
- The scene photograph: `Last1/Crimescene.png` (Imma's dining room, the room the player walks).

The ruling description of faces, dress and place for every picture of this case: the portraits,
the guide and the scene photograph (`game/art/last_1.cast.json`), the case file's `description`s,
the cold open, the closing comic, the epilogue and the panorama. Naples, Vico della Calce 9, in the
Rione Sanità: an old tenement of four floors round a small paved courtyard, grey-yellow tufa and
flaking ochre plaster, an arched street gate, one open stair at the back. The murder: Sunday 18
September 1949, early afternoon, warm, sunny. The questioning: one day in September 1956, a clear
late-summer day. **Portraits show people as they are in 1956.** Dress is southern Italian of the
mid-1950s for working people and the small professional class: dark wool, black for widows and old
women, white shirts, plain ties, cardigans; nothing smart except Aldo. Nobody is a caricature: no
stage Neapolitan, no gangster, no comic priest, no mandolin, no washing-line-and-Vesuvius postcard.

**No legible writing anywhere, in any picture.** The statements, the surgeon's report, the
inventory, the telegram, the watchmaker's deposition, the court's ruling, the label on the powders,
the rent book, the ledger, the promissory notes, the anisette bottle's label, the coffee tin, any
shop sign in the vico, any plate on the gate, any newspaper: shapes only, tiny grey script or type
that cannot be read. Clock faces only where an exhibit has one (the gold watch: its hands may stand
at twenty past three; no numerals need be read). No other clock in any picture.

## The look

Owner's decision, with the backbone: hand-tinted black-and-white photographs, as Neapolitan studio
photographers coloured their prints around 1950. Unlike every case so far (the list in BUILD.md:
add "last 1, hand-tinted silver-gelatin photograph of about 1950"), true to the year, and right for a
file taken out of a drawer after seven years. This is the `shared.style` text of the cast, comic and
scene files, and the style in the panorama prompt and `closeups.common`:

Look and finish: a hand-tinted black-and-white photograph, the way a Neapolitan portrait studio coloured its prints around 1950. Underneath is a real silver-gelatin print on matte fibre paper: a true photograph in neutral silver greys, soft deep blacks and creamy paper-white highlights, with visible fine film grain over everything, the slightly soft focus and gentle glow of a 1950 studio lens, and the tonal range of an old matte print rather than of a modern sensor. Over it the colourist has laid thin, pale, transparent oil tints by hand with a small brush and cotton: a little uneven and blotchy, sometimes a hair outside an edge, never opaque, so that the grey of the photograph shows clearly through the colour everywhere and the picture still reads at first glance as a black-and-white print with colour added; overall the colour is about half as strong as in a colour photograph, the skin a pale wash rather than a full natural colour, and every tinted area keeps its grey shading underneath. The tint is strongest, though still pale, on skin (a light warm flesh wash, a little rose dabbed on the cheeks and lips) and on one or two chosen things such as a scarf, a tie, a shawl, a piece of jewellery, a sky or a plant, each in one muted, faded, chalky colour with the grey modelling showing through; it is weakest in shadows, hair, black or dark clothes and backgrounds, which stay silver-grey and black. Walls and backdrops get only the faintest wash of grey-blue or warm cream. Paper stays paper: flat matte grey-white, its writing only tiny grey marks. Faces keep every line and individual feature of the photograph underneath. Light is soft and natural, from one window or one studio lamp, with gentle shadows. Not a painting, not an illustration, not a modern colour photograph, not a digitally colourised image, not sepia-toned: a black-and-white print coloured by hand.

How it is used, picture by picture: colour follows the colourist's habits, so the same things get
the same tints in every picture. Skin always warm and light; Nunzia's shawl a faded wine-red; Imma's
coral cameo coral-pink; Aldo's tie a muted gold; Fiore's tie a dull bottle-green and his spectacle
rims gold; Conan's raincoat a pale putty-beige and his hat band dark brown; Amitrano's jacket the
faintest khaki-grey. In rooms: sky a pale faded blue, plants a soft sage green, the gold pocket watch a dull
gold, brass a dull gold, the anisette bottle (1949 only) clear glass with no colour, the coffee pot dull
aluminium grey, iron black-grey, paper untinted. Nothing glows, nothing is saturated, no picture is
brown all over.

**Conan's outfit** (`game/art/prompts.json`, `partner.outfits.last_1`, made by the cast artist later)
takes as its `look`: "A hand-tinted black-and-white photograph of about 1950: a silver-gelatin
print with fine grain, coloured by hand with thin, soft, transparent oil tints, warm on the skin and
gentle on a few things, the shadows and backgrounds left silver-grey. The man is plainly himself.
Not a painting, not a modern colour photograph."

## Fair play: what is evidence, and what must never be drawn

- **The five and the guide are on a level.** The same plain studio backdrop (a softly mottled
  painted cloth, pale grey with the faintest blue), the same soft light from the left, the same calm
  look into the camera, the same amount of tint on the skin. Nobody is lit from below, shadowed over
  the eyes, sweating, flushed or more grey in the face than his or her age and life explain.
- **Fiore (the killer) is drawn no harder, colder or more sinister than the others.** A kind, tired,
  cultivated old man with a faint, courteous smile; his spectacles clear, the eyes fully visible
  through them, no glint hiding them. Not in shadow, not stooped over, not looking aside. **Nothing
  of a pharmacy about him that could point** (no packet, no bottle, no mortar, no scales, no paper);
  the white coat is his trade and is public. Not paler than the rest.
- **Amitrano is prison-pale, thin and plain, because that is his life since 1949 and is public;**
  not ill, not sullen, not haunted, not a convict cliché: no stripes, no number, no cap, no shaven
  skull, no chains or bars behind him. His look into the camera is steady.
- **Aldo is well dressed and smooth, not a spiv:** no thin "villain" moustache, no rings, no
  cigarette, no smirk. A pleasant, soft, well-fed young man in a good suit.
- **Conan is himself:** warm, quick, the same face as in every case. **No cup in the portrait and
  no hands:** the coffee cup is where his gap is (the stove), the desk says that in Naples "he puts
  the cup down", and the five portraits show no hands at all. No police card, no notebook. Hat on, as
  in his base picture.
- **No portrait shows anything of that Sunday.** No hands in any portrait; nothing held; no watch,
  no packet, no paper, no envelope, no telegram, no bottle, no glass, no coffee cup or pot, no keys,
  no weight, no cigarette, no lottery ticket. No hat except Conan's.
- **The powders on the table (1956) are sealed:** a small folded white paper packet with a printed
  label (illegible) and an intact red wax seal. Never opened, never torn, never in anyone's hand in a
  picture shown before the ending.
- **The weight is clean** (it was wiped): a plain black iron weight, no mark, no stain.
- **No anisette in 1956** (the lead's ruling): there is no bottle of anisette anywhere in Imma's
  dining room on the day of questioning, not on the table, not on the sideboard. The bottle belongs
  only to the 1949 pictures of the closing comic (the table when the tray comes in).
- **No body, no blood, no person** in the scene photograph or the panorama of the dining room. No
  police tape, evidence markers, or chalk anywhere in this case.
- **The stair through the window is empty** in every 1956 picture (no figure on it), and in the
  cold open it shows only what Conan's statement says (the portinaia with a tray, Amitrano running
  down) if it shows anyone.
- **Nothing in any picture before the ending shows the kitchen at 2:30 to 2:42,** Fiore away from
  the table, the bottle being fetched, or the powders on Capece's desk; those are the closing
  comic's.

## The people

All seven are clearly different at thumbnail size. A thin, grey-cropped man in a coarse grey
collarless jacket (Amitrano); a broad, dark-haired woman in black with a wine-red shawl (Nunzia); a
young, glossy-haired man in a midnight-blue suit and gold tie (Aldo); an old man with silver hair,
gold spectacles and a white coat (Fiore); a bearded man in a raincoat and a felt hat (Conan); a
small white-haired old woman in black with a coral cameo (Imma). The dead man: a heavy, bald old
man with a grey moustache, in waistcoat and shirt-sleeves.

**Gennaro Amitrano, 48 (1956).** `Last1/GennaroAmitrano.png`. Cobbler of the Sanità, seven years in
Poggioreale, working in the prison cobbler's shop; does not forgive easily. Of middle height, thin
now, narrow-shouldered, wiry, the neck corded. A long, lean southern face, hollow under the
cheekbones, prison-pale (sallow-pale olive, an indoor face, the tint on it lighter and cooler than on
the others, but healthy, not sick), deep lines from nose to mouth and across the brow, dark brown
eyes, steady and tired under straight black-grey brows, a big straight nose, a wide closed mouth.
Clean-shaven (a prison razor: a faint nick of shadow at the jaw). Hair: **cropped short all over,
black gone mostly iron-grey**, not shaven. Dress: **a plain prison-issue jacket of coarse grey-brown
cotton drill**, single-breasted, buttoned, no lapels to speak of, a little too big for him, over a
collarless off-white shirt buttoned to the throat. No stripes, no number, no cap. His hands (comics
only): big, broad, a working man's hands, cracked at the fingertips, the thumbs flattened by the awl.
*Distinguishing:* the cropped grey head and hollow cheeks; the shapeless grey jacket.
**In 1949 (41):** fuller in the face, olive and sunburnt, thick black hair, a black moustache, a
leather cobbler's apron over a striped collarless shirt with the sleeves rolled, or a shabby brown
jacket and cloth cap on the wine-shop bench. **On release (October 1956, epilogue):** the same
face, in a cheap dark suit too big for him, a white shirt without a tie, a cardboard suitcase.

**Nunzia Russo, 58.** `Last1/NunziaRusso.png`. The portinaia, in her lodge for thirty years;
Capece's servant in all but name, and Aldo's now; keeps her lottery to herself. Short, broad, solid,
heavy-armed, straight in the back. A broad, round, weathered face, olive and lined, high cheekbones,
a strong short nose, **sharp black eyes that miss nothing**, heavy dark brows, a firm, wide mouth
that could laugh but is not laughing for a stranger; a faint dark down on the upper lip; small
**gold hoop earrings**. Hair: **black streaked with grey**, pulled back hard into a bun at the nape,
a centre parting. Dress: **a plain black dress** with a small round collar, buttoned to the neck,
long sleeves, and over her shoulders **a knitted wool shawl of faded wine-red**, crossed on the
breast. No apron in the portrait, no keys, no rosary in sight. *Distinguishing:* the broad face and
sharp black eyes; the wine-red shawl over black.
**In 1949 (51):** the same, the hair blacker, the shawl the same (it is the shawl she put over her
head in the lane), a big bunch of keys at her waist and a print apron in the lodge.

**Aldo Capece, 34.** `Last1/AldoCapece.png`. The landlord's nephew and heir; owns the house now and
lives on the third floor; in debt, and smooth to cover it. Of middle height, well fed, soft at the
jaw. A handsome, round, smooth young face, clean-shaven and close-barbered, olive skin with a
healthy colour, large brown eyes, a little heavy-lidded, a full mouth with a ready, polite, slightly
too pleasant smile. Hair: **black, thick and glossy with brilliantine**, combed straight back from
the forehead, every hair in place. Dress: **a well cut single-breasted suit of midnight blue** in a
fine wool, slim lapels of 1956, a crisp white shirt with a soft collar, **a silk tie of muted gold
with a small woven pattern**, neatly knotted; a white linen handkerchief folded flat in the breast
pocket. No rings, no pin, no cigarette, no moustache. *Distinguishing:* the youngest; the glossy hair
and the good suit.
**In 1949 (27):** the same face, slimmer, the hair just as glossy, a light grey double-breasted
suit of the late forties, a little loud; a hat (a pale grey trilby) for the train.

**Dr Ernesto Fiore, 63.** `Last1/ErnestoFiore.png`. The pharmacist of the quarter, on the second
floor; cultivated, gentle, Imma's oldest friend in the house; for seven years he has sent the
Amitrano children their medicines free. Tall, slim, a little round-shouldered from the counter. A
long, fine-boned, kindly face, lined, a fresh pinkish-olive complexion (the same healthy tint as the
others), a high forehead, a long thin nose, **round gold-rimmed spectacles with clear lenses**, mild
grey-brown eyes plainly visible through them, a small neatly clipped **white moustache**, a faint,
courteous, tired smile. Hair: **silver-white, thin, neatly combed back** from the temples. Dress:
**a white pharmacist's coat, buttoned, with a narrow collar, over a grey waistcoat**, a white shirt
and a **dull bottle-green tie**. Nothing in his breast pocket. *Distinguishing:* the silver hair,
the gold spectacles and the white coat. *Why it is fair:* the coat is his trade and public; he is
lit and posed exactly like the others and is not made the oldest-looking, the palest or the most
watchful.
**In 1949 (56):** the hair dark grey and fuller, the moustache grey, the same spectacles; on a
Sunday **a dark grey three-piece suit** and a plain dark tie (the pharmacy was shut: no white coat
that day); a grey felt hat in hand on the stair (closing comic panel 3).

**Conan Christie, 42.** `Last1/ConanChristie.png`. The former detective sergeant of the Glasgow
police, born in Naples, son of the house; the player's partner. **The same man as in every case: the
face of his base picture `game/public/art/conan.webp`**: a lean, lined, sun-warmed face, bright
brown eyes with deep crinkles at the corners, a strong straight nose, **tousled dark brown hair
greying at the temples, a neat short dark beard flecked with grey**, a warm, quick, good-humoured
look; today the grin is held back to a small, rueful, steady smile ("today I am on the wrong side of
the table"). Dress, **for once fitting the year**: **a belted gabardine raincoat of the mid-1950s in
pale putty-beige**, open over **a dark brown suit**, a white shirt and a narrow dark knitted tie;
**a brown felt hat with a dark band**, worn a little back on the head. No cup, no hands, no card,
no notebook in the portrait. *Distinguishing:* the beard and the hat; the raincoat.
**In 1949 (35):** the same face, younger and fuller: the hair all dark brown with no grey, the beard
short, dark and close-trimmed; home on leave in the heat, **in shirt-sleeves rolled to the elbow, a
dark waistcoat unbuttoned, tie loosened**, his jacket on the back of his chair; at the stove with the
Neapolitan pot, a tea towel over one shoulder. At the courtyard naming (5:10 pm): the same, jacket
on, standing on the stair's first step. **In the epilogue (October 1956):** the raincoat and hat,
in a bar doorway with a small white cup on a saucer; on the night train and at his desk in Glasgow,
the same, hat off.

**Immacolata (Imma) Esposito, 66, the guide.** `Last1/ImmaEsposito.png`. Conan's mother, a widow,
on the first floor these forty years; small, straight-backed, quick, a face with humour and no
nonsense in it; found the watchmaker and wrote both petitions. Small and slight, a very straight back
and a lifted chin. A small, sharp, lively face, olive and finely wrinkled, laughter lines deep at the
eyes and mouth, **bright dark brown eyes, amused and level**, a narrow straight nose, thin lips with
the corners tucked in as if she were keeping a joke for later; the bright eyes and the crinkles are
her son's. Hair: **white, soft, drawn back into a neat small bun**, a little wave at the temples.
Dress: **a plain black dress** with long sleeves and a high neck, a narrow collar of **white
crocheted lace**, and at the throat **a small oval coral cameo brooch** (Torre del Greco coral, a
woman's head in profile); small gold drop earrings. No shawl, no apron, no rosary in sight.
*Distinguishing:* the small white head, the lace collar and the coral cameo.
**In 1949 (59):** the hair iron-grey, the same black, a white kitchen apron over it at the stove,
laughing.

**Vincenzo Capece, about 70 (the dead man; 1949 only).** No portrait. For the cold open and the
closing comic: the owner of the house, moneylender of the quarter; a hard, mocking, fastidious old
man. Heavy and thick-bodied, short-necked. A broad, fleshy, jowled face, sallow, heavy pouches under
**small, sharp, pale grey eyes**, a thick, drooping **grey moustache** stained a little with tobacco,
a bulbous nose, a mocking mouth. Hair: **bald on top, a fringe of white hair** round the back of the
head, cut short. Dress, at home on a Sunday: **shirt-sleeves held by elastic armbands, a black
waistcoat unbuttoned**, a collarless white shirt, dark trousers with braces, felt slippers; in his
waistcoat pocket **a gold pocket watch on a short gold chain** (dead since 2 September, its hands at
twenty past three; no wristwatch). Smokes Nazionali. Never shown dead with a wound; the finding is not drawn with
more of him visible than a shoulder and an arm across the desk, if at all.

**Others, for the comics and the case file only.** *Pasquale Imparato*, wine-shop keeper: sixties,
bald, big belly, a grey apron, shirt-sleeves. *Carmela Ruotolo*, laundress, Vico Storto: forties,
strong bare forearms, a headscarf, a washing basket and pegs. *Ciro*, the tobacconist's boy: about
twelve in 1949, thin, short trousers, a cap, a newspaper under his arm. *Buonocore*, watchmaker: an
old man with a loupe. *Dr Marino*, examining magistrate: fifties, grey suit, grey hair, never in a
1949 picture. The police of the Stella commissariato (1949): grey-green uniforms and caps. The
Poggioreale guards (1956): dark grey-blue uniforms, peaked caps. The vico's crowd: women in black
and print dresses, children, old men in caps; nobody named.

## Imma's dining room (`Last1/Crimescene.png`, the room the player walks)

The first floor, in the front wing of the house, over the street gate. Directions are the house's:
the courtyard and its stair are **north** of the room; the vico (Vico della Calce) is south; the
back lane, Vico Storto, runs along the east side of the house. September 1956, about three in the
afternoon: clear, warm light through the window, soft shadow inside.

A modest, very clean Neapolitan dining room of the 1930s, about five metres by four, kept the same
since: a high ceiling of plain whitewash with one small glass ceiling lamp, walls washed a pale
grey-green, a floor of old **hexagonal terracotta tiles** waxed to a dull shine.

Standing in the middle of the room, all the way round:

- **North (the window wall):** in the middle, **the window**: a tall pair of glazed casements
  standing open inward, wooden shutters folded back, a thin white curtain drawn aside. Through it,
  **across the small paved courtyard, the open staircase** of the back wing: grey stone flights
  rising in a zigzag with a plain iron railing, open to the courtyard on every flight and landing, up
  to the third floor, each landing with a door; **no one on it**. Above, a strip of pale sky. On the
  sill a pot of basil. Nothing else outside: the gate is directly under this wall and cannot be seen.
- **The table:** square in front of the window, its long side to it: a dark walnut dining table for
  six, **a white cotton cloth**, six rush-seated walnut chairs; **the chair facing the window**
  (Conan's chair) on the room side, **pulled out and turned a little, plain to see**, its back to
  the camera and its seat facing the window. On the table, **six things the player will tap, each
  well apart from the others, nothing stacked or overlapping** (the file as the detective is given
  it):
  - **the sergeant's statement**: a few handwritten sheets, pinned together at a corner;
  - **the gold watch**: **a gold pocket watch**, a round gold case with its ring (bow) and a short
    gold chain, **no strap**, lying open-faced on the cloth, **its glass broken** in a star, the hands
    at twenty past three;
  - **the court's box**: an open, low brown cardboard box of the kind evidence is kept in, its lid
    leaning against it; in it and just beside it: **the iron weight** (a black two-kilo weight of the
    bell shape used with shop scales, a ring on top, clean), **the powders** (a small folded white
    paper packet with a printed label, illegible, and **an unbroken red wax seal**), **an empty
    cigarette packet** (soft, white and blue, crumpled a little, no readable name) and **a typed
    inventory sheet**;
  - **the laundress's statement** (taken in 1956): one newer, whiter typed sheet with **a round
    stamp at its top corner** (illegible);
  - **the telegram**: a pale buff telegraph form with strips of pasted tape;
  - **the court's ruling**: a printed document of several pages, stapled, a small crest at its head
    (illegible).
  All writing tiny grey marks, unreadable. No cup, no glass, no bottle on the table.
- **East (the back of the room):** toward the window end, **the sideboard**, dark walnut with a
  marble top; on it **the Neapolitan flip coffee pot** (a *cuccumella*: two
  aluminium cylinders, one with a spout, one handle each), six small white coffee cups on saucers on
  a tray, and a sugar bowl. **No bottle.** Above it a small framed coloured print of the Madonna dell'Arco. Toward the
  south end of the wall, **the kitchen door**: a plain panelled door painted cream, **standing half
  open**, showing a glimpse of the kitchen's white-tiled wall and nothing else (no window seen from
  here).
- **South:** a plain wall with a tall walnut glass-fronted cabinet of good plates and glasses, and
  a framed studio photograph of a man in a 1920s suit (the late husband; a face, no writing). No
  calendar, no clock.
- **West:** **the door** to the hall, dark walnut, open; beside it a small armchair with a crocheted
  cover and a little round table with a lace cloth and a radio set, switched off.

**What must not appear:** any person, a body, blood, a second weight, an opened packet, a bottle
of anisette or any bottle, a drinking glass on the table or sideboard, a burnt-out cigarette, money, keys, a clock, any legible line,
any figure on the stair, police tape, evidence markers.

**For the photograph:** taken from the room's south-west corner, by the hall door, at eye height,
looking north-east: the table and its papers in the foreground-left, the open window behind it with
the empty stair across the courtyard, the chair facing the window plain in front of it, the sideboard with
the coffee pot on the right, the kitchen door half open at the far right (the back of the room). Daylight from the window.

## The other places (for the comics)

- **The courtyard.** Small, square, paved with grey volcanic flags, a drain in the middle, a stone
  trough and a fig in a tub. **South:** the arched street gate, two big brown wooden leaves shut,
  with **the wicket**, a small door cut in the right-hand leaf, and an iron key; inside the arch, on
  the left (east), **the porter's lodge**: a glazed door and window with a lace curtain and a chair
  outside it. Beside it Amitrano's workshop, shutters down. **North:** **the open stair**, grey stone,
  iron rail, zigzagging up the back wing to the third floor, every flight and landing open to the
  courtyard. Walls of flaking ochre and grey plaster, green shutters, washing on a line high up, a
  square of sky. In 1949 at 5:10 pm the vico crowds at the gate; at the gathering in 1956 the five,
  Imma and two guards stand in it in afternoon light.
- **Capece's study, third floor.** The front of the top floor, over the vico. **South:** a pair of
  glazed doors onto **a narrow iron balcony** over the street, a coil of cord and **a wicker basket**
  on the balcony floor; the wine shop and its bench below and across. **The desk** in the middle,
  heavy, dark, square, its back to the balcony, a leather-covered chair, an ashtray, an inkstand, a
  green-shaded lamp, a small private ledger. **East:** **the strongbox**, a squat iron safe painted
  dark green with a brass handle and keyhole, on a low stand. **West:** shelves and **the scales**:
  a pair of brass-panned merchant's scales on a stand, with a row of black iron bell weights in
  sizes beside it. A crucifix, a framed land map (illegible), a dark wardrobe. Brown and dim, the
  shutters half closed against the sun. Whenever the strongbox is open: its door swung out, notes in
  a row of folders. Never shown with the body bloodied.
- **Imma's kitchen, at the back of her flat.** Small, white-tiled to shoulder height, a terracotta
  floor. **East:** a window on Vico Storto: across the narrow lane, washing lines and the
  laundress's balcony. **Along the north wall: the stove**, a masonry range faced with blue-and-yellow
  majolica tiles, with charcoal holes and one two-ring gas burner, **the Neapolitan pot** on the
  flame; copper pans on the wall, a string of garlic. A scrubbed table with a cake on a plate and a
  knife beside it, a tray with cups. The door to the dining room in the west wall; from the stove you
  cannot see it (your back is to it).
- **Imparato's wine-shop bench.** Across the vico from number 9's gate, a low dark doorway hung with
  a bead curtain, barrels inside, **a long wooden bench** against the wall outside, a small table
  with a straw-covered flask and a thick glass. From it: the gate of number 9 straight opposite and,
  three floors up, Capece's balcony.
- **The gate of Poggioreale.** A long, high, grey prison wall, a massive arched gateway of grey stone,
  **a great iron-studded gate with a small wicket door**, a guard. A wide cobbled road in front,
  plane trees, and across it a small bar with a striped awning and an open doorway. Grey October
  morning, pale and soft.
- **The visiting room at Poggioreale** (if a picture needs it): a bare whitewashed room, a long
  wooden table, a grille, a barred high window; a guard at the door.
- **The night train compartment.** An Italian railway second-class compartment of the mid-1950s:
  brown leatherette seats for six, wood-panelled walls, a luggage rack of brass and netting, a small
  fold-down table under the window, rain streaks on the black glass, the reflection of a small lamp.
  Conan by the window with a cup; the seat opposite empty.
- **Conan's desk in Glasgow** (as on the game's desk screen, `game/public/art/desk.webp` and the
  `arc/` props): a dark walnut desk with a worn **dark green leather blotter**, a brass lamp at the
  top left throwing warm light, the edges in shadow; on it his cream speckled stoneware mug, the
  Italian coffee tin, the cutting, the wallet; rain on a tall window behind. In this case's pictures
  it is in the hand-tinted look like everything else.

## Exhibits as objects (for close-ups)

1. The sergeant's statement: two typed sheets, a signature, a stamp (illegible).
2. The watch: as above; with it one sheet and a small torn page of a repair book.
3. The surgeon's report: two typed sheets.
4. The study as found: the strongbox inventory, a long typed sheet; and in pictures of 1949 the
   desk with the sealed packet, an empty packet of Nazionali (a white-and-blue cigarette packet, no
   readable name), one cigarette burned out whole to a long grey ash in a glass ashtray; on the
   floor the weight.
5. to 8. Statements (Imparato, Ruotolo, Ciro, Russo): typed sheets, Ruotolo's newer and whiter.
9. The telegram: a buff form with pasted tape strips.
10. The Court of Cassation's ruling: printed sheets with a crest.
