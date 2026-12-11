// Creates a custom GPT-Live voice for each character from the description in
// src/casting.ts and records the ids in src/voices.json, which the Worker then
// uses instead of the built-in fallback voices.
//
// Creating a voice is free, but an organisation can hold at most 100
// prompt-designed voices and the game has 65 characters, so cases are named
// explicitly. Characters that already have a voice are skipped.
//   OPENAI_API_KEY=sk-... npx tsx scripts/design-voices.ts case_001 [case_002 …] [partner] [narrator]
// Listen to the result in the game (or the OpenAI voice playground), adjust the
// description in casting.ts, delete the entry from voices.json and run again.
import { readFileSync, writeFileSync } from 'node:fs';
import { getCase } from '../src/cases';
import { CASTING, NARRATOR_CAST, PARTNER_CAST } from '../src/casting';

const file = new URL('../src/voices.json', import.meta.url);
const voices = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Record<string, string>>;
const voicesAny = voices as unknown as Record<string, unknown>;
// Numbered cases (case_001 …) and last cases (last_1 …).
const wanted = process.argv.slice(2).filter((a) => a.startsWith('case_') || a.startsWith('last_'));
const wantPartner = process.argv.includes('partner');
const wantNarrator = process.argv.includes('narrator');

async function create(name: string, prompt: string): Promise<string | null> {
  const res = await fetch('https://api.openai.com/v1/audio/voices', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'prompt', name, prompt, model: 'auto' }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data.id) {
    console.error(`${name} failed: ${data?.error?.message ?? res.status}`);
    return null;
  }
  return data.id as string;
}

// Conan and the narrator each have one voice for every case: `npx tsx scripts/design-voices.ts partner narrator`
for (const [key, wantIt, name, design] of [
  ['partner', wantPartner, 'Five Liars Conan', PARTNER_CAST.design],
  ['narrator', wantNarrator, 'Five Liars narrator', NARRATOR_CAST.design],
] as const) {
  if (!wantIt) continue;
  if (voicesAny[key]) console.log(`${key} already has ${voicesAny[key]}`);
  else {
    const id = await create(name, design);
    if (id) {
      voicesAny[key] = id;
      writeFileSync(file, `${JSON.stringify(voices, null, 2)}\n`);
      console.log(`${key} -> ${id}`);
    }
  }
}

if (!wanted.length && !wantPartner && !wantNarrator) {
  console.error('Name the cases to design voices for, e.g. `npx tsx scripts/design-voices.ts case_001`.');
  process.exit(1);
}

for (const caseId of wanted) {
  const scenario = getCase(caseId);
  const casting = CASTING[caseId];
  if (!scenario || !casting) {
    console.error(`Unknown case ${caseId}.`);
    continue;
  }
  // A case with a host of its own for the cold open has a voice for him too.
  if (casting.host && !voices[caseId]?.host) {
    const id = await create(`Five Liars ${caseId} host`, casting.host.design);
    if (id) {
      voices[caseId] = { ...voices[caseId], host: id };
      writeFileSync(file, `${JSON.stringify(voices, null, 2)}\n`);
      console.log(`${caseId}/host (${scenario.host?.name ?? 'the host'}) -> ${id}`);
    }
  }
  for (const suspect of scenario.suspects) {
    // Conan himself, a suspect in a last case: he has his own voice already (partner).
    if (casting.cast[suspect.id]?.same === 'partner') {
      console.log(`${caseId}/${suspect.id} is Conan: the partner's voice`);
      continue;
    }
    if (voices[caseId]?.[suspect.id]) {
      console.log(`${caseId}/${suspect.id} already has ${voices[caseId][suspect.id]}`);
      continue;
    }
    const id = await create(`Five Liars ${caseId} ${suspect.id}`, casting.cast[suspect.id].design);
    if (!id) continue;
    voices[caseId] = { ...voices[caseId], [suspect.id]: id };
    writeFileSync(file, `${JSON.stringify(voices, null, 2)}\n`);
    console.log(`${caseId}/${suspect.id} (${suspect.name}) -> ${id}`);
  }
}
