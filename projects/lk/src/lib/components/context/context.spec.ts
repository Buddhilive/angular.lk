import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  formatCompactTokens,
  LkContext,
  LkContextCacheUsage,
  LkContextContent,
  LkContextContentBody,
  LkContextContentFooter,
  LkContextContentHeader,
  LkContextInputUsage,
  LkContextOutputUsage,
  LkContextReasoningUsage,
  LkContextTrigger,
} from './context';

describe('LkContext', () => {
  it('formats compact token counts and displays context window percentage', async () => {
    expect(formatCompactTokens(64000)).toBe('64K');

    @Component({
      imports: [
        LkContext,
        LkContextTrigger,
        LkContextContent,
        LkContextContentHeader,
        LkContextContentBody,
        LkContextInputUsage,
        LkContextOutputUsage,
        LkContextReasoningUsage,
        LkContextCacheUsage,
        LkContextContentFooter,
      ],
      template: `
        <lk-context
          [usedTokens]="32000"
          [maxTokens]="128000"
          [costUsd]="0.0125"
          [usage]="{ inputTokens: 20000, outputTokens: 12000 }"
        >
          <button lkContextTrigger></button>
          <lk-context-content>
            <lk-context-content-header />
            <lk-context-content-body>
              <lk-context-input-usage />
              <lk-context-output-usage />
              <lk-context-reasoning-usage />
              <lk-context-cache-usage />
            </lk-context-content-body>
            <lk-context-content-footer />
          </lk-context-content>
        </lk-context>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector('[data-slot="context-trigger"]') as HTMLElement;
    expect(trigger.textContent).toContain('25%');
  });
});
