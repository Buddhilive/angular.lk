import { Component, signal } from '@angular/core';
import {
  LkBubble,
  LkBubbleContent,
  LkButton,
  LkConversation,
  LkConversationContent,
  LkConversationDownload,
  LkConversationEmptyState,
  LkConversationScrollButton,
  LkMessage,
  LkMessageContent,
  type ConversationMessageExport,
} from 'lk';

@Component({
  selector: 'app-conversation-demo',
  imports: [
    LkButton,
    LkConversation,
    LkConversationContent,
    LkConversationEmptyState,
    LkConversationScrollButton,
    LkConversationDownload,
    LkMessage,
    LkMessageContent,
    LkBubble,
    LkBubbleContent,
  ],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-2">
        <button lkButton size="sm" variant="outline" (click)="appendTurn()">Add message</button>
        <button lkButton size="sm" variant="ghost" (click)="messages.set([])">Clear</button>
      </div>
      <div class="h-72 overflow-hidden rounded-xl border border-border bg-card">
        <lk-conversation>
          <lk-conversation-content>
            @if (messages().length === 0) {
              <lk-conversation-empty-state
                title="Start a new thread"
                description="Click 'Add message' to stream turns into the auto-scrolling viewport."
              />
            } @else {
              @for (item of messages(); track $index) {
                <lk-message [align]="item.role === 'User' ? 'end' : 'start'">
                  <lk-message-content>
                    <lk-bubble [variant]="item.role === 'User' ? 'default' : 'secondary'">
                      <lk-bubble-content>{{ item.content }}</lk-bubble-content>
                    </lk-bubble>
                  </lk-message-content>
                </lk-message>
              }
            }
          </lk-conversation-content>
          <button lkConversationScrollButton></button>
          <button
            lkConversationDownload
            [messages]="messages()"
            (downloaded)="lastExport.set($event)"
          ></button>
        </lk-conversation>
      </div>
      @if (lastExport()) {
        <p class="text-xs text-muted-foreground">
          Exported {{ lastExport().length }} characters of Markdown transcript.
        </p>
      }
    </div>
  `,
})
export class ConversationDemoComponent {
  readonly messages = signal<ConversationMessageExport[]>([
    { role: 'User', content: 'Summarize the signal architecture.', timestamp: '09:10' },
    { role: 'Assistant', content: 'Signals model reactive state synchronously with fine-grained tracking.', timestamp: '09:11' },
  ]);
  readonly lastExport = signal('');

  protected appendTurn(): void {
    const idx = this.messages().length + 1;
    this.messages.update((prev) => [
      ...prev,
      {
        role: idx % 2 === 1 ? 'User' : 'Assistant',
        content: `Turn #${idx}: Verified incremental stream synchronization.`,
      },
    ]);
  }
}
