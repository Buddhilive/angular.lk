import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkProgress } from './progress';

describe('LkProgress', () => {
  it('renders native progress, clamps values, and supports indeterminate state', async () => {
    @Component({
      imports: [LkProgress],
      template: `<lk-progress [value]="val()" [max]="max()" />`,
    })
    class Host {
      readonly val = signal<number | null | undefined>(33);
      readonly max = signal<number>(100);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const hostEl = fixture.nativeElement.querySelector('[data-slot="progress"]') as HTMLElement;
    const indicator = fixture.nativeElement.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement;
    const nativeProgress = fixture.nativeElement.querySelector('progress') as HTMLProgressElement;

    expect(hostEl.getAttribute('role')).toBe('progressbar');
    expect(hostEl.getAttribute('aria-valuenow')).toBe('33');
    expect(indicator.style.transform).toBe('translateX(-67%)');
    expect(nativeProgress.getAttribute('value')).toBe('33');

    fixture.componentInstance.val.set(150);
    await fixture.whenStable();
    expect(hostEl.getAttribute('aria-valuenow')).toBe('100');
    expect(indicator.style.transform).toBe('translateX(0%)');

    fixture.componentInstance.val.set(-10);
    await fixture.whenStable();
    expect(hostEl.getAttribute('aria-valuenow')).toBe('0');
    expect(indicator.style.transform).toBe('translateX(-100%)');

    fixture.componentInstance.val.set(null);
    await fixture.whenStable();
    expect(hostEl.getAttribute('aria-valuenow')).toBeNull();
    expect(hostEl.getAttribute('data-state')).toBe('indeterminate');
  });
});
