// Measures the room above the head in portraits, so that a portrait is made with it from the start
// instead of having a band painted on afterwards by headroom.ts (which costs another image each).
// The rule (drafts/BUILD.md, "Room above the head"): the top of the hair or hat sits about a sixth of the
// picture's height below the top edge. This fails a portrait with less than a tenth, or more than a quarter.
//   npx tsx scripts/headroom-check.ts ../Case24/*.png
// It takes the backdrop's colour from the two top corners and finds the first row where the middle of the
// picture stops being backdrop. It is a measure, not a judge: look at the picture as well.
import sharp from 'sharp';

const MIN = 0.1;
const MAX = 0.25;
const W = 256;

async function gap(file: string): Promise<number> {
  const { data, info } = await sharp(file).removeAlpha().resize({ width: W }).blur(2).raw().toBuffer({ resolveWithObject: true });
  const H = info.height;
  const px = (x: number, y: number) => [data[(y * W + x) * 3], data[(y * W + x) * 3 + 1], data[(y * W + x) * 3 + 2]];
  // The backdrop: the mean colour of the two top corners, and how much it varies there (grain, mottling).
  const corner: number[][] = [];
  for (let y = 0; y < Math.round(H * 0.06); y++) {
    for (let x = 0; x < Math.round(W * 0.12); x++) corner.push(px(x, y), px(W - 1 - x, y));
  }
  const mean = [0, 1, 2].map((c) => corner.reduce((s, p) => s + p[c], 0) / corner.length);
  const dist = (p: number[]) => Math.hypot(p[0] - mean[0], p[1] - mean[1], p[2] - mean[2]);
  const spread = Math.sqrt(corner.reduce((s, p) => s + dist(p) ** 2, 0) / corner.length);
  const limit = Math.max(36, spread * 4);
  // The head begins at the first of four rows in a row where a twelfth of the middle half is not backdrop.
  const x0 = Math.round(W * 0.25);
  const x1 = Math.round(W * 0.75);
  const busy = (y: number) => {
    let n = 0;
    for (let x = x0; x < x1; x++) if (dist(px(x, y)) > limit) n++;
    return n / (x1 - x0) > 1 / 12;
  };
  for (let y = 0; y < H - 4; y++) if (busy(y) && busy(y + 1) && busy(y + 2) && busy(y + 3)) return y / H;
  return 1;
}

let failed = false;
for (const file of process.argv.slice(2)) {
  const g = await gap(file);
  const ok = g >= MIN && g <= MAX;
  if (!ok) failed = true;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${(g * 100).toFixed(0).padStart(3)}% above the head  ${file}${g < MIN ? '  (too close to the top)' : g > MAX ? '  (too much room: the face is small)' : ''}`);
}
process.exit(failed ? 1 : 0);
