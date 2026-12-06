import { Component } from '@angular/core';
import {
  LkOpenIn,
  LkOpenInChatGPT,
  LkOpenInClaude,
  LkOpenInContent,
  LkOpenInCursor,
  LkOpenInGemini,
  LkOpenInLabel,
  LkOpenInSeparator,
  LkOpenInTrigger,
  LkOpenInV0,
} from 'lk';

@Component({
  selector: 'app-open-in-chat-demo',
  imports: [
    LkOpenIn,
    LkOpenInTrigger,
    LkOpenInContent,
    LkOpenInLabel,
    LkOpenInSeparator,
    LkOpenInChatGPT,
    LkOpenInClaude,
    LkOpenInGemini,
    LkOpenInV0,
    LkOpenInCursor,
  ],
  template: `
    <lk-open-in query="Explain Angular 22 signal forms and linkedSignal">
      <button [lkOpenInTrigger]="openInMenu"></button>
      <ng-template #openInMenu>
        <lk-open-in-content>
          <lk-open-in-label>Continue prompt in</lk-open-in-label>
          <lk-open-in-separator />
          <lk-open-in-gemini />
          <lk-open-in-chatgpt />
          <lk-open-in-claude />
          <lk-open-in-cursor />
          <lk-open-in-v0 />
        </lk-open-in-content>
      </ng-template>
    </lk-open-in>
  `,
})
export class OpenInChatDemoComponent {}
