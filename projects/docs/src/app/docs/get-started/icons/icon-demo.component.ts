import { Component } from '@angular/core';
import {
  LucideCheck,
  LucideCircleExclamationPoint,
  LucideCompass,
  LucideLayers,
  LucideSparkles,
} from '@lucide/angular';
import { LkIcon } from 'lk';

@Component({
  selector: 'app-icon-demo',
  imports: [LkIcon],
  template: `
    <div class="space-y-6 rounded-xl border border-border bg-card p-6 text-card-foreground">
      <div>
        <p class="text-sm font-medium">Size Variants (decorative, <code>aria-hidden="true"</code>)</p>
        <div class="mt-3 flex flex-wrap items-end gap-5">
          @for (item of sizes; track item) {
            <div class="flex flex-col items-center gap-1.5">
              <lk-icon [icon]="compassIcon" [size]="item" />
              <span class="font-mono text-xs text-muted-foreground">{{ item }}</span>
            </div>
          }
        </div>
      </div>

      <div class="border-t border-border pt-4">
        <p class="text-sm font-medium">Accessible Labeled Icons (<code>role="img"</code>)</p>
        <div class="mt-3 flex flex-wrap items-center gap-6">
          <div class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="checkIcon" size="sm" label="Verified status" />
            <span>Status verified</span>
          </div>
          <div class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="layersIcon" size="md" label="Component layers" />
            <span>Multi-layer architecture</span>
          </div>
          <div class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="alertIcon" size="md" label="Attention required" />
            <span>Explicit aria-label exposed</span>
          </div>
          <div class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="sparklesIcon" size="md" [strokeWidth]="1.5" />
            <span>Custom strokeWidth (1.5)</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class IconDemoComponent {
  protected readonly sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
  protected readonly compassIcon = LucideCompass;
  protected readonly checkIcon = LucideCheck;
  protected readonly layersIcon = LucideLayers;
  protected readonly alertIcon = LucideCircleExclamationPoint;
  protected readonly sparklesIcon = LucideSparkles;
}
