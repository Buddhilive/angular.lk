import { Component, signal } from '@angular/core';
import { LkField, LkFieldContent, LkFieldDescription, LkFieldLabel, LkSwitch } from 'lk';

@Component({
  selector: 'app-field-switch',
  imports: [LkField, LkFieldContent, LkFieldDescription, LkFieldLabel, LkSwitch],
  template: `
    <div class="w-full max-w-md">
      <lk-field orientation="horizontal">
        <lk-field-content>
          <label lkFieldLabel for="field-switch-2fa">Multi-factor authentication</label>
          <p lkFieldDescription>
            Enable multi-factor authentication. If you do not have a two-factor device, you can use
            a one-time code sent to your email.
          </p>
        </lk-field-content>
        <lk-switch id="field-switch-2fa" [(checked)]="enabled" />
      </lk-field>
    </div>
  `,
})
export class FieldSwitchComponent {
  readonly enabled = signal(false);
}
