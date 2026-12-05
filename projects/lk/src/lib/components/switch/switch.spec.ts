import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkSwitch } from './switch';

describe('LkSwitch', () => {
  it('renders role="switch" with aria-checked and toggles on click', async () => {
    @Component({
      imports: [LkSwitch],
      template: `<lk-switch [(checked)]="enabled" size="sm" />`,
    })
    class Host {
      readonly enabled = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button[role="switch"]') as HTMLButtonElement;
    expect(btn.getAttribute('aria-checked')).toBe('false');
    expect(btn.getAttribute('data-size')).toBe('sm');

    btn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.enabled()).toBe(true);
    expect(btn.getAttribute('aria-checked')).toBe('true');
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkSwitch, ReactiveFormsModule, FormField],
      template: `
        <lk-switch [formControl]="ctrl" class="rc" />
        <lk-switch [formField]="sf.alerts" class="sf" />
      `,
    })
    class Host {
      readonly ctrl = new FormControl(false);
      readonly model = signal({ alerts: true });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcBtn = fixture.nativeElement.querySelector('.rc button[role="switch"]') as HTMLButtonElement;
    rcBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe(true);

    const sfBtn = fixture.nativeElement.querySelector('.sf button[role="switch"]') as HTMLButtonElement;
    expect(sfBtn.getAttribute('aria-checked')).toBe('true');
    sfBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().alerts).toBe(false);
  });
});
