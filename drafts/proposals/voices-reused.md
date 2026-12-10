# Voices shared between cases

The OpenAI account holds at most 100 designed voices and has held 100 since Case 20. The owner
decided (10 December 2026) that new characters reuse the closest existing voice for now. A shared
voice is one saved voice named twice in `worker/src/voices.json`; each character still speaks with
its own accent line and delivery from `worker/src/casting.ts`. Redesigning or deleting a shared
voice changes both characters, so check this table first.

| New character | Speaks with the voice designed for | Why it fits |
|---|---|---|
| Case 21, Major Bill Hollins (s_002) | Case 1, s_005 | booming, well-to-do English, brisk and forceful |
| Case 21, Margaret Ainsley (s_003) | Case 20, s_004 | northern English, low, dry, exact |
| Case 21, Edie Marsh (s_004) | Case 1, s_001 | upper-class English, low and unhurried |
| Case 21, Kemi Adeyemi (s_005) | Case 17, s_003 | young south-east English, bright, warm, quick |
| Case 22, Teodoro Pazos (s_001) | Case 14, s_002 | soft, quiet, hesitant, a Romance accent in English |
| Case 22, Rafael Soto (s_002) | Case 14, s_004 | young, bright, quick, cocky tenor |
| Case 22, Lorna Vail (s_003) | Case 3, s_002 | smoky, velvety, a singer's voice |
| Case 22, Harvey Lusk (s_004) | Case 13, s_001 | loud, over-confident American |
| Case 22, Don Fermín Echarte (s_005) | Case 16, s_003 | cultivated, smooth, courtesy with contempt under it |
| Case 23, Edward Fallon (s_001) | Case 7, s_004 | young American, smooth, warm, charming |
| Case 23, Harry Kolar (s_002) | the one saved voice no case used ("Noir partner") | mid-fifties, low, gravelly, slow and deadpan |
| Case 23, Amos Wheelock (s_003) | Case 15, s_003 | elderly, dry, weathered, terse |
| Case 23, Ruth Abernathy (s_004) | Case 15, s_001 | Chicago, low, husky, blunt and quick |
| Case 23, Philip Danaher (s_005) | Case 2, s_003 | crisp, cold, clipped American |

Case 21's Doris Penrose (s_001) has her own designed voice. Case 19 is in Mandarin and uses the
built-in voices, by design. With these, every saved voice on the account is in use and none was
deleted. Not yet heard in play: the fit of each was judged from the written voice descriptions.
