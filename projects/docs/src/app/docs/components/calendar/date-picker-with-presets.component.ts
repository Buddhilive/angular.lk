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
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectTrigger,
  LkSelectValue,
  type CalendarValue,
} from 'lk';

@Component({
  selector: 'app-date-picker-with-presets',
  imports: [
    DatePipe,
    LkButton,
    LkCalendar,
    LkIcon,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectTrigger,
    LkSelectValue,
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
      <lk-popover-content align="start" class="flex w-auto flex-col space-y-2 p-2">
        <lk-select [value]="preset()" (valueChange)="onPresetChange($event)">
          <button lkSelectTrigger class="w-full" aria-label="Date preset">
            <lk-select-value placeholder="Select" />
          </button>
          <lk-select-content>
            <lk-select-item value="0">Today</lk-select-item>
            <lk-select-item value="1">Tomorrow</lk-select-item>
            <lk-select-item value="3">In 3 days</lk-select-item>
            <lk-select-item value="7">In a week</lk-select-item>
          </lk-select-content>
        </lk-select>
        <div class="rounded-md border border-border">
          <lk-calendar [value]="selectedDate()" (valueChange)="onSelect($event)" />
        </div>
      </lk-popover-content>
    </lk-popover>
  `,
})
export class DatePickerWithPresetsComponent {
  protected readonly open = signal(false);
  protected readonly selectedDate = signal<Date | null>(null);
  protected readonly preset = signal<string | null>(null);
  protected readonly calendarIcon = LucideCalendar;

  protected onPresetChange(value: string | null): void {
    this.preset.set(value);
    if (!value) {
      return;
    }
    const days = Number.parseInt(value, 10);
    const next = new Date();
    next.setDate(next.getDate() + days);
    this.selectedDate.set(next);
  }

  protected onSelect(value: CalendarValue): void {
    if (value instanceof Date) {
      this.selectedDate.set(value);
    }
  }
}
