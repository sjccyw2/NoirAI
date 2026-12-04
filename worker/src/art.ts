// Where a case's art ends up on the game's site. The source files live in the
// repo under CaseN/ (see ComicPanel in types.ts); the game's build converts
// each to WebP at the path given here. The Worker uses the same function to
// tell the browser where the ending's panels are, once a verdict is in.
export function artPath(caseId: string, image: string): string {
  if (image === 'lineup') return image;
  return `cases/${caseId}/${image.replace(/\.[a-z0-9]+$/i, '').replace(/[\\/]+/g, '-')}.webp`;
}
