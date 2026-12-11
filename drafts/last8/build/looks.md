# Mine (last_8): how everyone and everything looks

**Portrait files (the case-file writer uses exactly these):**

- s_001 Assunta Cuomo: `Last8/AssuntaCuomo.png`
- s_002 Gennaro (Rino) Amato: `Last8/RinoAmato.png`
- s_003 Lucia Serra: `Last8/LuciaSerra.png`
- s_004 Carmine Lo Russo: `Last8/CarmineLoRusso.png`
- s_005 Conan Christie: `Last8/ConanChristie.png`
- The guide, Immacolata (Imma) Esposito: `Last8/ImmaEsposito.png`
- The scene photograph: `Last8/Crimescene.png` (Imma's kitchen, the room the player walks).
- Style samples (not used by the game): `Last8/samples/`.

The ruling description of faces, dress and place for every picture of this case: the portraits, the
guide, the scene photograph, the case file's `description`s, the cold open, the closing comic, the
epilogue and the panorama. Naples, Saturday 19 September 2026, the feast of San Gennaro. Vico della
Calce 9, Rione Sanità: an old tenement of four floors round a small paved courtyard, grey-yellow tufa
and flaking ochre plaster, an arched street gate, one stair. Rain over the centre from 4:50 to 6:20,
then a dry, washed, bright late-summer day, about 24 degrees. **Portraits show people as they are on
the day of questioning**, dressed as they were that day.

Dress is Naples in September 2026 for ordinary people: light cotton, a cardigan or a light jacket for
the early morning, nothing smart, nothing fashionable, nothing with a visible brand. Nobody is a
caricature: no stage Neapolitan, no gangster, no mandolin, no pizza, no washing-line-and-Vesuvius
postcard, no horn charm, no lottery cliché. The case must not read as a verdict on the city (backbone,
"Tone"): Lucia blew the whistle, Assunta is honest and poor, Imma and the women of the feast are
painted with affection, the inspector is fair.

**No legible writing anywhere, in any picture.** Not on the tell-tale dates, the fob log, the box
file's spine, the binders in the office, the memorandum, the entryphone's name cards, the key boxes,
the bakery's till, its shop window or sign, a receipt, a car park ticket, a telephone screen, the
fitness band's screen, a police car or uniform, a street name plate, a poster, a newspaper or a
devotional picture. Shapes only: tiny brown marks that cannot be read. No numbers that can be read on
any fob or key.

## The look

Owner's decision, with the backbone: a painted ex-voto, the small votive pictures on wood that
Neapolitans give to a saint for a grace received, in the plain hand of a sign-painter. Unlike every
case so far (add to the list in BUILD.md: "last 8, Neapolitan painted ex-voto on wood, oil and
tempera under old varnish"). It suits a case about a house spirit, a saint's day and a favour
granted. Its risk is the faces: naive painting turns people into dolls. So the faces are painted
with the care of the better ex-voto painters and of small devotional portraits, and only rooms and
objects keep the flat, naive manner. This is the `shared.style` text of the cast, comic and scene
files, and the style in the panorama prompt and `closeups.common`, word for word:

Look and finish: a Neapolitan ex-voto, one of the small votive pictures that the people of Naples hang in a sanctuary to thank a saint for a grace received, painted in our own day in the old manner: oil and egg tempera on a small panel of old wood, by the plain, sincere hand of a provincial sign-painter. Rooms, streets and objects are painted in his naive manner: simple honest drawing, flattened space with simple, slightly tilted perspective, floors and tables that tip a little towards the viewer, every shape clearly outlined in a thin dark line and filled with strong, flat, matte colour (brick red, yellow ochre, a deep sky blue, sage and olive green, chalk white, soft black), the whole picture gone a little warm and brown under an old, slightly yellowed varnish, with a fine craquelure of hairline cracks over the whole surface and the grain of the wood faintly showing through in places. Present-day things are painted in that same old manner, flat and plain, as real ex-votos paint motor cars and hospital beds: a mobile telephone, a plastic key fob, a wheeled suitcase, a gas cooker. Faces are where the painter takes the most care, like the better ex-voto painters and the makers of small devotional portraits: each face is a true likeness of one particular grown-up person, with natural adult proportions and its own shape of head, nose, eyes, mouth, lines and age, modelled softly in warm flesh tones with gentle shading, the eyes clear, alive and looking out, the expression calm, serious and dignified; a face you could recognise again in a crowd. Never a doll, a puppet, a cartoon, a caricature or a child's drawing: no oversized heads, no round doll eyes, no rosy spots on the cheeks, nothing grotesque or comic. Hands, when they show, are plain and believable, each with four fingers and a thumb. The light is quiet and even, from one side. No lettering of any kind: none of the initials, dates, captions or inscriptions that real ex-votos carry, no painted plaque or strip of text along the bottom, no signature, no numbers; any writing on paper, plaster or a sign is only a few tiny brown marks that cannot be read. No saint, Madonna, angel or vision in the sky or in any corner. The painting runs to every edge of the frame: no painted border, no wooden frame, no edge of the panel showing. Not a photograph, not a digital illustration, not a 3D render, not a cartoon: a small, sincere painting on old wood.

How it is used, picture by picture: the painter keeps his colours, so the same things are the same
colour in every picture. Assunta's housecoat pale yellow with red and pink roses; Lucia's kerchief
red; Rino's jacket rust-orange; Lo Russo's pullover bottle-green, and his work jacket (closing comic
only) cobalt blue; the raincoat pale stone-beige; Conan's lent cardigan charcoal grey; Imma black with
white lace and coral. In rooms: plaster ochre and cream, grilles dark green, the courtyard flags grey,
majolica blue and yellow, the coffee pot dull aluminium, paper unpainted cream. Skin warm and natural
on everyone, the same warmth on every face. Nothing glows, nothing is neon, no picture is brown all
over: the varnish warms the colour, it does not drown it.

**Conan's outfit** (`game/art/prompts.json`, `partner.outfits.last_8`, made later) takes as its
`look`: "Painted as a Neapolitan ex-voto on old wood: oil and tempera in the plain hand of a
sign-painter, flat strong colour gone warm under old varnish, fine craquelure; his face painted with
care as a true likeness, adult and dignified, plainly himself. No lettering. Not a photograph."

## Fair play: what is evidence, and what must never be drawn

- **The five and the guide are on a level.** The same plain flat background (a faded sky blue,
  paler towards the bottom, as the sky of an ex-voto), the same quiet light from the left, the same
  calm look straight out at the viewer, the same warmth of skin, the same head size. Nobody is lit
  from below, shadowed over the eyes, sweating, flushed, greyer or more drawn than age and life
  explain. Head and shoulders, cut at the upper chest. **No hands and nothing held in any portrait.**
- **Lo Russo (the killer) is drawn no harder, colder or more sinister than the others.** A tired,
  careful, polite man; his spectacles clear and the eyes fully visible. **His portrait shows nothing
  blue, no work jacket, no tool, no bag, no file, no keys, no measuring tape.** Not paler, not in
  shadow, not looking aside.
- **The blue work jacket appears in no picture before the verdict.** It is the closing comic's
  (the landing at 6:12, the kitchen, the landing at 6:46). Assunta's and Rino's accounts carry it in
  words. No other man in any picture of the case wears blue workwear; police uniforms are dark navy
  and plainly police.
- **Conan is the only bearded man in the case.** Everyone else is clean-shaven (Lo Russo's "I swear
  to the beard" must point nowhere but at Conan).
- **Assunta's keys hang on a string, never on a ring, and there is no fob among them** (she had no
  fob in her hand at 6:50: Rino held the gate for her).
- **The raincoat is one coat** (below). Before the verdict it is drawn only: on Conan in the
  kitchen and hall (cold open), and empty on the hook only if a picture shows the hall before 7:25
  (none should). After the police take it, it appears in no picture of the day of questioning. It is
  never on Conan in his portrait.
- **What must NOT appear in any picture before the verdict** (portraits, scene photograph, panorama,
  close-ups, cold open):
  - the surveyor in Imma's kitchen, on the first-floor landing, or anywhere near Imma's door; the
    surveyor in a blue work jacket;
  - anyone carrying a box file, a binder or a tool bag on the stair or in the courtyard;
  - a hammer or a chisel anywhere (the club hammer appears only in the closing comic);
  - the administrator's ring of keys, fob 01, or any loose key in the flat, the courtyard or the lane;
  - Assunta inside Imma's flat (she "goes in only when asked"); Assunta at the bakery;
  - Rino's guests, wheeled suitcases in the courtyard, Rino at the gate in early light;
  - Lucia in the office, or a fob at the office door;
  - a body in clear view: at most a shoe and a trouser leg on the kitchen floor beyond the table,
    or a covered shape, never a face, never a head;
  - blood, a wound, a stain, chalk, police tape, evidence markers, a weapon;
  - cracked tell-tales (before the verdict the three glasses are drawn whole);
  - any clock showing twenty-five past seven, or any clock time at all in the cold open;
  - any readable lettering or number; any real person, brand, logo or real shop;
  - a saint's figure, a munaciello figure or any little monk anywhere (the monk is never shown).
- **The cup by the chair is never in anyone's hand before the verdict.** The cup in Conan's hand
  at 7:44 (exhibit 0) is a second cup he took from the dresser and filled from the pot he made.

## The people

All seven are clearly different at thumbnail size: a small grey-curled old woman in a yellow
flowered housecoat with keys at her throat (Assunta); a young lean man with a black quiff in a
rust-orange jacket (Rino); a tall woman in a white baker's jacket with a red kerchief over dark hair
(Lucia); a grey, thinning, bespectacled man in a bottle-green pullover (Lo Russo); a bearded man in a
too-big charcoal cardigan (Conan); a tiny white-haired old woman in black with a lace collar and a
coral cameo (Imma). The dead man: short, stout, dyed-dark hair, a pale raincoat.

**Assunta Cuomo, 66.** `Last8/AssuntaCuomo.png`. The doorkeeper's daughter; cleans the holiday
flats; lives in the basso by the gate without a contract. Small (about 1.52 m), plump and soft,
round-shouldered, short-necked. A round, brown, weathered face, soft full cheeks, a small snub nose,
**dark brown eyes, worried and kind,** under thin arched grey brows, deep lines from nose to mouth, a
wide mouth with thin lips pressed together, **a small brown mole on her left cheek beside the nose**;
small plain gold studs in her ears. Hair: **short, iron-grey, set in tight curls** by a home perm.
Dress: **the flowered housecoat**: a knee-length, front-buttoned cotton housecoat with short sleeves,
a small round collar and two patch pockets, **pale yellow, printed all over with big red and pink
roses and green leaves**, a little faded from washing; flat black slippers; at dawn, a thin brown
cardigan over it (comics only). **The keys:** a plain white cotton string round her neck with three
keys threaded on it, hanging at her breastbone: **a long old iron key with a plain round bow** (Imma's
spare, the same pattern as Imma's own), **a brass key of the ordinary modern cut** (her basso; so it is in the portrait), **a small modern steel
key**; no ring, no fob. A thin gold wedding ring (comics only). *Distinguishing:* the yellow rose
housecoat and the keys at her throat; the tight grey curls. The baker's description ("small, a
flowered housecoat, keys on a string round her neck") must fit her portrait at a glance.

**Gennaro (Rino) Amato, 34.** `Last8/RinoAmato.png`. The host: four holiday flats in the house;
lives at Capodimonte. Of middle height, lean and quick, a runner's build. A narrow, tanned, mobile
face, a long jaw, a slightly crooked nose (broken once at football), **quick dark eyes**, thick black
brows, a ready salesman's half-smile that is not quite at ease. Clean-shaven, close-barbered. Hair:
**thick black hair, short at the sides, a little wavy and swept up and back on top** (as in the
portrait). Dress: **a light zip jacket of
rust-orange cotton** open over **a plain white T-shirt**, dark jeans, white trainers with no
markings; a cheap steel watch; in the comics, a car key with fob 09 (a black teardrop fob) clipped to
his belt loop, and his telephone always in his hand. *Distinguishing:* the youngest man; the black
quiff and the rust-orange jacket.

**Lucia Serra, 39.** `Last8/LuciaSerra.png`. The baker; owns the second-floor flat; leads the
owners against the administrator. Tall (about 1.75 m), broad-shouldered, strong-armed from the
ovens, upright. A long oval face, **strong straight dark brows**, hazel eyes, direct and tired, a
long straight nose, a firm wide mouth, a scatter of freckles over the nose, **a fine white dusting of
flour at the hairline** (she is questioned at the ovens). Hair: **thick dark chestnut-brown, tied up
in a knot under a red cotton kerchief** knotted at the nape, a few loose strands. Dress: **a white
cotton baker's jacket with short sleeves**, buttoned at the side, the collar open; no apron in the
portrait; no jewellery but small silver hoops. *Distinguishing:* the white baker's jacket and the red
kerchief; the strong brows.

**Carmine Lo Russo, 51.** `Last8/CarmineLoRusso.png`. The surveyor (geometra), third floor. **The
killer**; drawn exactly as fairly as the others. Of middle height, spare and narrow-shouldered,
neat, held a little stiffly. A long, narrow, lined face, clean-shaven and close-shaved, an olive
complexion of the same warmth as everyone's, **thin steel-rimmed rectangular spectacles with clear
lenses**, deep-set grey-brown eyes plainly visible through them, a long straight nose, a thin, closed,
patient mouth; the tired, courteous look of a man who thinks he is the only professional in the
building. Hair: **thinning grey-brown, receding at the temples, cut short and combed neatly to the
side.** Dress for the portrait (Saturday, in his study): **a bottle-green V-neck wool pullover** over
**a cream-white shirt with a button-down collar**, no tie. Nothing in his hands, nothing in a pocket, nothing
blue. *Distinguishing:* the spectacles, the receding grey hair and the green pullover.
**In the closing comic only, that dawn:** **the blue work jacket**: a hip-length work jacket of
**cobalt-blue cotton drill**, faded at the seams and cuffs, a pointed collar, five front buttons,
**two flapped breast pockets and two lower patch pockets**, worn over the same white shirt with grey
work trousers and brown leather work shoes; **a black canvas tool bag** with two handles and an open
mouth. At 6:55 (Rino's account) the same jacket, **the box file** under his left arm.

**Conan Christie, 42.** `Last8/ConanChristie.png`. The player's partner, here one of the five: the
man in the coat. **The same man as in every case: the face of his base picture
`game/public/art/conan.webp`**, made from it as the reference for the face, as in `last_1`: a lean,
lined, sun-warmed face, **bright brown eyes with deep crinkles at the corners**, a strong straight
nose, **tousled dark brown hair greying at the temples, a neat short dark beard flecked with grey**.
Today the grin is held back to a small, steady, rueful smile, warm and direct. **No hat** in this
case: he came with nothing, and only a coat was on the hook. **At the commissariato (the portrait):**
the police have taken the raincoat as evidence; he wears **a lent cardigan that is not his size: a
heavy, plain charcoal-grey wool cardigan (under the varnish it reads a warm brown-grey: paint it so) with a shawl collar and five dark buttons, a size too big,
the shoulders sliding past his own and the sleeves too long**, lent from a duty officer's locker,
buttoned over **the plain white shirt he was found in, open at the neck**, no tie. **At the
gathering** in his mother's kitchen he is still in the same lent cardigan (the police brought him
from the commissariato); **that evening** (epilogue) his old brown corduroy jacket. No badge, no
lettering, no lanyard on it. No cup, no hands, no card, no notebook, no handcuffs in the portrait.
*Distinguishing:* the only beard in the case; the big grey cardigan.
**In the kitchen and the hall (cold open, closing comic panel 6):** **the dead man's raincoat**, a
size wrong for him (made for a shorter, stouter man): too wide at the shoulders, which droop past his
own, loose round the middle, the sleeves stopping short of his wrists, the hem only just above his knee; over the white shirt and dark trousers;
damp at the shoulders. At 7:44: a small white espresso cup in his hand (the second cup, from the
dresser). **In the epilogue:** his old brown corduroy jacket that his mother kept ten years, which
fits; in panel 2 (2016, aged 32) clean-shaven, in a white vest.

**Immacolata (Imma) Esposito, 71, the guide.** `Last8/ImmaEsposito.png`. Conan's mother; first
floor; one of San Gennaro's "relatives", fetched from the front pews. If the lead wishes the arc
to keep her face, `Last1/ImmaEsposito.png` may be given as the reference for it, five years older.
Small and slight (about 1.50 m), a very straight back and a lifted chin. A small, sharp, lively face,
olive and finely wrinkled, laughter lines deep at the eyes and mouth, **bright dark brown eyes, amused
and level** (her son's eyes and crinkles), a narrow straight nose, thin lips with the corners tucked
in as if keeping a joke for later. Hair: **white, soft, drawn back into a neat small bun**, a little
wave at the temples. Dress, **her church black for the feast**: a plain black dress with long sleeves
and a high neck, **a narrow collar of white crocheted lace**, at the throat **a small oval coral cameo
brooch** (a woman's head in profile); small gold drop earrings. No shawl, no apron, no rosary in the
portrait (a rosary in her hand in epilogue panel 4 only). *Distinguishing:* the tiny white head, the
lace collar and the coral cameo.

**Ettore Malinconico, 58, the dead man.** No portrait. Closing comic only (and at most a shoe in the
cold open): the building's administrator. **Short (about 1.65 m) and stout**, thick in the waist and
neck. A round, heavy-jowled, pink-olive face, clean-shaven, small shrewd dark eyes, a short broad
nose, a full mouth with a smooth, confident smile, a double chin. Hair: **thinning, dyed a flat dark
brown, combed straight back**, grey showing at the temples. Dress: **the raincoat** (below) over **a
mid-grey single-breasted suit jacket**, a pale blue shirt open at the collar, no tie, grey trousers,
black shoes; on his left wrist **a plain black rubber fitness band** with a small dark screen (no
lettering). In the jacket's inside pocket, **the ring** (below). **Never shown dead in close view:**
in closing comic panel 4 he is below the edge of the frame.

**The raincoat (one coat; it is evidence).** A **pale stone-beige** cotton gabardine trench coat,
**double-breasted with a belt and buckle**, shoulder straps, a storm flap, plain horn buttons,
knee-length on its owner. Cut for a short, stout man: on Conan it is too big at the shoulders and loose
round the middle, yet short in the sleeves and at the hem. At 6:12 to 6:30 wet and dripping; at 7:25 damp at the shoulders. Its
pockets hold the wallet and the telephone, never drawn out before the verdict. This is the coat Conan
is found in.

**Others, for the comics and the case file only.**
*Inspector Daniela Greco*: about 45, tall, dark hair in a low ponytail, a calm, intelligent, fair
face; plain clothes: a dark grey jacket over a white T-shirt, dark trousers, her badge a small shape
on her belt (no lettering). The police: Polizia di Stato dark navy uniforms, plain, no readable
lettering; a car shown only as a dark shape at the end of the lane. *The baker of Via Vergini*: about
60, big, bald, a grey moustache (the one moustache in the case, never near the stair), a white apron.
*Rino's guests* (closing comic, if at all): a young German couple with two wheeled suitcases, faces
turned away. The feast: old women in black at the cathedral, a few strings of festival lights in the
lane; nobody named.

## Objects that are evidence (drawn the same in every picture)

- **The door's lock.** An old **box lock** screwed to the inside face of Imma's door at waist
  height: a flat rectangular box of **black-painted iron** (about 20 by 12 cm) with a keyhole, and
  below it **a square-ended brass bolt** that slides out sideways into **an iron keeper** screwed to
  the door frame. The bolt is in plain sight: **half out on one turn, fully out on two.** No latch,
  no handle bolt, no chain, no modern lock beside it. The key fits from either side; on the landing
  side only a plain keyhole in a small brass plate. **The keys that lock it** (Imma's, the spare,
  the ring's copy) are all alike: **a long old iron key with a plain round bow and a simple bit.**
  Scene photograph and panorama: the bolt **half out** (Imma has given it her one turn, as she
  shows the detective), no key in the lock. Cold open (7:40): fully out.
- **The hook.** In the hall, on the wall just to the right of the door as you face it from inside:
  **a single old brass double coat hook** on a small dark wooden board. Empty on the day of
  questioning (the coat is with the police).
- **The three tell-tales.** A single crack in the plaster runs from the top left corner of the
  kitchen window diagonally up and to the left towards the ceiling, about a metre long, thin and dark.
  Across it, at right angles, spaced along it (low, middle, high): **three small strips of clear glass,
  each about the size of a microscope slide, fixed at both ends with a grey blob of resin.** Beside
  each, on the plaster, **a date pencilled in grey**: shapes only, a few tiny marks, never readable.
  Before the verdict, all three glasses whole and clean. In closing comic panel 2: the old ones
  **cracked across the middle**, being chipped off; three whole ones going up. **Under the window on
  the floor (scene photograph, panorama):** three thin slivers of glass, small, catching the light.
- **The club hammer.** A short-handled steel lump hammer, about a kilo, **a heavy square-faced head**
  (two flat square faces), a plain wooden handle. Closing comic only: on the table (panels 2, 3),
  held low at his side (panel 4). Never touching a person.
- **The bolster chisel.** A broad flat-bladed steel chisel with a plain grip. Closing comic only.
- **The box file.** **A fat dark-red cardboard box file** with a black cloth spine and a white
  spine label marked with a few illegible brown strokes. In the office, a row of the same on a grey
  steel shelf, **with one gap**. Carried only in the closing comic, if at all.
- **The cup.** **A small, thick white china espresso cup on a white saucer**, full of black coffee,
  on the table at the corner nearest **the chair at the end of the table**. No spoon. Full and cold
  in the scene photograph and panorama; full in closing comic panels 2 and 4.
- **The coffee pot.** **A Neapolitan flip coffee pot** (cuccumella) of dull aluminium, two
  cylinders, one with a spout, a black handle, on the front burner of the stove.
- **The grilles.** Every window of Imma's flat has **an iron grille of plain vertical bars with two
  horizontal bands, painted dark green**, fixed outside the frame; the bars too close for a hand
  holding anything bigger than a key to pass, and nobody could pass them.
- **The key fobs.** All alike: **small black plastic teardrop fobs with a steel ring**, no colour
  code, no readable number. Rino's (09) on his car key; Lucia's (07) loose in a kitchen drawer (never
  shown before the verdict); fob 01 on the ring.
- **The ring (administrator's).** A big steel split ring with about a dozen keys, one long iron key
  like Imma's among them, a small flat office key and fob 01. **Closing comic only.**
- **The fitness band.** Plain black rubber, a small dark screen, no lettering.
- **The kitchen clock.** A plain round wall clock, white face with simple black strokes for the
  hours (no numerals) and black hands, a thin red rim. Scene photograph and panorama: the hands at
  about **ten past three** (the detective's afternoon; no time the case uses). Closing comic: the panel's own time. Never
  twenty-five past seven before the verdict.

## Imma's flat (the kitchen is `Last8/Crimescene.png`, the room the player walks)

**As painted** (`Last8/Crimescene.png`, kept take 2; the panorama and close-ups keep it): seen from
the west wall, the window and grille on the left with the crack and the three glass strips high on the
wall above it (the dates as two or three small strokes) and the slivers on the floor at bottom left; the
walnut dresser in the far left corner with the young man's photograph; on the far wall the round clock
(ten past three) over the tiled niche with the red votive light and the bay; the empty chair at the far
end of the table and the cup by it; to the right the white kitchen door open on the hall, the front
door beyond with the black box lock and its brass bolt half out into the keeper, and the empty brass
double hook on the wall to its right; on the right wall the white cooker with the aluminium flip pot,
copper pans and garlic, the sink; the printout clipped at the near end of the table; the bare floor
between table and cooker. Yellow-ochre walls, a red-and-white checked oilcloth, green chairs,
terracotta floor.

First floor, the front wing over the street gate (as in her house in every century). Directions are
the house's: **the courtyard is north** of the kitchen; the vico is south; **the stair rises in the
south-east corner of the courtyard, beside the gate arch**, so the first-floor landing is just east of
Imma's flat. The day of questioning: early afternoon, clear sunlight in the courtyard, soft daylight
in the kitchen from the north window. The body has been taken away; the flat is as the police left
it, with the inspector's printout on the table.

**The hall.** Small and nearly square (about two and a half metres), **between the kitchen (west) and
the landing (east)**. **East wall: the front door** from the landing: an old panelled wooden door
varnished dark brown, **the box lock** on its inside face, the bolt half out. **On the same wall, just
to the right of the door as you face it from inside: the hook** (above), empty, and under it nothing
(no umbrella stand, no shoes). **West wall, straight opposite the front door: the kitchen door**, a
white-painted panelled door with a pane of frosted glass in its upper half, standing open, so that
**from the kitchen you see straight across the hall to the front door, the lock and the hook**, and
from the hook you look straight into the kitchen. **South side:** the doors of the two back rooms
(bedroom and the second room), white, shut. **North side:** a small walnut console with a lace mat and
a dish for keys, **empty**. Floor of old **patterned cement tiles** (grey, ochre and white). A brass
ceiling lamp. No mirror.

**The kitchen.** About four metres by three and a half, a high ceiling washed white, walls of old
cream-ochre plaster, **majolica tiles of blue and yellow** to shoulder height behind the stove and
sink, a floor of old **hexagonal terracotta tiles**. Standing in the middle, all the way round:

- **North (the window wall):** left of centre, **the window**: a pair of glazed casements standing
  open inward, **the dark green iron grille** outside, a white half-curtain drawn back, a pot of basil
  on the sill. Through it, the bright courtyard: ochre walls and green shutters opposite, a strip of
  sky. **Above the window, the crack and the three tell-tales** with their pencilled dates (above).
  **On the floor under the window, the three slivers.** To the right of the window (towards the east
  corner), **the kitchen dresser** (credenza): a dark walnut cupboard with two drawers, a marble top
  and a glass-fronted rack above, white cups and plates on its shelves, and on its top **a small
  silver-framed photograph of Conan at thirty-two, clean-shaven, smiling** (Lucia knows him only from
  it).
- **East:** at the north end, **the chair at the end of the table** stands with its back to this
  wall; above it and a little to the left, at shoulder height, **the little niche**: a small arched
  recess in the wall, edged with blue-and-yellow tiles, holding **a red glass votive light (unlit) and
  a sprig of dried bay**; nothing else, **no figure**. Higher on the same wall, **the kitchen clock**,
  its hands at about **ten past three**. At the south end, **the door to the hall**, standing wide
  open, and through it, straight across the small hall, **the front door with the box lock (the bolt
  half out: Imma has given it her one turn) and the empty brass hook** on the wall just to its right.
- **The table:** in the middle of the room, its long side to the window, running east-west: **a plain
  scrubbed wooden table covered with a red-and-white checked oilcloth**, five rush-seated wooden
  chairs painted dark green: two on the window side, two on the stove side, and **the chair at its
  east end**, pushed in, empty (the chair nobody sits in). **At that end, by that chair: the cup** on
  its saucer. **At the other (west) end, well away from the cup: the inspector's printout**, two or
  three printed sheets with a paper clip, tiny unreadable lines. Nothing else on the table.
- **South:** **the stove**: a plain white four-burner gas cooker with an oven, **the coffee pot** on
  its front burner; beside it a short marble counter with a white sink and a draining rack with two
  plates; a string of garlic and two copper pans on the tiled wall above. (No window on this wall.)
- **The floor by the table:** between the table and the stove, about the middle of the table's
  south side, **bare tiles** where the administrator lay: no body, no mark, no stain, no chalk, no
  marker. (In the cold open, from the hall, this is the left of the picture: the shoe at the edge.)
- **West:** a tall painted pantry cupboard and a chair; the camera's wall.

**What must not appear in the kitchen:** any person; a body; blood or a stain on the floor; a hammer,
a chisel, a tool bag, a box file, keys (none in the lock either), a fob, a ring; a raincoat, in the
kitchen or on the hook; a second cup on the table (other cups only on the dresser shelves); cracked
tell-tales; a readable date; a clock at any time the case uses (6:12 to 7:55); police tape, markers or
chalk; any figure in the niche.

**For the photograph** (1536x1024): taken from the middle of the west wall, at eye height, looking
east along the table: the table running away from the camera through the middle, **the printout on
its near end**, **the empty chair at its far end with the cup by it, plain to see**; on the left wall
the window with its grille, the crack and the three tell-tales (seen a little from the side) and the
slivers below, the dresser beyond; on the far wall the niche and the clock, and to the right of them
**the open door to the hall, with the front door, its box lock and the empty hook seen through it**;
on the right the stove with the pot, and **the bare floor between the table and the stove**.
Daylight from the window.

## The other places (for the comics and close-ups)

- **The courtyard.** Small and square, paved with grey volcanic flags, a drain in the middle, a fig
  in a tub, washing high up, a square of sky; walls of flaking ochre and grey plaster, green shutters.
  **South: the arched street gateway** (Imma's flat is over it), closed by **a tall gate of dark iron
  bars** with a small pedestrian door in it; inside, beside the door, a plain push-button to go out.
  **On the street side of the gate:** the **entryphone**, a vertical steel panel with a speaker grille
  and a column of small buttons with name cards (illegible), and beside it **the fob reader**, a small
  black square pad with a tiny red light. **West, just inside the gate: Assunta's basso**, a low door of
  green-painted wood with a glazed upper half and a white lace curtain, a rush chair outside it and two
  pots of geraniums. **East, just inside the gate: the foot of the stair**, an archway. **Further along
  the west side: the condominium office**, a modern door of grey metal and frosted glass with its own
  **fob reader** beside it. **North:** the doors of the two ground-floor holiday flats, freshly painted
  white, and by each and at the foot of the stair **Rino's key boxes**: four small black metal key
  safes with combination dials (no readable figures) fixed to the wall at shoulder height.
- **The stair.** Grey stone treads with worn edges, whitewashed walls, a plain dark iron railing
  round **an open well** in the middle, so that from the third floor you look straight down past the
  landings to the first. **The first-floor landing:** Imma's door (dark brown, a brass keyhole plate,
  a doormat), a small window onto the courtyard. Lit by daylight from a skylight at the top. **Before
  the verdict, nobody on the first-floor landing, and nobody on the stair carrying anything.**
- **The office** (closing comic, if needed): a small room, a desk with a computer screen (dark), grey
  steel shelves of the dark-red box files by year with one gap, a calendar (blank shapes), a window
  with a grille onto the courtyard.
- **The lane, Vico della Calce.** Narrow, paved with dark basalt slabs, tall old houses of tufa and
  ochre plaster with balconies and washing, scooters parked against the walls (no brand), a few
  strings of festival lights for the feast. Wet and shining before 6:20; dry and bright after.
- **The bakery in Via Vergini.** A busy market street of the Sanità. A narrow old bakery: a glass
  counter of bread and pastries, a short bar counter with a chrome espresso machine (no brand) and a
  till, a few stools; through a doorway at the back, **the ovens**, in sight of the shop, where Lucia
  works. No sign that can be read. (Assunta is never shown here before the verdict.)
- **The commissariato room** (cold open, if needed): a plain room with pale green walls, a grey
  table and two chairs, a window with a white blind, a fan. Conan in the grey cardigan; Greco opposite.
- **Conan's desk** (epilogue panel 9), as on the game's desk screen (`game/public/art/desk.webp`),
  in this case's painted look.

## Exhibits as objects (for close-ups; numbered from 0 as in the case file)

0. The man in the kitchen: Greco's note, typed sheets (illegible). Hotspot: the empty hook in the hall,
   seen through the kitchen doorway.
1. The dead man: the fitness band; the doctor's page (illegible). Hotspot: the bare floor by the table.
2. The fob log: the inspector's printout on the west end of the table, columns of tiny marks.
3. The door: the box lock seen through the kitchen doorway, its brass bolt half out, no key.
4. The kitchen window: the three whole tell-tales across the crack, the pencilled dates as marks; the
   slivers on the floor below.
5. The kitchen table: the cup by the empty chair; the coffee pot on the stove.
6. to 9. Statements: typed sheets; the baker's with a small till receipt pinned to it (illegible).

**The cold open** (`briefs/public.md`) follows this file: the gate is the iron-barred gate; the cup
by the empty chair with the window out of frame; the box lock with its brass bolt fully out; Conan
in the raincoat against the barred window with at most a shoe at the frame's edge; no hook, no coat
on a hook, nothing on the wall above the window, no slivers, no face of a suspect outside the line-up.
