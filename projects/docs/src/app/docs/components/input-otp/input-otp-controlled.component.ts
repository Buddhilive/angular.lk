import { Component, signal } from '@angular/core';
import { LkInputOtp, LkInputOtpGroup, LkInputOtpSlot } from 'lk';

@Component({
  selector: 'app-input-otp-controlled',
  imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSlot],
  template: `
    <div class="space-y-2">
      <lk-input-otp [length]="6" [(value)]="value">
        <lk-input-otp-group>
          <lk-input-otp-slot [index]="0" />
          <lk-input-otp-slot [index]="1" />
          <lk-input-otp-slot [index]="2" />
          <lk-input-otp-slot [index]="3" />
          <lk-input-otp-slot [index]="4" />
          <lk-input-otp-slot [index]="5" />
        </lk-input-otp-group>
      </lk-input-otp>
      <div class="text-center text-sm" role="status">
        @if (value() === '') {
          Enter your one-time password.
        } @else {
          You entered: {{ value() }}
        }
      </div>
    </div>
  `,
})
export class InputOtpControlledComponent {
  readonly value = signal('');
}
