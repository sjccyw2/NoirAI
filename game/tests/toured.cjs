// Not a test: a helper the tests share.
// Conan's tour meets a first-time player on case 1, and holds each screen's voice line while he talks.
// Every other test is about the game after that, so its browser profiles start with the tour already had.
// tests/tour.cjs covers the tour itself, from a profile that has not.
const had = () => localStorage.setItem('five-liars.tour', JSON.stringify({ state: { on: false, seen: [] }, version: 0 }));

/** Marks a browser context as a player who has had the tour, and hands it back. */
module.exports = async (context) => {
  await context.addInitScript(had);
  return context;
};

/**
 * Puts a browser context in developer mode with the panel folded to its tab, as someone trying the arc across cases
 * has it (the arc is shown only in developer mode), and hands it back.
 */
module.exports.dev = async (context) => {
  await context.addInitScript(() => {
    sessionStorage.setItem('five-liars.dev', '1');
    sessionStorage.setItem('five-liars.dev.shut', '1');
  });
  return context;
};

/**
 * A sound file to stand in for one of Conan's recorded lines: five seconds of a steady note, as a WAV. (A browser
 * goes by what is in a sound file, not by its name, so it serves for an .mp3.)
 */
module.exports.recording = (() => {
  const rate = 8000;
  const samples = rate * 5;
  const wav = Buffer.alloc(44 + samples * 2);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + samples * 2, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(1, 22); // mono
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(samples * 2, 40);
  for (let i = 0; i < samples; i++) wav.writeInt16LE(Math.round(12000 * Math.sin((2 * Math.PI * 330 * i) / rate)), 44 + i * 2);
  return wav;
})();
