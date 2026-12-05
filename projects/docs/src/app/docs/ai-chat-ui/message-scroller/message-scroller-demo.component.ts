import { Component, signal } from '@angular/core';
import {
  LkBubble,
  LkBubbleContent,
  LkButton,
  LkMessage,
  LkMessageContent,
  LkMessageScroller,
  LkMessageScrollerButton,
  LkMessageScrollerContent,
  LkMessageScrollerItem,
  LkMessageScrollerViewport,
} from 'lk';

@Component({
  selector: 'app-message-scroller-demo',
  imports: [
    LkButton,
    LkBubble,
    LkBubbleContent,
    LkMessage,
    LkMessageContent,
    LkMessageScroller,
    LkMessageScrollerViewport,
    LkMessageScrollerContent,
    LkMessageScrollerItem,
    LkMessageScrollerButton,
  ],
  template: `
    <div class="flex w-full max-w-md flex-col gap-3">
      <div class="flex items-center justify-end">
        <button lkButton variant="outline" size="sm" (click)="appendMessage()">
          Append message
        </button>
      </div>

      <lk-message-scroller
        class="h-72 rounded-xl border border-border bg-card p-3"
        [autoScroll]="true"
        [defaultScrollPosition]="'end'"
      >
        <lk-message-scroller-viewport>
          <lk-message-scroller-content class="gap-4">
            @for (msg of messages(); track msg.id) {
              <lk-message-scroller-item [messageId]="msg.id" [scrollAnchor]="msg.role === 'user'">
                <lk-message [align]="msg.role === 'user' ? 'end' : 'start'">
                  <lk-message-content>
                    <lk-bubble [variant]="msg.role === 'user' ? 'default' : 'secondary'">
                      <lk-bubble-content>{{ msg.text }}</lk-bubble-content>
                    </lk-bubble>
                  </lk-message-content>
                </lk-message>
              </lk-message-scroller-item>
            }
          </lk-message-scroller-content>
        </lk-message-scroller-viewport>
        <button lkMessageScrollerButton direction="end"></button>
      </lk-message-scroller>
    </div>
  `,
})
export class MessageScrollerDemoComponent {
  readonly messages = signal([
    { id: '1', role: 'assistant', text: 'Welcome! Scroll up to pause auto-scroll.' },
    { id: '2', role: 'user', text: 'Got it, testing the scroller.' },
    { id: '3', role: 'assistant', text: 'Click "Append message" to stream new turns.' },
    { id: '4', role: 'user', text: 'How does the floating button work?' },
    { id: '5', role: 'assistant', text: 'It appears whenever you scroll away from the bottom.' },
  ]);

  appendMessage(): void {
    const nextId = String(this.messages().length + 1);
    this.messages.update((list) => [
      ...list,
      {
        id: nextId,
        role: Number(nextId) % 2 === 0 ? 'user' : 'assistant',
        text: `Streamed message #${nextId} appended to the transcript.`,
      },
    ]);
  }
}
