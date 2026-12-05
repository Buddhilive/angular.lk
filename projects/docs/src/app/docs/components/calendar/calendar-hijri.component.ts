import { Component, signal } from '@angular/core';
import { LkCalendar } from 'lk';

@Component({
  selector: 'app-calendar-hijri',
  imports: [LkCalendar],
  template: `
    <div dir="rtl" class="inline-block rounded-lg border border-border bg-card p-4">
      <lk-calendar
        [(value)]="date"
        [(month)]="month"
        locale="ar-SA-u-ca-islamic"
        class="rounded-md border border-border"
      />
    </div>
  `,
})
export class CalendarHijriComponent {
  protected readonly date = signal<Date | null>(new Date(2025, 5, 12));
  protected readonly month = signal<Date>(new Date(2025, 5, 1));
}
