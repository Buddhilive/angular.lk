import { Component, signal } from '@angular/core';
import { LkButton, LkShimmer } from 'lk';

@Component({
  selector: 'app-shimmer-demo',
  imports: [LkShimmer, LkButton],
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-2">
        <button lkButton size="sm" variant="outline" (click)="duration.set(1.2)">Fast (1.2s)</button>
        <button lkButton size="sm" variant="outline" (click)="duration.set(2)">Normal (2s)</button>
        <button lkButton size="sm" variant="outline" (click)="duration.set(3.5)">Calm (3.5s)</button>
      </div>
      <div class="space-y-2 rounded-lg border border-border bg-card p-4">
        <lk-shimmer [duration]="duration()" class="text-sm font-medium">
          Generating architectural plan and indexing repository files...
        </lk-shimmer>
        <div>
          <lk-shimmer [duration]="duration()" class="text-xs">
            Synthesizing TypeScript interfaces ({{ duration() }}s cycle)
          </lk-shimmer>
        </div>
      </div>
    </div>
  `,
})
export class ShimmerDemoComponent {
  readonly duration = signal(2);
}
