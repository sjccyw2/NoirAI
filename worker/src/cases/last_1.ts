// PLACEHOLDER. This is not the last case of arc 1: it is Case 1 under another name, so that the engine for last
// cases (Scenario.lastOf, guide, confirm, epilogue) can be built and tested before the real case exists. The
// case-file writer replaces this whole file, and its entry in casting.ts, with the real one; nothing here is meant
// to survive. Its art is Case 1's (Case1/), and Conan's portrait is the one the game already has, until Last1/ exists.
import type { Scenario } from '../types';
import { CASE_001 } from './case_001';

export const LAST_1: Scenario = {
  ...CASE_001,
  id: 'last_1',
  title: 'The Last Page',
  era: 'Naples, September 1956',
  lastOf: '1',
  suspects: CASE_001.suspects.map((s) =>
    s.id === 's_005'
      ? {
          ...s,
          name: 'Conan Christie',
          role: 'The Sergeant',
          description: 'Early forties, a rumpled suit that fits him for once, a cup of coffee he has not touched.',
          personality: 'Warm, quick and curious, and tonight very careful with every word.',
          // Placeholder art: the partner's own portrait, which the game already has. The real one will be Last1/<Name>.png.
          portraitUrl: 'https://sjccyw.github.io/Mystery-Game/game/public/art/conan.webp',
        }
      : s,
  ),
  guide: {
    name: 'Imma Esposito',
    first: 'Imma',
    role: "Conan's mother",
    address: 'Detective',
    persona:
      'A widow of sixty-six who lives on the first floor of this building, has lived in it all her life, and raised her son in it. Warm, shrewd and plain-spoken, fond of the detective on sight, and proud of her son without saying so. She is not a detective and does not pretend to be: she tells you what a thing is and who it belongs to, and leaves the thinking to you.',
    manner: 'Warm and unhurried, a little husky, with a laugh never far off; quieter and slower when the talk comes near her son.',
    // Placeholder art: Case 1's maid. The real one will be Last1/<Name>.png.
    portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case1/MaryO'Connell.jpeg",
    people: 'You have known every one of them for years: they are your neighbours, and one of them is your son. You know nothing of what any of them did tonight.',
    open: 'Sit down, all of you. The Detective has questions, and nobody leaves this room until they are answered.',
    wrong: 'No, Detective. Not that one.',
  },
  // Arc 1: Conan himself asks it, as he always does, even when the name is his own. When it is, his mother speaks first.
  confirm: {
    speaker: 's_005',
    line: 'Is that your accusation, boss? Take your time.',
    when: {
      s_005: [
        { speaker: 'host', line: 'Conà.' },
        { speaker: 's_005', line: "It's all right, Mamma. Is that your accusation, boss? Good. Nobody looked at me in nineteen forty-nine. Somebody should. Take your time." },
      ],
    },
  },
  epilogue: {
    voice: 'partner',
    panels: [
      {
        image: 'finale/x4m9t-4.png',
        caption: 'Seven years.',
        say: 'Placeholder epilogue, first page. I named the wrong man, boss, seven years ago, in this building. You did not.',
      },
      {
        image: 'finale/x4m9t-5.png',
        caption: 'The last page.',
        say: 'Placeholder epilogue, last page. My mother will want to feed you. Let her. Then we go home.',
      },
    ],
  },
};
