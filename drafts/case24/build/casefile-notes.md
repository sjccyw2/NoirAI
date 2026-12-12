# Case 24, 尾班船: case-file notes (Stage 4a)

File: worker/src/cases/case_024.ts. Registered in cases/index.ts, casting.ts (CASTING and PARTNER_OUTFITS, the `wear` text as in prompts.json), worker.test.ts (count 24, both places).

## Choices between two readings

- **The custom of the backs** (riders throw the back to face the way the boat goes; nobody resets it) is not in commonKnowledge, because the partner's prompt carries commonKnowledge and the backbone says the partner never states the custom. It is a globalTimeline event with witnesses ['all'], which the five get and the partner does not.
- **The 7 April setting** is an event for 譚 only (s_001). In the playbook he gives it when asked how the saloon was shut or about its benches (N1).
- **Two layers (譚, 鍾, 莫).** The secret and the truthPayload hold the second layer. The first layer is in the playbook, word for word. The optional `counts` field tells the referee that a first-layer admission does not mark the secret as out. 祁's `counts` says the same of his retreats.
- **鍾's second layer.** Her reason for silence is moved out of the payload into the after-lines, so the payload stays under the cap and opens on the fact that matters.
- **The direction of the benches** is in backgroundStory as Conan's note (5), given only when asked. It is also a scene extra (啲櫈), with 「點解、幾時變成咁，呢度睇唔出」. No hotspot line names a side.
- **The scene is the saloon only.** The police table holds the papers: effects, pathologist, cards, statements, safe. The safe is in 星光行; the hotspot is the paper about it, not the safe itself.
- **The photograph standpoint (the lead's ruling).** The viewer stands in the aisle one row in from the door. The greeting says so. The extras 鐵鏈同個牌 and 扇門同間隔 put the door, the chain and the first bench each side behind the viewer. The extra 張相 says where the photographer stood and nothing more. No line gives a count of the picture's benches.
- **The body.** The scene is at 14:30, after the post-mortem, so the body is gone. The extra 霍生 gives the posture as found. Panorama artist: the still photograph shows him; the panorama may or may not.
- **The gathering's how and why** are in a globalTimeline event with witnesses [], with the rule that the how must carry the seat. If it does not, Conan asks 「咁點解得佢一個背住中環坐？」.
- **Language.** Playbooks, `counts`, partnerQuestion.when and the frame of backgroundStory are in English. The partner's fixed notes inside backgroundStory are in Cantonese, word for word. Everything the player reads or hears is in Cantonese.
- **霍家倫** has no `counts`: his payload is the secret itself.

## Facts I could not place

- The pier attendants' trial count (the B1 note) has no exhibit. It lives only in Conan's Group B, as the backbone says.
- The Group B prompts depend on what suspects have said. They are written as conditions in Conan's notes; the engine cannot check them mechanically.

## Lines shortened

- The shared place events (globalTimeline 'all'): metres, crew count, the 14-metre saloon lengths and some SARS colour were cut so that the actor prompts stay under 12,000 characters (the test). 祁 was at 12,473 before the cut and is 11,643 after; 譚 is 11,753. The full place is still in backgroundStory for the partner.
- The 人物 event is cut to ages, roles and homes.
- 祁's playbook: the "beaten by" notes for retreats 3 to 5 are shortened to one clause each.

## What I think may be wrong in the draft

- The photograph shows 14 benches; the saloon has 16. Handled by the ruling above. A player who counts the picture may still be puzzled until he asks.
- Hotspots all sit at yaw 0, pitch 0 as the brief says. check-case reports them as overlapping until the panorama is measured.
- The fingerprint test ("numbered cases are untouched…") fails on a clean HEAD too: every case's hash differs from BEFORE in this environment. I did not add a case_024 hash.
- check-schema could not run: it calls the API and there is no key here (401).
