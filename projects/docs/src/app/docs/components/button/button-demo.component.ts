import { Component } from '@angular/core';
import { LucideArrowRight, LucidePlus } from '@lucide/angular';
import { LkButton, LkIcon } from 'lk';

@Component({
  selector: 'app-button-demo',
  imports: [LkButton, LkIcon],
  template: `
    <div class="space-y-6 rounded-lg border border-border bg-card p-6">
      <div class="flex flex-wrap items-center gap-3">
        <button lkButton type="button">Default</button>
        <button lkButton type="button" variant="secondary">Secondary</button>
        <button lkButton type="button" variant="destructive">Destructive</button>
        <button lkButton type="button" variant="outline">Outline</button>
        <button lkButton type="button" variant="ghost">Ghost</button>
        <a lkButton href="#button-link" variant="link">Link</a>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <button lkButton type="button" size="xs">Extra Small</button>
        <button lkButton type="button" size="sm">Small</button>
        <button lkButton type="button" size="default">Default</button>
        <button lkButton type="button" size="lg">
          Large
          <lk-icon [icon]="arrowRightIcon" size="sm" />
        </button>
        <button lkButton type="button" size="icon" aria-label="Add item">
          <lk-icon [icon]="plusIcon" size="sm" />
        </button>
        <button lkButton type="button" disabled>Disabled</button>
      </div>
    </div>
  `,
})
export class ButtonDemoComponent {
  protected readonly plusIcon = LucidePlus;
  protected readonly arrowRightIcon = LucideArrowRight;
}
