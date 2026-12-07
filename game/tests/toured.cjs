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
