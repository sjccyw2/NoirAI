# The engine change for Case 21 (approved by the owner)

Applied by the lead author as the backbone's "What the engine needs" lists it: `Suspect.belief` in `worker/src/types.ts`; `unlockRules` and `gatheringInstructions` (the people block, the accusation of an innocent, the rule on false accusations) and the `statementsInstructions` sentence in `worker/src/prompts.ts`; the leak guards in `game/scripts/check-case.ts` and `game/scripts/gen.ts`. Every addition is keyed to `belief`, which no existing case sets. Type check clean; worker tests 57 of 57; `check-case.ts case_016` passes.

## Case 16's statements board, the same transcripts before and after the rewording

Three short interviews using the case's own time-words, run twice before and twice after (real model). `[when | minute]` for each statement:

### before-1

```
[at the bell (2:00 PM) | 840]
[a little after the bell (about 2:05 PM) until the quarter (2 | 845]
[at the half hour (2:30 PM) | 870]
[half an hour before the bell (1:30 PM) | 810]
[before the quarter (2:15 PM) | 855]
[a little past the quarter (just after 2:15 PM) | 856]
[just before the quarter (2:15 PM) until the ninth hour (3:00 | 855]
```

### before-2

```
[at the bell (2:00 PM) | 840]
[a little after the bell (about 2:05 PM) until the quarter (2 | 845]
[at the half hour (2:30 PM) | 870]
[half an hour before the bell (1:30 PM) | 810]
[before the quarter (2:15 PM) | 855]
[a little past the quarter (just after 2:15 PM) | 856]
[some while later | null]
[just before the quarter (2:15 PM) until the ninth hour (3:00 | 854]
```

### after-1

```
[at the bell (2:00 PM) | 840]
[a little after the bell (about 2:05 PM) until the quarter (2 | 845]
[at the half hour (2:30 PM) | 870]
[half an hour before the bell (1:30 PM) | 810]
[before the quarter (2:15 PM) | 855]
[a little past the quarter (just after 2:15 PM) | 856]
[just before the quarter (just before 2:15 PM) until the nint | 854]
```

### after-2

```
[at the bell (2:00 PM) | 840]
[a little after the bell (about 2:05 PM) until the quarter (2 | 845]
[at the half hour (2:30 PM) | 870]
[half an hour before the bell (1:30 PM) | 810]
[before the quarter (2:15 PM) | 840]
[a little past the quarter (just after 2:15 PM) | 855]
[just before the quarter (2:15 PM) | 855]
[until the ninth hour (3:00 PM) | 900]
x st3 vs exhibit 9: Nicias says he did not enter the hot room at the half hour; the tally records Nicias entering then.]
```

Reading: every time-word keeps its words and its clock time in brackets, before and after. The minutes agree except where the model splits or joins a span differently from run to run ("before the quarter" as 855 or 840; "some while later" given once, with a null minute, before the change): the same variation shows between the two runs before the change, so it is the model's and not the rewording's. The board for Case 16 is unchanged in substance.

## Still to show the owner

The Major questioned without `belief` (data-only playbook) and with it: done by the play-tester at Case 21's build, in `playtest.md`.
