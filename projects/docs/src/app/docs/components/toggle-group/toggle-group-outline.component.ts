import { Component } from '@angular/core';
import { LucideItalic, LucideLetterB, LucideUnderline } from '@lucide/angular';
import { LkIcon, LkToggleGroup, LkToggleGroupItem } from 'lk';

@Component({
  selector: 'app-toggle-group-outline',
  imports: [LkToggleGroup, LkToggleGroupItem, LkIcon],
  template: `
    <lk-toggle-group type="multiple" variant="outline">
      <button lkToggleGroupItem value="bold" aria-label="Toggle bold">
        <lk-icon [icon]="boldIcon" size="sm" />
      </button>
      <button lkToggleGroupItem value="italic" aria-label="Toggle italic">
        <lk-icon [icon]="italicIcon" size="sm" />
      </button>
      <button lkToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
        <lk-icon [icon]="underlineIcon" size="sm" />
      </button>
    </lk-toggle-group>
  `,
})
export class ToggleGroupOutlineComponent {
  protected readonly boldIcon = LucideLetterB;
  protected readonly italicIcon = LucideItalic;
  protected readonly underlineIcon = LucideUnderline;
}
