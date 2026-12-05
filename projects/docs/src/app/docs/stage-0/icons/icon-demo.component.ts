import { Component } from '@angular/core';
import { Check, Info, Palette, Sparkles } from 'lucide-angular';
import { LkIcon } from 'lk';

@Component({
  selector: 'app-icon-demo',
  imports: [LkIcon],
  template: `
    <div class="space-y-6 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div>
        <h3 class="text-sm font-semibold">Size Variants</h3>
        <div class="mt-3 flex flex-wrap items-center gap-4">
          <lk-icon [icon]="sparklesIcon" size="xs" />
          <lk-icon [icon]="sparklesIcon" size="sm" />
          <lk-icon [icon]="sparklesIcon" size="md" />
          <lk-icon [icon]="sparklesIcon" size="lg" />
          <lk-icon [icon]="sparklesIcon" size="xl" />
        </div>
      </div>

      <div>
        <h3 class="text-sm font-semibold">Accessibility Semantics</h3>
        <div class="mt-3 flex flex-wrap items-center gap-6">
          <span class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="checkIcon" size="sm" class="text-primary" />
            Decorative (next to visible label)
          </span>

          <span class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="infoIcon" size="md" label="System information" />
            Standalone with aria-label
          </span>

          <span class="inline-flex items-center gap-2 text-sm">
            <lk-icon [icon]="paletteIcon" size="md" [strokeWidth]="1.5" label="Theme palette" />
            Custom strokeWidth (1.5)
          </span>
        </div>
      </div>
    </div>
  `,
})
export class IconDemoComponent {
  protected readonly sparklesIcon = Sparkles;
  protected readonly checkIcon = Check;
  protected readonly infoIcon = Info;
  protected readonly paletteIcon = Palette;
}
