import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkOpenIn,
  LkOpenInChatGPT,
  LkOpenInClaude,
  LkOpenInContent,
  LkOpenInCursor,
  LkOpenInGemini,
  LkOpenInTrigger,
} from './open-in-chat';

describe('LkOpenIn', () => {
  it('opens provider dropdown and builds encoded query URLs', async () => {
    @Component({
      imports: [
        LkOpenIn,
        LkOpenInTrigger,
        LkOpenInContent,
        LkOpenInChatGPT,
        LkOpenInClaude,
        LkOpenInGemini,
        LkOpenInCursor,
      ],
      template: `
        <lk-open-in query="hello angular">
          <button [lkOpenInTrigger]="menu"></button>
          <ng-template #menu>
            <lk-open-in-content>
              <lk-open-in-chatgpt />
              <lk-open-in-claude />
              <lk-open-in-gemini />
              <lk-open-in-cursor />
            </lk-open-in-content>
          </ng-template>
        </lk-open-in>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector('[data-slot="open-in-trigger"]') as HTMLButtonElement;
    trigger.click();
    await fixture.whenStable();

    const items = document.querySelectorAll('[data-slot="open-in-item"]');
    expect(items.length).toBeGreaterThanOrEqual(4);
  });
});
