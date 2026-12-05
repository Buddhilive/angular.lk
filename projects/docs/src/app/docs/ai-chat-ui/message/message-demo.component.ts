import { Component } from '@angular/core';
import {
  LkBubble,
  LkBubbleContent,
  LkMessage,
  LkMessageAvatar,
  LkMessageContent,
  LkMessageFooter,
  LkMessageGroup,
  LkMessageHeader,
} from 'lk';

@Component({
  selector: 'app-message-demo',
  imports: [
    LkMessageGroup,
    LkMessage,
    LkMessageAvatar,
    LkMessageContent,
    LkMessageHeader,
    LkMessageFooter,
    LkBubble,
    LkBubbleContent,
  ],
  template: `
    <lk-message-group class="w-full max-w-md gap-4">
      <lk-message align="start">
        <lk-message-avatar class="size-8 text-xs font-medium">AI</lk-message-avatar>
        <lk-message-content>
          <lk-message-header>Assistant</lk-message-header>
          <lk-bubble variant="secondary">
            <lk-bubble-content>
              How can I help you structure your Angular 22 components today?
            </lk-bubble-content>
          </lk-bubble>
          <lk-message-footer>09:12 AM</lk-message-footer>
        </lk-message-content>
      </lk-message>

      <lk-message align="end">
        <lk-message-avatar class="size-8 text-xs font-medium">U</lk-message-avatar>
        <lk-message-content>
          <lk-bubble variant="default">
            <lk-bubble-content>
              Let's build the Stage 6 AI chat primitives.
            </lk-bubble-content>
          </lk-bubble>
          <lk-message-footer>09:13 AM</lk-message-footer>
        </lk-message-content>
      </lk-message>
    </lk-message-group>
  `,
})
export class MessageDemoComponent {}
