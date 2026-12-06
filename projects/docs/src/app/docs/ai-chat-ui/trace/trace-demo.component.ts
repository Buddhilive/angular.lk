import { Component, signal } from '@angular/core';
import { LkButton, LkTrace, LkTraceContent, LkTraceStep, LkTraceTrigger } from 'lk';

@Component({
  selector: 'app-trace-demo',
  imports: [LkButton, LkTrace, LkTraceTrigger, LkTraceContent, LkTraceStep],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-2">
        <button lkButton size="sm" variant="outline" (click)="status.set('running')">Running</button>
        <button lkButton size="sm" variant="outline" (click)="status.set('complete')">Complete</button>
      </div>
      <lk-trace [(open)]="open" [status]="status()">
        <lk-trace-trigger [status]="status()" duration="245ms">
          Query Planner Trace
        </lk-trace-trigger>
        <lk-trace-content>
          <lk-trace-step label="Inspect workspace schema" status="complete" meta="48ms" />
          <lk-trace-step label="Synthesize SQL projection" status="complete" meta="112ms" />
          <lk-trace-step
            label="Verify row-level policy"
            [status]="status() === 'running' ? 'running' : 'complete'"
            [meta]="status() === 'running' ? '...' : '85ms'"
          />
        </lk-trace-content>
      </lk-trace>
    </div>
  `,
})
export class TraceDemoComponent {
  readonly open = signal(true);
  readonly status = signal<'running' | 'complete'>('complete');
}
