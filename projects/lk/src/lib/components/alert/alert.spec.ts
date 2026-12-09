import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAlert, LkAlertDescription, LkAlertTitle, type AlertVariant } from './alert';

describe('LkAlert', () => {
  it('renders with role="alert" and default/destructive variants', async () => {
    @Component({
      imports: [LkAlert, LkAlertTitle, LkAlertDescription],
      template: `
        <lk-alert [variant]="variant()">
          <lk-alert-title>Heads up!</lk-alert-title>
          <lk-alert-description>Something happened.</lk-alert-description>
        </lk-alert>
      `,
    })
    class Host {
      readonly variant = signal<AlertVariant>('default');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const alertEl = fixture.nativeElement.querySelector('[data-slot="alert"]') as HTMLElement;
    expect(alertEl.getAttribute('role')).toBe('status');
    expect(alertEl.getAttribute('data-variant')).toBe('default');
    expect(alertEl.className).toContain('bg-card');

    fixture.componentInstance.variant.set('destructive');
    await fixture.whenStable();

    expect(alertEl.getAttribute('role')).toBe('alert');
    expect(alertEl.getAttribute('data-variant')).toBe('destructive');
    expect(alertEl.className).toContain('text-destructive');
    expect(alertEl.className).toContain('has-[>svg,>lk-icon,>lucide-icon]:grid-cols-[calc(var(--spacing)*4)_1fr]');
  });
});
