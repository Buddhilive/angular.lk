import { Component } from '@angular/core';
import { LkButton, LkButtonGroup, LkButtonGroupSeparator } from 'lk';

@Component({
  selector: 'app-button-group-separator',
  imports: [LkButton, LkButtonGroup, LkButtonGroupSeparator],
  template: `
    <lk-button-group>
      <button lkButton type="button" variant="secondary" size="sm">Copy</button>
      <lk-button-group-separator />
      <button lkButton type="button" variant="secondary" size="sm">Paste</button>
    </lk-button-group>
  `,
})
export class ButtonGroupSeparatorComponent {}
