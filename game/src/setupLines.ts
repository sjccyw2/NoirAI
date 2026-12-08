// Conan's words before the case opens. Kept apart from the rest of the tour (tour.tsx) so that the script that files
// his recordings can read them without the game around it.

/**
 * What he says during the setup, before the case opens (screens/Setup.tsx). The microphone has a line for each
 * thing it can be doing: not asked for yet, being asked for, open and waiting for a word, still waiting after a
 * while, heard, or refused.
 */
export const SETUP_LINES = {
  hello: 'Boss! There you are! Conan Christie, your partner. Allora: five people in this one, and every single one of them is lying about something. Wonderful, no? Before we go in, let me show you how we work.',
  how: "This is a talking job, boss! You ask your questions out loud, and they answer you, to your face. Can't talk where you are? Then you type. So, which will it be?",
  mic: {
    ask: 'Then I need to hear you! Your browser is about to ask whether this game may use the microphone. Say yes, boss. Trust me.',
    asking: 'Then I need to hear you! Your browser is about to ask whether this game may use the microphone. Say yes, boss. Trust me.',
    listening: 'Now say something. Anything at all.',
    quiet: "I can't hear you yet, boss. Speak up, or check which microphone the browser is using.",
    heard: 'Loud and clear, boss! Beautiful.',
    blocked: "It's blocked, boss. Allow the microphone for this site in the browser's settings and try again. Or type for now.",
  },
  keys: 'Two keys up here, on every screen. One turns the sound on or off. The other fills the whole screen with the game, which is how I like it.',
  keysOne: 'The key up here is on every screen. It turns the sound on or off.',
  roll: "First, how we got here. Sit back, it plays by itself! Tap the right of the picture to go on, the left to go back, and Skip is at the top if you're in a hurry. I'll be waiting at the scene.",
  ready: "That's all you need! Let's get to work, boss.",
} as const;
