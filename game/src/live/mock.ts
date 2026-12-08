// A stand-in for GPT-Live used with ?mock in the address bar. It lets the whole
// interface be exercised, by hand or in automated tests, with no server, no
// microphone and no cost. Type in the box in the room to play the detective.
import type { SessionRequest } from '../shared';
import { voiceLevel } from '../sound';
import type { LiveHandlers, Transport } from './session';

declare global {
  interface Window {
    __mockEar?: { say: (text: string) => void };
    /** Mock mode: how many readers (the narrator, a character saying one line) are open, for the tests. */
    __mockReaders?: number;
    /** Mock mode: what the narrator reads for a comic. The real narrator gets the script from the Worker. */
    __mockScript?: string;
    /** For the automated tests: has the comics set their recordings aside, so the live reading can be tried on a case that has one. */
    __noRecordings?: boolean;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class MockTransport implements Transport {
  private open = true;
  private ear = { say: (text: string) => void this.hear(text) };

  constructor(
    private request: Omit<SessionRequest, 'sdp'>,
    private emit: (event: unknown) => void,
    private handlers: LiveHandlers,
  ) {
    // Readers hear nobody, so they never take over the box that stands in for the microphone.
    if (request.mode !== 'line' && request.mode !== 'narration') window.__mockEar = this.ear;
    else window.__mockReaders = (window.__mockReaders ?? 0) + 1;
    void this.begin();
  }

  /** One line at a time: a second line waits for the first to finish, as a real voice would. */
  private speaking: Promise<void> = Promise.resolve();

  private speak(text: string): Promise<void> {
    this.speaking = this.speaking.then(() => this.utter(text));
    return this.speaking;
  }

  private async utter(text: string): Promise<void> {
    for (const word of text.split(' ')) {
      if (!this.open) return;
      this.emit({ type: 'session.output_transcript.delta', delta: `${word} ` });
      const level = 0.3 + Math.random() * 0.6;
      voiceLevel(level);
      this.handlers.onLevel(level);
      await sleep(45);
    }
    this.handlers.onLevel(0);
  }

  private async begin(): Promise<void> {
    await sleep(150);
    this.handlers.onStatus(this.request.mode === 'interrogation' || this.request.mode === 'listen' ? 'standby' : 'live');
    if (this.request.mode === 'line') await this.speak(this.request.line ?? '');
    if (this.request.mode === 'partner' && !this.request.history?.length) await this.speak('Boss. Coffee here is terrible. What do you need?');
    if (this.request.mode === 'narration') {
      const comic = this.request.script && this.request.script !== 'briefing' ? window.__mockScript : undefined;
      await this.speak(comic ?? 'London, 1885. The city is a labyrinth of shadows and gaslight. This is the mock narrator reading the briefing.');
    }
    if (this.request.mode === 'scene') await this.speak('Here we are, boss. Look around, and tap anything that catches your eye.');
    if (this.request.mode === 'confession') await this.speak('Very well. You have me. I did it, and I would do it again.');
  }

  private async hear(text: string): Promise<void> {
    this.emit({ type: 'session.resumed' });
    this.emit({ type: 'session.input_transcript.delta', delta: text });
    if (this.request.mode === 'listen') return; // the listener only writes it down
    // Like the real suspects, the mock one says nothing when the detective turns to speak to Conan.
    if (this.request.mode === 'interrogation' && /\bconan\b/i.test(text)) return;
    await sleep(300);
    this.emit({ type: 'session.delegation.created', delegation: { id: 'mock' } });
    await sleep(400);
    const reply =
      this.request.mode === 'scene'
        ? 'Nothing there that helps us, boss.'
        : /evidence|proof|saw you/i.test(text)
          ? 'All right. I lied about where I was. The truth is I was somewhere I should not have been.'
          : 'I have told the constable everything already. I was exactly where I said I was.';
    await this.speak(reply);
  }

  send(event: Record<string, unknown>): void {
    if (event.type !== 'session.instructions.append') return;
    // A line the character was told to say word for word is said; anything else gets the stock reaction.
    const line = /<say>([\s\S]*?)<\/say>/.exec(String(event.content ?? ''))?.[1];
    void this.speak(line ?? 'Where did you get that? That proves nothing.');
  }

  setMuted(): void {}

  async close(): Promise<void> {
    if (this.open && (this.request.mode === 'line' || this.request.mode === 'narration')) window.__mockReaders = Math.max(0, (window.__mockReaders ?? 1) - 1);
    this.open = false;
    if (window.__mockEar === this.ear) delete window.__mockEar;
  }
}
