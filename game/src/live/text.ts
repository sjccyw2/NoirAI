// Quiet mode: the same conversation, typed. Each line goes to the Worker,
// where one text model applies the same rules as the spoken game and writes
// the character's reply. No microphone, no audio, a fraction of the cost.
import { ApiError, api } from '../api';
import type { Progress, SessionMode, Turn } from '../shared';
import type { Conversation, LiveHandlers } from './session';

interface TextRequest {
  caseId: string;
  characterId: string;
  mode: Exclude<SessionMode, 'narration' | 'scene'>;
  revealed?: boolean;
  progress?: Progress;
  /** Something already said to the partner on the way in. */
  handoff?: string;
  /** Accusation only: how many of the turns in the history were said since the accusation began. */
  accusationTurns?: () => number;
}

export class TextSession implements Conversation {
  private closed = false;
  private busy = false;

  constructor(
    private request: TextRequest,
    /** The conversation so far, read fresh each time so replies always see the latest lines. */
    private history: () => Turn[],
    private handlers: LiveHandlers,
  ) {}

  async start(): Promise<void> {
    this.handlers.onStatus('live');
    if (this.request.handoff) return this.exchange(this.request.handoff, true);
    // The partner greets you, and a cornered killer starts talking, without being asked.
    const opens = this.request.mode === 'confession' || (this.request.mode === 'partner' && this.history().length === 0);
    if (opens) await this.exchange('', false);
  }

  say(text: string): void {
    void this.exchange(text, true);
  }

  present(text: string, source: string): void {
    void this.exchange(`(The detective puts this in front of you without a word, ${source}: "${text.slice(0, 900)}")`, false);
  }

  private async exchange(message: string, record: boolean): Promise<void> {
    if (this.closed || this.busy) return;
    this.busy = true;
    const history = this.history();
    if (record && message) this.handlers.onTurn('user', message);
    this.handlers.onThinking(true);
    try {
      const { accusationTurns, ...request } = this.request;
      const { reply } = await api.talk({ ...request, message, history, accusationTurns: accusationTurns?.() });
      if (this.closed) return;
      this.handlers.onCaption('assistant', reply);
      this.handlers.onTurn('assistant', reply);
    } catch (err) {
      if (!this.closed) this.handlers.onStatus('error', err instanceof ApiError ? err.message : 'No reply came back. Try again.');
    } finally {
      this.busy = false;
      this.handlers.onThinking(false);
    }
  }

  setMuted(): void {}

  async close(): Promise<void> {
    this.closed = true;
  }
}
