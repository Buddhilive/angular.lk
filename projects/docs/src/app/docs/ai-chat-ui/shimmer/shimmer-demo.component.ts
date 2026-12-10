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
        <div>
          <lk-shimmer [duration]="duration()" class="text-sm text-muted-foreground">
            Generating response&hellip;
          </lk-shimmer>
        </div>
        <div>
          <lk-shimmer [duration]="duration()" class="shimmer-spread-24 text-xs text-muted-foreground">
            Synthesizing TypeScript interfaces ({{ duration() }}s cycle)
          </lk-shimmer>
        </div>
        <div>
          <p class="shimmer shimmer-color-blue-500/60 text-xs font-medium text-muted-foreground">
            Custom highlight color utility
          </p>
        </div>
      </div>
    </div>
  `,
})
export class ShimmerDemoComponent {
  readonly duration = signal(2);
}
