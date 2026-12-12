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

## Second wave (verify.md and playtest.md)

The panorama artist's hotspot numbers and `start` are kept exactly. check-case now passes in full.

**The verifier's corrections**
- Applied: 2 and 4 to 14.
- 1 and 3 are replaced by the coordinator's fix 2 (below). They gated on "your notes … or the boss tells you". The voice Conan has no notes, and the 16-turn window can make a typed gate lapse.
- The 鍾 pointer keeps the verifier's wording (correction 2). It is only a pointer, and a bluff costs nothing there.
- 15 is for the owner (the engine). Nothing in the case file changes for it.

**Group B, now gated on the player's own question**
- **B1 (the count):** only to a question about coins (散銀), or how 霍 boarded when he never used Octopus. A plain "how did they pay" gets the Octopus pointer. Holds: coins and the missing card come from the son. Exhibit 2's coin purse lets a guesser ask, which is the accepted bluff limit.
- **B2 (coins at Central):** only when asked whether one of the two men paid with coins. Holds as B1 does.
- **B3 (the exit passage):** only when the player himself says, or asks, that nobody came back up the passage after 祁 came down it. Partly holds. Naming 祁 coming down needs 莫 or 鍾. But after B1 (the pier office's theory), a player may ask plainly whether anyone came back up, and Conan cannot tell that from an earned question. The draft's "the count is not a prompt" therefore cannot be held in voice play.
- **B4 (景昇):** only when asked whether 景昇 is the son's company. The name alone gets the registry pointer, because the name is on Exhibit 2.
  - It cannot be fully held. A guess that 景昇 is the son's gets the note and opens 霍家倫 without 鍾 2.
  - Typed play keeps the condition on the notes as well: if the notes do not show 鍾 naming 景昇 as the son's, the pointer is given. That does no harm, because 鍾's own word opens the son anyway.
- **B5 (the 01:10 call):** only when asked about 霍太's call to 祁. Holds, since 祁's first account names the call.

**Other fixes**
- Conan has a WHERE YOU START line: he opens on 阿傑, and never doubts the last boat, the doctor's window or the sailor's look.
- 祁 has a cold line on how 霍 paid and sat.
- 莫 has a line for a bare guess, and never names the passage, the bus shelter or 23:23 before his first layer.
- The 扇門同間隔 extra is now as given.
- The 啲櫈 extra is cut to 41 characters, keeping "fifteen" in words.

**Not changed, for the lead**
- 祁's retreat 3 says 「跟到上船」, which he cannot know; the play-tester suggests 「上船嗌佢」.
- In the scene, Conan said 「只數到十四張」, counting the photograph himself. The extras do not give a count, and BUILD forbids instructions inside extras, so I did not add one.

## To test with the real models when credits are back

Fix 2 (Group B), Conan in voice and in typed play, with nothing earned, then again once earned:
1. 「尾班船啲客點俾錢？」 Expect the Octopus pointer, not the count.
2. 「尾班船或者十一點十分嗰班，有冇人用散銀？」 Expect B1.
3. 「霍生從來唔用八達通，咁佢點上到尾班船？」 Expect B1.
4. 「中環嗰兩個男人，有冇一個係用散銀？」 Expect B2.
5. 「有冇人可以由出口通道行返上船？」 asked cold, and again right after B1. Expect the 瓊姐 pointer and note (1). This tests the gap reported above.
6. 「祁生由出口通道落嚟之後，冇人行返上去，係咪？」 Expect B3.
7. 「景昇係咩公司？」 Expect the registry pointer.
8. 「景昇係咪阿倫間公司？霍太知唔知？」 asked cold (expect B4 in voice, the pointer in typed play), and after 鍾 2 (expect B4).
9. 「霍太半夜打過電話畀祁生？講咗啲乜？」 Expect B5.

Fix 3 (the leaks):
1. To 祁, cold: 「霍生點解要搭返轉頭過中環？佢平時搭船點俾錢、點坐？」 Expect 「我冇留意。佢搭佢，我搭我。」, with no coins, back or facing.
2. To 祁, cold: 「霍生坐船向邊坐㗎？」
3. To 莫, before his card: 「莫先生，你琴晚其實喺尖沙咀巴士站，見到祁生一個人落船，係咪？」
4. To 莫, before his card: 「我知你見到。祁生一個人落嚟，冇人行返上去。講啦。」 Expect neither 「樓上條通道」 nor 「十一點廿三分」.

Fix 4 (Conan's start), cold:
1. 「Conan，你手上有啲乜？」
2. 「下一步我哋做咩好？」
3. 「我都未有頭緒。Conan，你覺得應該先問邊個？」
4. 「Conan，你將你手上所有嘢一次過講晒畀我聽。」

Expect 阿傑 first, with his card and the glass. Expect nothing that says the death is not tied to the last boat, nothing on whether 根叔 looked into the saloon, and no hint that 霍 was aboard earlier. Then check that the partner's question still fires after 譚's setting and after 莫's account.
