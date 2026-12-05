import { Component, signal } from '@angular/core';
import { LkInputOtp, LkInputOtpGroup, LkInputOtpSlot } from 'lk';

@Component({
  selector: 'app-input-otp-pattern',
  imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSlot],
  template: `
    <lk-input-otp [length]="6" [allowedPattern]="alphanumericPattern" [(value)]="value">
      <lk-input-otp-group>
        <lk-input-otp-slot [index]="0" />
        <lk-input-otp-slot [index]="1" />
        <lk-input-otp-slot [index]="2" />
        <lk-input-otp-slot [index]="3" />
        <lk-input-otp-slot [index]="4" />
        <lk-input-otp-slot [index]="5" />
      </lk-input-otp-group>
    </lk-input-otp>
  `,
})
export class InputOtpPatternComponent {
  protected readonly alphanumericPattern = /^[a-zA-Z0-9]*$/;
  readonly value = signal('');
}
