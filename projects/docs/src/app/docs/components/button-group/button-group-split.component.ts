import { Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
import { LkButton, LkButtonGroup, LkButtonGroupSeparator, LkIcon } from 'lk';

@Component({
  selector: 'app-button-group-split',
  imports: [LkButton, LkButtonGroup, LkButtonGroupSeparator, LkIcon],
  template: `
    <lk-button-group>
      <button lkButton type="button" variant="secondary">Button</button>
      <lk-button-group-separator />
      <button lkButton type="button" size="icon" variant="secondary" aria-label="Add">
        <lk-icon [icon]="plusIcon" size="sm" />
      </button>
    </lk-button-group>
  `,
})
export class ButtonGroupSplitComponent {
  protected readonly plusIcon = LucidePlus;
}
