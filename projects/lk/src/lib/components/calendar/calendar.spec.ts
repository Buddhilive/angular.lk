import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkCalendar } from './calendar';
import { type DateRange } from './calendar-math';

describe('LkCalendar', () => {
  it('supports single, multiple, and range selection modes plus boundary dates', async () => {
    @Component({
      imports: [LkCalendar],
      template: `
        <lk-calendar
          [mode]="mode()"
          [(value)]="value"
          [(month)]="month"
          [minDate]="minDate()"
          [maxDate]="maxDate()"
          [disabledDates]="disabledDates()"
        />
      `,
    })
    class Host {
      readonly mode = signal<'single' | 'multiple' | 'range'>('single');
      readonly value = signal<Date | Date[] | DateRange | null>(null);
      readonly month = signal(new Date(2024, 1, 1)); // Feb 2024 (leap year)
      readonly minDate = signal<Date | null>(new Date(2024, 1, 5));
      readonly maxDate = signal<Date | null>(new Date(2024, 1, 29));
      readonly disabledDates = signal<Date[]>([new Date(2024, 1, 14)]);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const leapDay = root.querySelector('button[data-date="2024-02-29"]') as HTMLButtonElement;
    const blockedMin = root.querySelector('button[data-date="2024-02-04"]') as HTMLButtonElement;
    const blockedSpecific = root.querySelector(
      'button[data-date="2024-02-14"]',
    ) as HTMLButtonElement;

    expect(leapDay).toBeTruthy();
    expect(blockedMin.getAttribute('aria-disabled')).toBe('true');
    expect(blockedSpecific.getAttribute('aria-disabled')).toBe('true');

    // Clicking disabled date does not select
    blockedSpecific.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBeNull();

    // Single selection on leap day
    leapDay.click();
    await fixture.whenStable();
    expect((fixture.componentInstance.value() as Date).getDate()).toBe(29);
    expect(leapDay.getAttribute('aria-selected')).toBe('true');

    // Range selection (reverse click normalizes from <= to)
    fixture.componentInstance.mode.set('range');
    fixture.componentInstance.value.set(null);
    await fixture.whenStable();

    const day20 = root.querySelector('button[data-date="2024-02-20"]') as HTMLButtonElement;
    const day10 = root.querySelector('button[data-date="2024-02-10"]') as HTMLButtonElement;
    day20.click();
    await fixture.whenStable();
    day10.click();
    await fixture.whenStable();

    const range = fixture.componentInstance.value() as DateRange;
    expect(range.from?.getDate()).toBe(10);
    expect(range.to?.getDate()).toBe(20);
  });

  it('supports keyboard grid navigation and Reactive/Signal Forms', async () => {
    @Component({
      imports: [LkCalendar, ReactiveFormsModule, FormField],
      template: `
        <lk-calendar [formControl]="ctrl" [(month)]="month" />
        <lk-calendar [formField]="sf.date" [(month)]="month" />
      `,
    })
    class Host {
      readonly month = signal(new Date(2025, 0, 1));
      readonly ctrl = new FormControl<Date | null>(new Date(2025, 0, 15));
      readonly model = signal({ date: new Date(2025, 0, 10) });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const cals = Array.from(fixture.nativeElement.querySelectorAll('lk-calendar')) as HTMLElement[];
    const day15 = cals[0].querySelector('button[data-date="2025-01-15"]') as HTMLButtonElement;
    expect(day15.getAttribute('aria-selected')).toBe('true');

    // ArrowRight moves focus to Jan 16, Enter selects it
    day15.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    const day16 = cals[0].querySelector('button[data-date="2025-01-16"]') as HTMLButtonElement;
    expect(day16.getAttribute('tabindex')).toBe('0');

    day16.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value?.getDate()).toBe(16);

    // Signal form sync
    const sfDay20 = cals[1].querySelector('button[data-date="2025-01-20"]') as HTMLButtonElement;
    sfDay20.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().date.getDate()).toBe(20);
  });
});
