import { Component } from '@angular/core';
import { LucideLinkHorizontal } from '@lucide/angular';
import {
  LkButtonGroup,
  LkButtonGroupText,
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkLabel,
} from 'lk';

@Component({
  selector: 'app-input-group-button-group',
  imports: [
    LkButtonGroup,
    LkButtonGroupText,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupInput,
    LkLabel,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <lk-button-group>
        <span lkButtonGroupText>
          <label lkLabel for="input-group-url">https://</label>
        </span>
        <lk-input-group>
          <input lkInputGroupInput id="input-group-url" type="text" />
          <lk-input-group-addon align="inline-end">
            <lk-icon [icon]="linkIcon" size="sm" />
          </lk-input-group-addon>
        </lk-input-group>
        <span lkButtonGroupText>.com</span>
      </lk-button-group>
    </div>
  `,
})
export class InputGroupButtonGroupComponent {
  protected readonly linkIcon = LucideLinkHorizontal;
}
