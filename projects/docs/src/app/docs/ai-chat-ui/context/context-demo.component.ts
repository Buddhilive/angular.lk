import { Component } from '@angular/core';
import {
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
} from 'lk';

@Component({
  selector: 'app-context-demo',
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
    <div class="flex items-center gap-3">
      <lk-context
        [usedTokens]="48200"
        [maxTokens]="128000"
        [costUsd]="0.0342"
        modelId="gemini-2.5-pro"
        [usage]="{ inputTokens: 32400, outputTokens: 8600, reasoningTokens: 4200, cachedInputTokens: 3000 }"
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
      <span class="text-xs text-muted-foreground">Hover or focus badge for token breakdown</span>
    </div>
  `,
})
export class ContextDemoComponent {}
