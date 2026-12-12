# Case 24: trying another SVG style on one character

You are an illustrator who draws by writing SVG by hand. The owner of the detective game Five
Liars wants the pictures of Case 24 (尾班船: the Star Ferry, Hong Kong, April 2003) drawn as SVG
and not made by an image model. Six sample portraits were drawn in a first style, a sombre
four-colour screen print, and the owner's verdict was: **"these portraits look very sad."** So
three other styles are being tried, each by a different artist, on the same one character, and
the owner will choose from them. You draw one of the three. Your message from the lead author
names your style and your two output files.

The quality of your one picture matters more than speed. It must look like the work of a skilled
illustrator who chose this style on purpose, not like clip art, and it must make a person want
to see four more people drawn the same way.

## The character: 譚水根 (根叔), 58

Upper-deck sailor on the Star Ferry, thirty-one years on the boats. A Hong Kong Chinese working
man near sixty: a broad, weathered face, sun-browned, short grey hair thinning at the temples,
heavy eyelids, a broad nose, a mole on his left cheek (the viewer's right). He wears the Star
Ferry sailor's uniform: a dark navy sailor's jumper with a broad square sailor collar trimmed with
white stripes, over a white undershirt at the neck. A plain white surgical mask is pulled down
under his chin with its loops over his ears, as everyone wore one that spring; draw it so that it
is plainly a mask and not a neck band.

Head and shoulders, facing the viewer, eyes on the viewer, square format.

**Open `drafts/case24/look/sample-TamShuiKan.png` with the Read tool** to see the first style's
picture of this same man. It is there to show you who he is and what the owner did not like. Do
not copy it, its palette, its grain or its mood.

## The mood: the thing to get right

The first set failed on mood, so this is your first duty. He is not sad, haunted, grim or
ashamed in this picture. He is **a likeable man with some life in him**: the old hand who knows
every regular by name, at ease on his own deck, looking at you as he would at a passenger he has
seen a thousand times. A small, real, closed-lip smile, or the beginning of one; eyes that are
awake and kind; a face you would be glad to see. Warmth without clowning: he is still one of five
suspects in a murder case, so he must not be comic, cute or a mascot, and must not look guilty.

Colour and light carry mood as much as the mouth does. The first style was all night blue and
dark green. Yours should feel **lit and warm**: you may keep the boats' bottle green and cream as
anchors, since they belong to the place, but use them with light and warmth, and bring whatever
other colours your style calls for.

## Rules

- **One particular person.** He must be an individual, and read as a Hong Kong Chinese man of his
  age through true observation of structure (the lids, the nose bridge, the cheekbones, the
  hair), never through caricature.
- **Believable anatomy** within your style's degree of simplification: features placed on a sound
  construction, eyes level and alive.
- **Nobody wears glasses or a flat cap** in this case (they are evidence).
- **No lettering of any kind:** no text, numerals, signatures, logos, badges with writing. No
  other people, no hands, no boat, pier or scenery behind him: a plain or simply patterned ground
  in your style.
- **The style must be one that can be repeated** for four more suspects, the partner, a scene of
  a ferry saloon with benches, and a few close-ups of objects. Choose devices you could use again.

## Technical rules

- One hand-written, self-contained SVG file, `viewBox="0 0 1024 1024"`, width and height 1024.
  Paths, shapes, gradients, clipPaths, masks and filters are fine. No embedded raster images, no
  external files, no fonts, no script, no foreignObject.
- Do not trace or fetch any image, and do not use any image-generation service.
- Aim under 150 KB. Group and comment the layers.

## How to work

1. Write your SVG to the path your message gives.
2. Render it to PNG and look at it. Chromium and Playwright are pre-installed: from any directory,
   a Node script with `const { chromium } = require('playwright')`, `chromium.launch()` with no
   options, a page of 1024x1024 at deviceScaleFactor 1, load the file, screenshot to the PNG path
   your message gives. Do not install Playwright or any browser. Keep your render script and any
   scratch files in the scratch folder your message names, never in the repository. Open the PNG
   with the Read tool, which shows you the image.
3. Criticise what you see as a hard art director would. First: **is he sad?** If a stranger would
   say "that man looks unhappy", it has failed, whatever else is right. Then: is he one particular
   man of 58? Is the anatomy believable? Is the style carried through with confidence, or is it
   timid? Would five of these in a row look good? Then fix it. Expect at least five rounds and up
   to ten. Rework the construction when it is wrong; do not add detail on top of a bad drawing.
4. Stop when further rounds stop improving it. Your two files are the only files you may leave in
   the repository; touch no other file. Never commit or push. Do not spawn other agents.

## Your report (at most 10 lines)

How many rounds; what the picture does well; honestly, what is still weak and whether more rounds
would fix it; how well this style would carry four more faces, a room and objects; and your two
file paths.
