# Names changed on 10 December 2026

The owner asked that no two cases share a name in a way that suggests their people are related,
and that the older cases be cleaned up without re-recording any opening or closing comic. Where two
cases shared a name, the side whose name is never spoken in a recording was renamed.

The case files (`worker/src/cases/`), `play/` and the wiki carry the new names. Backbones,
perspectives, test records and build records written before this date keep the old names: read
them as below. Portrait files of Cases 1 to 18 keep their old file names, which players never see;
the portrait files of Case 20 were renamed.

| Case | Was | Is now | Why |
|---|---|---|---|
| 2 | Director Sato | Director Kuroda | Sato is the killer of Case 10 |
| 4 | Dr. Aris | Dr. Maren | Dr. Aris Thorne is the victim of Case 9 |
| 4 | Vance | Riggs | Elena Vance is the killer of Case 7 |
| 5 | Luca Moretti | Luca Benedetti | Jimmy Moretti is the victim of Case 3 |
| 9 | Sarah O'Neil | Nora O'Neil | Sarah Jenkins is a suspect of Case 7 |
| 14 | Contessa Isabella Zanardi | Contessa Orsola Zanardi | Isabella Rossi is a suspect of Case 5 |
| 17 | Wren Doris Tate (off-stage) | Wren Mavis Tate | Doris Penrose is a suspect of Case 21 |
| 18 | Calloway Restaurant Partners | Kessler Restaurant Partners | Sir Hugh Calloway is a suspect of Case 15 |
| 20 | Professor Silas Vane, Agnes Vane | Professor Tobias Ashby, Agnes Ashby | Dr. Silas Vane is the killer of Case 1 |
| 20 | Joe Marsh | Joe Ogden | Edie Marsh is a suspect of Case 21 |
| 20 | Leon Dacre | Lucien Dacre | Leon Barras is in Case 23 |
| 20 | Harold Hargreaves (off-stage) | Harold Crabtree | Betty Hargreaves is a suspect of Case 17 |
| 20 | Tom Coates (off-stage) | Alf Coates | Mayor Tom Grady is in Case 23 |
| 21 | Joan Pruitt (off-stage) | Joan Prentice | Jonah Pruitt is in Case 18 |
| 22 | Héctor Gil (off-stage) | Héctor Robaina | Gil Navarro is in Case 18 |
| 23 | Agnes Toll (off-stage) | Mabel Toll | Agnes Ashby is a suspect of Case 20 |
| 23 | Joe Kasza (off-stage) | Walt Kasza | Joe Ogden is a suspect of Case 20 |
| 23 | Sam Feld (off-stage) | Abe Feld | Sam Tran is in Case 18 |
| 23 | Frank Dolan (off-stage) | Gene Dolan | Frank Halloran is in Case 15 |

## Left as they are, by the owner's decision

- **Thorne** (Miles and Marcus Thorne, Case 7; Dr. Aris Thorne, Case 9): both are spoken in recorded
  openings.
- **Tanaka** (the Tanaka Corporation, Case 2; Lord Tanaka, Case 10): both are recorded.
- **Chen** (Lt. Chen, Case 4; Professor 陈, Case 12): the commonest Chinese surname, and Case 12 is
  played in Mandarin.
- **Bill** (Sheriff Bill Cody, Case 8; Major Bill Hollins, Case 21): a common first name.

`game/scripts/names.ts` lists names shared between cases and fails on a repeated full name.
