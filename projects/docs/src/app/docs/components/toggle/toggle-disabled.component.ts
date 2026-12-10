import { Component } from '@angular/core';
import { LucideUnderline } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-disabled',
  imports: [LkToggle, LkIcon],
  template: `
    <button lkToggle disabled aria-label="Toggle underline">
      <lk-icon [icon]="underlineIcon" size="sm" />
    </button>
  `,
})
export class ToggleDisabledComponent {
  protected readonly underlineIcon = LucideUnderline;
}
