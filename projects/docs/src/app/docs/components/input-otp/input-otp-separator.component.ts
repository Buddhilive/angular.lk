import { Component, signal } from '@angular/core';
import { LkInputOtp, LkInputOtpGroup, LkInputOtpSeparator, LkInputOtpSlot } from 'lk';

@Component({
  selector: 'app-input-otp-separator',
  imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSeparator, LkInputOtpSlot],
  template: `
    <lk-input-otp [length]="6" [(value)]="value">
      <lk-input-otp-group>
        <lk-input-otp-slot [index]="0" />
        <lk-input-otp-slot [index]="1" />
      </lk-input-otp-group>
      <lk-input-otp-separator />
      <lk-input-otp-group>
        <lk-input-otp-slot [index]="2" />
        <lk-input-otp-slot [index]="3" />
      </lk-input-otp-group>
      <lk-input-otp-separator />
      <lk-input-otp-group>
        <lk-input-otp-slot [index]="4" />
        <lk-input-otp-slot [index]="5" />
      </lk-input-otp-group>
    </lk-input-otp>
  `,
})
export class InputOtpSeparatorComponent {
  readonly value = signal('');
}
