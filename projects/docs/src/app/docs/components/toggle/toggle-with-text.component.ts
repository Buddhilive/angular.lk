import { Component } from '@angular/core';
import { LucideItalic } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-with-text',
  imports: [LkToggle, LkIcon],
  template: `
    <button lkToggle aria-label="Toggle italic">
      <lk-icon [icon]="italicIcon" size="sm" />
      Italic
    </button>
  `,
})
export class ToggleWithTextComponent {
  protected readonly italicIcon = LucideItalic;
}
