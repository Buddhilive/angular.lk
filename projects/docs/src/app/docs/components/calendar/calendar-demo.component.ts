import { Component, signal } from '@angular/core';
import { LkCalendar, type DateRange } from 'lk';

@Component({
  selector: 'app-calendar-demo',
  imports: [LkCalendar],
  template: `
    <div class="flex flex-wrap items-start gap-6 rounded-lg border border-border bg-card p-6">
      <div class="space-y-2">
        <p class="text-sm font-medium">Single Date</p>
        <lk-calendar [(value)]="singleDate" class="rounded-md border border-border" />
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Date Range</p>
        <lk-calendar mode="range" [(value)]="range" class="rounded-md border border-border" />
      </div>
    </div>
  `,
})
export class CalendarDemoComponent {
  protected readonly singleDate = signal<Date | null>(new Date());
  protected readonly range = signal<DateRange>({ from: null, to: null });
}
