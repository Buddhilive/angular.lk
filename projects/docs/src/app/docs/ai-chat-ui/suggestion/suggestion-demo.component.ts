import { Component, signal } from '@angular/core';
import { LkSuggestion, LkSuggestions } from 'lk';

@Component({
  selector: 'app-suggestion-demo',
  imports: [LkSuggestions, LkSuggestion],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-suggestions>
        @for (item of prompts; track item) {
          <button [lkSuggestion]="item" (suggestionClick)="selected.set($event)">
            {{ item }}
          </button>
        }
      </lk-suggestions>
      <div class="rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
        Selected prompt: <span class="font-medium text-foreground">{{ selected() || 'None yet' }}</span>
      </div>
    </div>
  `,
})
export class SuggestionDemoComponent {
  readonly prompts = [
    'Refactor component to signals',
    'Write Vitest unit tests',
    'Audit WCAG 2.2 AA contrast',
    'Generate CLI registry manifest',
  ];
  readonly selected = signal('');
}
