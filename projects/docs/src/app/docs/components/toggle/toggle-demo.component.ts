import { Component, signal } from '@angular/core';
import { LucideItalic, LucideLetterB } from '@lucide/angular';
import { LkIcon, LkToggle } from 'lk';

@Component({
  selector: 'app-toggle-demo',
  imports: [LkToggle, LkIcon],
  template: `
    <div class="flex items-center gap-3 rounded-lg border border-border bg-card p-6">
      <button lkToggle [(checked)]="bold" aria-label="Toggle bold">
        <lk-icon [icon]="boldIcon" size="sm" />
      </button>
      <button lkToggle variant="outline" [(checked)]="italic" aria-label="Toggle italic">
        <lk-icon [icon]="italicIcon" size="sm" />
        Italic
      </button>
    </div>
  `,
})
export class ToggleDemoComponent {
  protected readonly boldIcon = LucideLetterB;
  protected readonly italicIcon = LucideItalic;
  readonly bold = signal(false);
  readonly italic = signal(true);
}
