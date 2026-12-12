# Case 24 尾班船: adversary, round 2

**Verdict: SMALL FIXES. No second solution. No hard dead end. 11 faults: 2 leaks that let a guess past the new gates, 3 contradictions, 2 acts without a reason, 2 soft dead ends (orders of play the files do not cover), 1 question the killer cannot answer, 1 missing pointer. None needs a redesign. None of the nine open points is reopened.**

Read: `backbone.md` (rulings and "Changes after round 1" included), `briefs/` (not the two SVG briefs), all eleven files in `perspectives/`, the three round-1 files in `tests/`. I also checked how the engine judges a secret (`worker/src/prompts.ts`, the hidden-state rules), because two of the faults below turn on it.

---

## 1. The five questions about the repairs

### 1.1 鍾 and 莫 in two layers

- **Can the second layer be reached in every order?** Yes. Each first key is on the page (Exhibit 6 for 鍾; Exhibit 4 or 5 for 莫). The second key is either 譚's first layer or the bench with the 7 April setting, and 譚 gives the setting himself. I found no order that locks either one shut. Two orders are not written down and could stall a run (F4, F9).
- **Is each reason true to the person?**
  - **莫's** is good: he is the sergeant's man, and he will not stand alone against a signature and a partner. But his first layer already gives away most of what he holds, and his holding line is a lie he cannot keep (F2).
  - **鍾's** is adequate. The last partner has her slip and her reference in his hand, and she thinks 霍 was alive at 23:19, so she sees no harm in keeping quiet. Her stated reason has one fault: she calls 祁 a liar, but she has never heard his statement (F6).
- **Can it be reached too early by a guess?** Yes, and this is the most serious new fault (F1). The engine opens a secret when the detective "states the substance of the secret specifically". The second layer's substance, "you saw 祁 come off alone", is an easy guess once 莫's first layer is out. Neither playbook lists that guess as a near miss.

### 1.2 Facts moved to the partner

Every fact the proof needs can still be had by a player who does not know the answer:
- **The 7 April setting.** 譚 gives it in his first account, and the coxswain's note has it too.
- **區's fuller note** (the empty passage; nobody passed the chain before the bell). A player asks for it because Exhibit 5 names her.
- **The registry.** A player asks "what is 景昇?" on reading Exhibit 2.
- **The Central count** (one card and one coin on the 23:10). A player asks "who else was up there on the 23:10?" or "how do you know there were three on the last boat?"
- **霍's want of a card.** Asked when the player sees he is missing from Exhibit 4. It only supports the proof and is not needed.
- **The seat habit.** Never needed, as Proof 1 says.

No fault here. The only weak spot is the Central count: nothing on the page says a trial count exists. But the briefing's "three passengers" and 譚's 「上層得兩位先生」 both send a player to ask.

### 1.3 Which way the benches face

Every statement agrees. Checked:
- Exhibit 1: 「坐落面向中環」 and 「坐落面向尖沙咀」.
- The coxswain's note: 「翻埋近尖沙咀嗰邊，坐落去個個向住中環」.
- 譚, first account and pressed: 「坐落去個個向住中環」 and 「坐落去係向住中環坐」.
- The 譚, 鍾 and 莫 triggers: the sitter "faced Tsim Sha Tsui".
- 鍾 and 阿倫: 「向住中環坐」. 阿倫's habit line: 「向住對岸先肯坐」.
- 莫: 「面向住我」.
- The how and the partner's question: 「背住中環坐」.
- public.md: "facing the way the boat is going".

Nowhere is a back's side named without the sitter's facing. One small risk remains for the ear. A listener can take 「翻埋近尖沙咀嗰邊」 on its own as "turned to face Tsim Sha Tsui", and then hear the next clause as a contradiction rather than a gloss. Leave it: the second clause always settles it.

The geometry also holds. 霍 sits on the innermost bench, back thrown, window on his left, facing the door. 莫 at the glass sees him face on over seven rails. 祁 stands in the shared footwell in front of him. 祁's right fist lands under 霍's left ear and drives the head to 霍's right, toward the aisle.

### 1.4 The fall

The fall now reads the same in every file that tells it: the backbone, for-kei, kei.private §2, for-fok and fok.private §3. In each, 霍 falls backwards and sideways along the bench, away from the window, and his glasses go to the deck. 祁 hauls him back into the window corner, struck side to the frame, folds the glasses into his pocket and pulls the mask up and the cap down. 譚 and 莫 at 23:40 touch nothing but the shoulder.

The body as found (Exhibits 1 and 3) still fits:
- The left side lies against the left frame.
- The left lens cracked when the glasses hit the deck.
- The case sits on the aisle side.

Exhibit 3 says 「別無他傷」, which a fall back onto a bench rail might test. That is acceptable; one bruise is ordinary. The only leftover is housekeeping: fok.private §8 item 4 still raises the old fall as an open question (see §5).

### 1.5 Do private files and testimonies agree?

Mostly they do. The disagreements are F5, F7 and F8 (鍾) and F3 (譚's first account against his own private knowledge).

---

## 2. Second solution: none

Each was tried using only what a player can hold:
- **The sailor, in his TST minute.** Four supports stand against it, and the repairs do not weaken any of them:
  - 祁's own posture line.
  - 莫 at 23:25 sees the same posture as at 23:40, and nobody passed the chain in between (區, 莫, 阿倫, 鍾, 譚).
  - The struck side is to the frame, and the cracked lens is folded away.
  - 鍾 watched 譚 stop at the door.
- **The sailor and 莫 at Central, together.** This needs two strangers to act together. It is also shut by the 23:25 posture.
- **祁 innocent; 霍 alive and sulking at 23:19; struck later.** Shut by the same chain.
- **An outsider, an accident, suicide.** Shut as in round 1.

---

## 3. Faults, most serious first

### F1. Each second layer opens to a guess (leak; the lead's A1 can be bypassed)
**Where.**
- for-chung "Second layer" and chung.testimony §3. Only near miss written: a bare 「佢哋入過個艙」.
- for-mok "Second layer" and mok.testimony §3. Only near misses written: the bare saloon claim, and the question 「祁生點」.
- Engine rule (`prompts.ts`, hidden state): a secret is earned when "the detective states the substance of the secret specifically".

**Why it is real.** 莫's first layer (Exhibit 4, minute one) tells the player that he waited where everyone coming down can be seen and never saw 霍. 祁's card says 祁 landed. So "you saw 祁 come down alone" is an easy, specific guess. Put to 莫 or 鍾 as a claim, the engine's general rule earns it unless the playbook says otherwise. Nothing in either playbook says otherwise. A player can then reach "祁 came off alone" without ever reading the bench, which is exactly what the round-1 repair was meant to stop.

A bluffed source ("根叔已經認咗") is a second, smaller way past the gate, and no playbook can check it.

**Least repair.** Add one near miss to each of for-chung, for-mok, chung.testimony §3 and mok.testimony §3:
- The detective's own claim of what they saw at 23:19, with no saloon from a source, does not open the second layer.
- 鍾 answers: 「我講咗，我背住身。」
- 莫 answers: 「祁生點，你問祁生。」

Add one line for the playbook builder: "A source counts when the detective can say what it showed: the sailor's own words about opening the saloon, or the thrown back and the setting of 7 April."

### F2. 莫's first layer gives most of his second, and his holding line contradicts it (leak; contradiction in the same answer)
**Where.** for-mok, first layer; mok.testimony §3: 「等到十一點廿三分，都捉佢唔到。我以為佢見到我，坐返轉頭避我。」 and 「我搵佢唔到，咪上船搵囉。」 His holding line on who came down is 「落嚟嗰啲人我冇逐個睇。我搵霍生咋。」

**Why it is real.**
- He has just said he stood at the one place that sees the whole passage, for four minutes, waiting for one man, who never came. That already says 霍 never landed, which breaks the sailor's story and 祁's concourse.
- He then claims not to have looked at who came down. The two cannot both be true.
- "Honest about money, cannot let a thing lie" does not sit with a flat lie on top of a confession. An LLM pressed on the clash will leak 祁.

**Least repair.** In for-mok and mok.testimony, make his holding line a refusal, not a false claim: 「我見到乜，等個水手同祁生自己講先。我係你哋頭號疑犯，我講乜你哋都當我推人落水。」 Keep the second half, which he already has. Drop 「冇逐個睇」. He keeps what he saw and does not lie about having looked, so the gate holds and the voice holds.

### F3. 譚 volunteers the setting of 7 April while knowing which bench it sinks (an act without a reason)
**Where.**
- tam.testimony §1: the first account carries 「七號封艙嗰陣，我哋連啲櫈背都翻晒去尖沙咀嗰邊，坐落去個個向住中環」 unasked.
- tam.private §2: 「I know which way it sat: I heard him throw it」. tam.private §8 item 4: he "knows exactly which bench sits the wrong way".
- for-tam: "in his first account if the saloon comes up". His signed story always brings the saloon up.

**Why it is real.** A sailor of thirty-one years who heard 霍 throw that back on a boat bound for Tsim Sha Tsui knows that the setting plus that bench breaks his signature. Pride in the job is not reason enough to hand it over unasked in the same breath as the lie.

**Least repair.** In tam.testimony §1, cut the setting from the first account. Keep it as his answer when asked about the saloon (as in §2, 「冷氣艙幾時封？封成點？」). In for-tam and tam.private §6, give him the reason he tells it then: every crew on the route set those backs and the coxswain knows it, so to deny it is a lie anyone on the boats would break; he says it plainly and hopes nobody looks at a bench.

The player still gets the setting, from 譚 when asked or from the coxswain. The partner's question fires on either.

### F4. The saloon told before the first key: unwritten (soft dead end)
**Where.** for-chung, for-mok and both testimonies: the second layer opens "only once the first is out: the detective tells her/him…". The backbone engine note says the same.

**Why it is real.** A player who has read the bench may put the saloon to 鍾 or 莫 first, while they still hold their cover story. It moves nothing, because they are "asleep" or "in Tsim Sha Tsui". The player then shows the slip or the card. Now it is unclear whether the earlier telling counts. A strict director waits for a second telling the player has no reason to give, and the run stalls on 「我背住身」.

The same files list only the sailor or the bench as a source. Once 祁 has taken retreat 1, "祁生 himself now says they sat in the saloon" is a natural source, and it is not listed.

**Least repair.** One line in for-chung and for-mok, and in the backbone engine note:
- If they were told it earlier, it counts. The second layer comes the next time they are asked about the landing once the first layer is out.
- 祁's own retreat 1 is a valid source.

### F5. 鍾: 「原來佢哋入過個艙」 (contradiction)
**Where.** chung.testimony §3, the opening of the second layer.

**Why it is real.** She watched 祁 come out of that saloon and hook its chain, and heard the sailor call 「霍生」 into it. She cannot be surprised that they were inside. What she learns is that the police know it.

**Least repair.** 「……你哋知佢哋入過個艙。咁我講。」

### F6. 鍾's reason calls 祁 a liar, though she has never heard what he told the police (reason built on knowledge she lacks)
**Where.**
- chung.testimony §3: 「個水手簽咗名話清咗場，祁生係老闆，我唔想做第一個話佢哋講大話嘅人。」
- for-chung and chung.private §7: "call the last partner a liar to the police".
- public.md: the five were told only that the sailor says the deck was cleared.

**Why it is real.** 祁's statement (sat outside, parted in the concourse) is not among the things the five were told. She can call the sailor a liar. What she would say of 祁 is that he walked off and left his partner chained in. That is damaging to him and enough for her reason, but it is not calling him a liar.

**Least repair.** In all three places: 「我唔想做第一個話個水手講大話、又話祁生掉低霍生自己走嘅人。」 ("I won't be the first to say the sailor lied, and that 祁生 walked off and left 霍生.") Her reason is otherwise unchanged.

### F7. 鍾 gives the $1.9M to 景昇 after the slip while holding "the firm's business" (contradiction)
**Where.** chung.testimony §4, "After the slip": 「一百九十萬嘅事？」 answers with the amount, the date and 景昇假期有限公司. Against this:
- chung.testimony §3, holding line for "the bank file; whose 景昇 is; the firm's papers": 「公司嘅數，我唔方便講。」
- for-chung: she holds the firm's business until the second layer.

**Why it is real.** The same director, asked twice, gets two answers. She does not say whose 景昇 is, so the son's gate is not breached, but the contradiction is audible.

**Least repair.** Move the 「一百九十萬嘅事？」 answer under "After the second layer". After the slip she says only that she typed a transfer and knew the firm would not see May: 「過數單係我打嘅。公司嘅數，我唔方便講。」

### F8. chung.private: "I was looking at that passage; I'd just turned my back on it" (contradiction, private only)
**Where.** chung.private §2, 23:19, second bullet.

**Least repair.** "I'd turned my back on it, but I'd have heard feet; and when 瓊姐 shut the exit gate the passage was empty." This matches chung.testimony 「我擰轉身，但係冇腳步聲行返上嚟」.

### F9. 祁 told the sailor's second layer before his first (soft dead end)
**Where.** for-kei and kei.testimony §3: "No retreat early, none out of order."

**Why it is real.** A player who opened 譚 fully may go to 祁 with only "根叔 says only you came out", never having told him of the favour. A strict director keeps retreat 1's trigger unmet and holds.

**Least repair.** One line in for-kei and the playbook: told the sailor's second layer, he takes retreats 1 and 2 in that one answer. Retreat 2's words already put the two of them in the saloon.

### F10. The killer has no answer to "why didn't you tell the sailor he was still in there?" (killer gap)
**Where.** for-kei and kei.testimony §3, after retreat 2.

**Why it is real.** On his own retreat-2 story he walked past the sailor, leaving his drunk 62-year-old partner chained in a shut saloon on a boat about to sail back to Central, and said nothing. It is the first question a player asks, and the only lines near it ("why hook the chain", "why lie") do not answer it.

**Least repair.** One line in for-kei and kei.testimony: 「個水手企喺度，望住我行出去，佢識睇。我嬲，唔想講。」 It leads nobody and fits his "the sailor saw".

### F11. Nothing points a player back to 鍾 or 莫 after the bench (missing pointer)
**Where.** The holding lines of 鍾 (「我背住身」) and of 莫 (as written).

**Why it is real.** After 譚's first layer the natural next stop is 祁 (retreat 1), and then the player stalls at "both got off". To go on, the player must go back to the two witnesses and say the one thing that moves them, that the two sat in the saloon. Neither holding line hints that the sailor's story is what keeps them quiet. Most players will get there, but nothing on the case's side helps.

**Least repair.** One pressed line each, which together with F2 costs nothing:
- 鍾: 「個水手簽咗名話清咗場。我一個文員，點同佢爭？」
- 莫: the refusal in F2, 「等個水手同祁生自己講先」.

Both point at the sailor, and the sailor points at the bench.

---

## 4. Retreats and the killer

- **Order.** The retreats come in the order the evidence forces: the bench, then 譚 1, retreat 1; then 鍾 2 or 莫 2, then 譚 2, retreat 2; then 莫, the sailor, a fall. F9 is the one order not written.
- **No confession.** No retreat confesses. Retreat 2 owns the chain and the lie, not the blow.
- **His secret is not the crime.** The guarantee opens only with the bank's letter and 阿倫's word together.
- **Questions with no answer.** Only F10. Everything else is covered:
  - the glasses: 「我冇留意」
  - watching the last boat leave: 「我冇留意」
  - when the police reached him: the 01:30 call
  - being told of 莫 early: 「我唔知佢喺度」

## 5. The authors' audits, round 2

Each author's §8 still carries points that round 1 settled. These are housekeeping, not faults, but a builder reading them may "fix" the settled text back.
- **fok.private §8.4:** the old fall.
- **kei.private §8.1, §8.2, §8.3:** the sailor's knowledge, 霍太 at 01:10, the 01:30 call.
- **tam.private §8.1, §8.2, §8.5, §8.6, §8.7.**
- **mok.private §8.4:** the card.
- **chung.private §8.1 and §8.7.**

Mark each "settled in round 1 (see round1-repairs.md)". Every other audit point was judged in round 1, and none is reopened here.

## 6. Rulings proposed for the lead author

**Backbone**
- Engine notes, 鍾 and 莫 (F1, F4):
  - The detective's own guess at what they saw does not open the second layer.
  - A source counts when the detective can say what it showed.
  - A saloon told before the first key counts.
  - 祁's retreat 1 is a source.
- Engine notes, 祁 (F9): 譚's second layer told first gives retreats 1 and 2 in one answer.
- 譚 (F3): the setting is given when the saloon is asked about, not unasked, for the reason given in F3.

**for-chung:** F1 near miss; F4; F6, her reason; F7, the $1.9M after the second layer; F11, the pressed line.

**for-mok:** F1 near miss; F2, the refusal replaces 「冇逐個睇」; F4.

**for-tam:** F3, "when asked about the saloon", with the reason.

**for-kei:** F9; F10.

**Perspectives**
- chung.testimony §3 and §4: F1, F5, F6, F7, F11.
- chung.private §2 and §7: F6, F8.
- mok.testimony §3: F1, F2.
- tam.testimony §1: F3.
- tam.private §6: F3.
- kei.testimony §3: F9, F10.
- All §8 audits: mark the settled points (§5).
