import { Component } from '@angular/core';
import { LucideItalic } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-sm',
  imports: [LkToggle, LkIcon],
  template: `
    <button lkToggle size="sm" aria-label="Toggle italic">
      <lk-icon [icon]="italicIcon" size="sm" />
    </button>
  `,
})
export class ToggleSmComponent {
  protected readonly italicIcon = LucideItalic;
}
