import { Component } from '@angular/core';
import { LucideItalic } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-lg',
  imports: [LkToggle, LkIcon],
  template: `
    <button lkToggle size="lg" aria-label="Toggle italic">
      <lk-icon [icon]="italicIcon" size="sm" />
    </button>
  `,
})
export class ToggleLgComponent {
  protected readonly italicIcon = LucideItalic;
}
