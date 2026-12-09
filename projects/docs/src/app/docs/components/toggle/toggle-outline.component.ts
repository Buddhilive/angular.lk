import { Component } from '@angular/core';
import { LucideItalic } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-outline',
  imports: [LkToggle, LkIcon],
  template: `
    <button lkToggle variant="outline" aria-label="Toggle italic">
      <lk-icon [icon]="italicIcon" size="sm" />
    </button>
  `,
})
export class ToggleOutlineComponent {
  protected readonly italicIcon = LucideItalic;
}
