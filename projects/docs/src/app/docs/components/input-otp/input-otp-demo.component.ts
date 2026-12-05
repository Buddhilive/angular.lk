import { Component, signal } from '@angular/core';
import { LkInputOtp, LkInputOtpGroup, LkInputOtpSeparator, LkInputOtpSlot } from 'lk';

@Component({
  selector: 'app-input-otp-demo',
  imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSeparator, LkInputOtpSlot],
  template: `
    <div class="space-y-3 rounded-lg border border-border bg-card p-6">
      <lk-input-otp [(value)]="code" [length]="6">
        <lk-input-otp-group>
          <lk-input-otp-slot [index]="0" />
          <lk-input-otp-slot [index]="1" />
          <lk-input-otp-slot [index]="2" />
        </lk-input-otp-group>
        <lk-input-otp-separator />
        <lk-input-otp-group>
          <lk-input-otp-slot [index]="3" />
          <lk-input-otp-slot [index]="4" />
          <lk-input-otp-slot [index]="5" />
        </lk-input-otp-group>
      </lk-input-otp>
      <p class="text-xs text-muted-foreground">Entered code: {{ code() || '(empty)' }}</p>
    </div>
  `,
})
export class InputOtpDemoComponent {
  readonly code = signal('');
}
