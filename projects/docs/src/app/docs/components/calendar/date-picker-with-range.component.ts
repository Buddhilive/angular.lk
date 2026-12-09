import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { LucideCalendar } from '@lucide/angular';
import {
  LkButton,
  LkCalendar,
  LkIcon,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
  type CalendarValue,
  type DateRange,
} from 'lk';

@Component({
  selector: 'app-date-picker-with-range',
  imports: [
    DatePipe,
    LkButton,
    LkCalendar,
    LkIcon,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
  ],
  template: `
    <div class="grid gap-2">
      <lk-popover [(open)]="open">
        <button
          id="date"
          lkButton
          variant="outline"
          type="button"
          lkPopoverTrigger
          class="w-[300px] justify-start text-left font-normal"
          [class.text-muted-foreground]="!range().from"
        >
          <lk-icon [icon]="calendarIcon" size="sm" />
          @if (range().from; as from) {
            @if (range().to; as to) {
              <span>{{ from | date: 'mediumDate' }} - {{ to | date: 'mediumDate' }}</span>
            } @else {
              <span>{{ from | date: 'mediumDate' }}</span>
            }
          } @else {
            <span>Pick a date</span>
          }
        </button>
        <lk-popover-content class="w-auto p-0" align="start">
          <lk-calendar
            mode="range"
            [numberOfMonths]="2"
            [value]="range()"
            [(month)]="defaultMonth"
            (valueChange)="onRangeChange($event)"
          />
        </lk-popover-content>
      </lk-popover>
    </div>
  `,
})
export class DatePickerWithRangeComponent {
  protected readonly open = signal(false);
  protected readonly calendarIcon = LucideCalendar;
  protected readonly defaultMonth = signal<Date>(new Date(2022, 0, 1));
  protected readonly range = signal<DateRange>({
    from: new Date(2022, 0, 20),
    to: new Date(2022, 1, 9),
  });

  protected onRangeChange(value: CalendarValue): void {
    if (value && typeof value === 'object' && 'from' in value) {
      this.range.set(value);
    }
  }
}
