import { Component } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { LkButton, LkIcon } from 'lk';

@Component({
  selector: 'app-button-rounded',
  imports: [LkButton, LkIcon],
  template: `
    <div class="flex flex-col gap-8">
      <button
        lkButton
        type="button"
        variant="outline"
        size="icon"
        class="rounded-full"
        aria-label="Scroll to top"
      >
        <lk-icon [icon]="arrowUpIcon" size="sm" />
      </button>
    </div>
  `,
})
export class ButtonRoundedComponent {
  protected readonly arrowUpIcon = LucideArrowUp;
}
