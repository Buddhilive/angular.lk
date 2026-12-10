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
} from 'lk';

@Component({
  selector: 'app-date-picker-demo',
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
    <lk-popover [(open)]="open">
      <button
        lkButton
        variant="outline"
        type="button"
        lkPopoverTrigger
        class="w-[240px] justify-start text-left font-normal"
        [class.text-muted-foreground]="!selectedDate()"
      >
        <lk-icon [icon]="calendarIcon" size="sm" />
        @if (selectedDate(); as date) {
          <span>{{ date | date: 'longDate' }}</span>
        } @else {
          <span>Pick a date</span>
        }
      </button>
      <lk-popover-content class="w-auto p-0" align="start">
        <lk-calendar [value]="selectedDate()" (valueChange)="onSelect($event)" />
      </lk-popover-content>
    </lk-popover>
  `,
})
export class DatePickerDemoComponent {
  protected readonly open = signal(false);
  protected readonly selectedDate = signal<Date | null>(null);
  protected readonly calendarIcon = LucideCalendar;

  protected onSelect(value: CalendarValue): void {
    if (value instanceof Date) {
      this.selectedDate.set(value);
      this.open.set(false);
    }
  }
}
