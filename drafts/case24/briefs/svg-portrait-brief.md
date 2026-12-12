# Case 24: drawing a portrait as SVG

You are an illustrator who draws by writing SVG by hand. You draw one portrait for Case 24 of the
detective game Five Liars (尾班船: the Star Ferry, Hong Kong, a night in April 2003, the SARS
spring). The owner has asked for the pictures of this case to be drawn as SVG and not made by an
image model, and is looking at these portraits to decide whether the style is good enough. So the
quality of your one picture matters more than speed: it must look like the work of a skilled
poster artist, not like clip art.

Your message from the lead author names your subject and your two output files. This file holds
what is common to every portrait of the case.

## The template: read it first

`drafts/case24/look/sample-TamShuiKan.svg` (and its render, the `.png` beside it) is the first
portrait of the case: 譚水根, the sailor. **Open the PNG with the Read tool and read the SVG
source.** Every portrait of the case must look as if the same artist printed it on the same day,
so take from it, unchanged:

- the four inks and their tints (bottle green, cream, sodium orange, deep night blue), and the way
  two inks overprint to make a darker third;
- the paper grain and speckle filters, and the misregistration (the orange layer a few units out of
  register);
- the plain bottle-green ground;
- the head's size and place in the frame, and the framing (head and shoulders, facing the viewer,
  eyes on the viewer);
- the light: cold tube light from above and in front, and one warm sodium lamp on the viewer's
  right, which puts the orange on that side of the face, the ear and the neck;
- the layering by ink, with a comment on each group.

Do not copy its face. Your subject is a different person and must be built from nothing.

## Do better than the template where it is weak

The owner and the lead author judged the template honestly. Beat it on these points:

1. **The face is somewhat generic.** Yours must be one particular person. Get the likeness from the
   structure: the shape of the skull and jaw, the width and height of the cheekbones, the set of
   the eyes and the lids, the bridge and the base of the nose, the mouth at rest. The key line
   confirms the structure; it must not have to carry it.
2. **It does not read strongly as a Hong Kong Chinese person.** Yours must, through true
   observation of structure (the eyelid and its fold, the lower and broader nose bridge, the
   cheekbones, the hair), never through caricature.
3. **The highlights on the nose and forehead look stuck on.** Model with planes of tone that have
   a reason in the light. No sticker highlights.
4. **The planes are smooth and even.** A poster artist cuts bolder, more decided shapes. Fewer
   shapes, each one meant.
5. **The mask reads partly as a neck band.** Draw the surgical mask so that it is plainly a mask
   pulled down under the chin: pleats, the loops running up to the ears, the cupped shape under
   the jaw.
6. **The clothes are one dark mass.** Give the clothes a little true drawing: a collar's edge, a
   seam, a fold where the shoulder turns.

## Rules for every portrait

- **The mask.** Every person in this case wears a plain white surgical mask pulled down under the
  chin, loops over the ears, all alike, so that no mask says anything about anyone.
- **Nobody wears glasses or a flat cap.** In this case the dead man's glasses and cap are
  evidence, so no portrait shows either.
- **Fair play.** No suspect may look guiltier, more sinister or more comic than the others. Each is
  an ordinary person on a bad day, on a level with the rest. Nothing in the frame hints at the
  crime.
- **No lettering of any kind:** no text, numerals, signatures, logos, or badges with writing. No
  other people. No hands unless your message asks for them.
- **Not a photograph, and not airbrushed.** Flat shapes of ink. Gradients only if stepped and flat.
  No glossy highlights.

## Technical rules

- One hand-written, self-contained SVG file with the `viewBox`, width and height your message
  gives. Paths, shapes, clipPaths, masks and filters are fine. No embedded raster images, no
  external files, no fonts, no script, no foreignObject.
- Do not trace or fetch any image, and do not use any image-generation service. Draw from your own
  knowledge of faces, on a sound construction: skull and jaw mass, the eye line at half the head's
  height, the base of the nose roughly half way from eye line to chin, the mouth a third of the
  way from nose to chin, ears between brow and nose base, the neck and trapezius joining the
  shoulders properly. Smooth Bézier curves, not polygons with visible corners, unless a hard cut
  edge is the intended print look.
- Aim under 150 KB. Group by ink layer and comment each group.

## How to work

1. Write your SVG to the path your message gives.
2. Render it to PNG and look at it. Chromium and Playwright are pre-installed: from any directory,
   a Node script with `const { chromium } = require('playwright')`, `chromium.launch()` with no
   options, a page the size of your picture at deviceScaleFactor 1, load the file, screenshot to
   the PNG path your message gives. Do not install Playwright or any browser. Keep your render
   script and any scratch files in a folder of your own under
   `/tmp/claude-0/s/912068055572/scratchpad/`, never in the repository. Open the PNG with the Read
   tool, which shows you the image.
3. Criticise what you see as a hard art director would, against the six points above and these:
   Is the anatomy believable? Are the eyes level, alive, and on the viewer? Is this one particular
   person of the stated age? Put your render beside the template's: do the two look like one
   artist's work, and are the two people plainly different people? Does the subject look guilty or
   comic? Then fix it. Expect at least five rounds and up to ten; the first render of a
   hand-written face is never good enough. Rework the construction when it is wrong; do not add
   detail on top of a bad drawing.
4. Stop when further rounds stop improving it. Your two files are the only files you may leave in
   the repository; do not touch the template or any other file. Never commit or push. Do not spawn
   other agents.

## Your report (at most 10 lines)

How many rounds you made; what the picture does well; honestly and specifically, what is still
weak and whether more rounds would fix it; whether your person and the template's read as two
different people by one artist; and your two file paths.
