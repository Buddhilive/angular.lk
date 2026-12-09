import { Component } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { LkButton, LkIcon } from 'lk';

@Component({
  selector: 'app-button-size',
  imports: [LkButton, LkIcon],
  template: `
    <div class="flex flex-col items-start gap-8 sm:flex-row">
      <div class="flex items-start gap-2">
        <button lkButton type="button" size="sm" variant="outline">Small</button>
        <button lkButton type="button" size="icon-sm" aria-label="Submit" variant="outline">
          <lk-icon [icon]="arrowUpRightIcon" size="sm" />
        </button>
      </div>
      <div class="flex items-start gap-2">
        <button lkButton type="button" variant="outline">Default</button>
        <button lkButton type="button" size="icon" aria-label="Submit" variant="outline">
          <lk-icon [icon]="arrowUpRightIcon" size="sm" />
        </button>
      </div>
      <div class="flex items-start gap-2">
        <button lkButton type="button" variant="outline" size="lg">Large</button>
        <button lkButton type="button" size="icon-lg" aria-label="Submit" variant="outline">
          <lk-icon [icon]="arrowUpRightIcon" size="sm" />
        </button>
      </div>
    </div>
  `,
})
export class ButtonSizeComponent {
  protected readonly arrowUpRightIcon = LucideArrowUpRight;
}
