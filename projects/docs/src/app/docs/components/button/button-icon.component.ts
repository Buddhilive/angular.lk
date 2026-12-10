import { Component } from '@angular/core';
import { LucideCircleFadingArrowUp } from '@lucide/angular';
import { LkButton, LkIcon } from 'lk';

@Component({
  selector: 'app-button-icon',
  imports: [LkButton, LkIcon],
  template: `
    <button lkButton type="button" variant="outline" size="icon" aria-label="Upgrade">
      <lk-icon [icon]="arrowUpIcon" size="sm" />
    </button>
  `,
})
export class ButtonIconComponent {
  protected readonly arrowUpIcon = LucideCircleFadingArrowUp;
}
