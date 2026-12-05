import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import {
  LkInputOtp,
  LkInputOtpGroup,
  LkInputOtpSeparator,
  LkInputOtpSlot,
} from './input-otp';

describe('LkInputOtp', () => {
  it('renders slots, filters input by pattern, and updates value', async () => {
    @Component({
      imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSlot, LkInputOtpSeparator],
      template: `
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
      `,
    })
    class Host {
      readonly code = signal('');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = '12a34567';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.code()).toBe('123456');
    const slots = fixture.nativeElement.querySelectorAll('[data-slot="input-otp-slot"]');
    expect(slots[0].textContent?.trim()).toBe('1');
    expect(slots[5].textContent?.trim()).toBe('6');
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkInputOtp, LkInputOtpGroup, LkInputOtpSlot, ReactiveFormsModule, FormField],
      template: `
        <lk-input-otp [formControl]="ctrl" [length]="4" class="rc">
          <lk-input-otp-group>
            <lk-input-otp-slot [index]="0" />
            <lk-input-otp-slot [index]="1" />
          </lk-input-otp-group>
        </lk-input-otp>
        <lk-input-otp [formField]="sf.otp" [length]="4" class="sf">
          <lk-input-otp-group>
            <lk-input-otp-slot [index]="0" />
            <lk-input-otp-slot [index]="1" />
          </lk-input-otp-group>
        </lk-input-otp>
      `,
    })
    class Host {
      readonly ctrl = new FormControl('12');
      readonly model = signal({ otp: '34' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcInput = fixture.nativeElement.querySelector('.rc input') as HTMLInputElement;
    rcInput.value = '98';
    rcInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe('98');

    const sfInput = fixture.nativeElement.querySelector('.sf input') as HTMLInputElement;
    sfInput.value = '76';
    sfInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.model().otp).toBe('76');
  });
});
