# Backbones for five new cases

Complete and tested, with the owner's decisions recorded at the foot of each backbone. Not yet game data.

Titles: 14 *The Silent Wager*; 15 *The Hour Twice*; 16 *A Slave Went In*; 17 *Five Letters*; 18 *Room Tone*.

| # | File | Setting | Puzzle shape | The one fact the trick rests on | Killer's tie to victim |
|---|------|---------|--------------|---------------------------------|------------------------|
| 14 | `../case14/backbone.md` | Venice, Carnival 1756 | Impossible poisoning | A lady's mask is held by a button in her teeth | Husband |
| 15 | `../case15/backbone.md` | Airship over the Atlantic, 1936 | Impossible crime: everyone has an alibi | Flying west, one hour of the night happens twice | Stranger with an old grievance |
| 16 | `../case16/backbone.md` | Pompeii bathhouse, AD 79 | The man nobody counted | Naked, a man of rank looks like a slave | Political rival |
| 17 | `../case17/backbone.md` | Codebreaking station, 1943 | Forged dying message | A cipher machine never prints the key pressed, and the forger was never told | Junior colleague, private grief |
| 18 | `../case18/backbone.md` (first draft: `18-cooking-show.md`) | New Orleans TV studio, 2026 | Impossible crime: the one perfect recorded alibi | A judge's microphone is sewn into her jacket, and the jacket stayed on her chair | Ex-wife and business partner |

## Rules every backbone follows

Taken from `Case Creation Pipeline.docx` and the shape of `worker/src/types.ts`.

1. Five suspects, one killer, no accomplice who knows it is murder.
2. The killer's secret is not the crime itself.
3. An innocent lies only for a reason, and stops lying once the secret is out.
4. Every secret, once out, moves the player closer to the truth.
5. Each exhibit is useful but does not point at a person on its own.
6. "How" can be said in one sentence at the gathering; "why" in another.
7. The cold open and the partner may only use public facts. Where a case depends on a false belief, that belief rests on a reported fact that is true as a report.

## Sections in each file

- **Truth** and **Trick**: one sentence each.
- **Ground rules**: facts about the place that the logic depends on.
- **Sacred timeline**: what really happened, where, and who saw it. People in italics are not suspects.
- **What everyone believes**: the false story the player starts with.
- **The five**: tie, motive, public story, the lie and its reason, the secret, and what they give once it is out.
- **Exhibits**: the scene inventory.
- **Solution chain**: the steps a careful player takes.
- **Elimination**: why each innocent cannot have done it.
- **Open points**: decisions still to make.

## Next stage

One subagent per suspect, given the ground rules, the timeline rows that suspect witnessed, and nothing else, writes that suspect's perspective: what they saw and heard, what they wrongly believe, and what they think of the victim and of each of the other four. A sixth agent, given only the public facts and the finished perspectives, tries to solve the case blind.
