import { Component, signal } from '@angular/core';
import { LkButton, LkReasoning, LkReasoningContent, LkReasoningTrigger } from 'lk';

@Component({
  selector: 'app-reasoning-demo',
  imports: [LkButton, LkReasoning, LkReasoningTrigger, LkReasoningContent],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-2">
        <button lkButton size="sm" variant="outline" (click)="simulateStream()">
          {{ streaming() ? 'Finish thinking' : 'Simulate streaming' }}
        </button>
      </div>
      <lk-reasoning [isStreaming]="streaming()" [duration]="duration()" [(open)]="open">
        <lk-reasoning-trigger />
        <lk-reasoning-content [content]="thoughtMarkdown" />
      </lk-reasoning>
    </div>
  `,
})
export class ReasoningDemoComponent {
  readonly open = signal(true);
  readonly streaming = signal(false);
  readonly duration = signal<number | undefined>(4);

  readonly thoughtMarkdown = [
    '1. Checked `package.json` workspace entries and Angular 22 standalone defaults.',
    '2. Verified wrapper components expose context tokens directly on host injectors.',
    '3. Selected native `<details>` semantics for keyboard-accessible disclosure.',
  ].join('\n');

  protected simulateStream(): void {
    const next = !this.streaming();
    this.streaming.set(next);
    this.duration.set(next ? undefined : 4);
    this.open.set(true);
  }
}
