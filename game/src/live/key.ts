// The name a recorded line's file goes by. On its own, with nothing of the browser in it, so that the script
// that files the recordings (scripts/takes.ts) names them exactly as the game will ask for them.

/** The name a line's recording goes by: made from its words, so changed words are a different recording. */
export function voiceKey(text: string): string {
  // cyrb53, a small well-mixed hash: nothing secret here, only a name that follows the text.
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (const ch of text.replace(/\s+/g, ' ').trim()) {
    const code = ch.codePointAt(0)!;
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(16).padStart(14, '0');
}
