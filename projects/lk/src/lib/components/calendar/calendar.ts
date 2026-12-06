import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { createCvaAdapter, nextLkId, provideValueAccessor } from '../../utils/form-control';
import {
  addDays,
  addMonths,
  addYears,
  type CalendarDayCell,
  type CalendarMode,
  type DateRange,
  formatDayAriaLabel,
  formatMonthYear,
  getMonthGrid,
  getMonthOptions,
  getWeekdayNames,
  isAfterDay,
  isBeforeDay,
  isBetweenDays,
  isSameDay,
  startOfDay,
  startOfMonth,
  toIsoDate,
} from './calendar-math';

export type CalendarValue = Date | Date[] | DateRange | null;

@Component({
  selector: 'lk-calendar',
  imports: [LucideAngularModule],
  providers: [provideValueAccessor(LkCalendar)],
  host: {
    'data-slot': 'calendar',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {{ liveAnnouncement() }}
    </div>

    <div class="relative flex flex-col gap-4 md:flex-row">
      @for (monthDate of visibleMonths(); track monthDate.getTime(); let mIdx = $index) {
        <div class="flex w-full flex-col gap-4">
          <div class="relative flex h-(--cell-size) w-full items-center justify-between gap-1">
            @if (mIdx === 0) {
              <button
                type="button"
                data-slot="calendar-prev"
                class="inline-flex size-(--cell-size) items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"
                [disabled]="isDisabled()"
                aria-label="Previous month"
                (click)="prevMonth()"
              >
                <lucide-icon [img]="chevronLeftIcon" class="size-4" aria-hidden="true" />
              </button>
            } @else {
              <span class="size-(--cell-size)" aria-hidden="true"></span>
            }

            @if (captionLayout() === 'dropdown') {
              <div class="flex items-center gap-1.5 text-sm font-medium">
                <select
                  aria-label="Select month"
                  class="h-8 rounded-md border border-input bg-background px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  [value]="monthDate.getMonth()"
                  [disabled]="isDisabled()"
                  (change)="onSelectMonth($event, mIdx)"
                >
                  @for (opt of monthOptions(); track opt.value) {
                    <option [value]="opt.value">{{ opt.label }}</option>
                  }
                </select>
                <select
                  aria-label="Select year"
                  class="h-8 rounded-md border border-input bg-background px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  [value]="monthDate.getFullYear()"
                  [disabled]="isDisabled()"
                  (change)="onSelectYear($event, mIdx)"
                >
                  @for (yr of yearOptions(monthDate); track yr) {
                    <option [value]="yr">{{ yr }}</option>
                  }
                </select>
              </div>
              <span [id]="headingId(mIdx)" class="sr-only">
                {{ formatHeading(monthDate) }}
              </span>
            } @else {
              <div
                [id]="headingId(mIdx)"
                class="flex-1 text-center text-sm font-medium select-none"
              >
                {{ formatHeading(monthDate) }}
              </div>
            }

            @if (mIdx === visibleMonths().length - 1) {
              <button
                type="button"
                data-slot="calendar-next"
                class="inline-flex size-(--cell-size) items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"
                [disabled]="isDisabled()"
                aria-label="Next month"
                (click)="nextMonth()"
              >
                <lucide-icon [img]="chevronRightIcon" class="size-4" aria-hidden="true" />
              </button>
            } @else {
              <span class="size-(--cell-size)" aria-hidden="true"></span>
            }
          </div>

          <table
            role="grid"
            [attr.aria-labelledby]="headingId(mIdx)"
            class="w-full border-collapse"
          >
            <thead>
              <tr class="flex">
                @for (wd of weekdays(); track wd.long) {
                  <th
                    scope="col"
                    [attr.aria-label]="wd.long"
                    class="w-(--cell-size) flex-1 rounded-md text-center text-[0.8rem] font-normal text-muted-foreground select-none"
                  >
                    {{ wd.short }}
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              @for (week of monthGrid(monthDate); track $index) {
                <tr class="mt-2 flex w-full">
                  @for (cell of week; track cell.iso) {
                    <td
                      role="gridcell"
                      class="relative flex-1 p-0 text-center text-sm select-none"
                      [attr.aria-selected]="isSelected(cell.date) ? 'true' : null"
                    >
                      @if (showOutsideDays() || cell.inMonth) {
                        <button
                          type="button"
                          [attr.data-slot]="'calendar-day'"
                          [attr.data-date]="cell.iso"
                          [attr.data-selected-single]="isSelectedSingle(cell.date) || null"
                          [attr.data-range-start]="isRangeStart(cell.date) || null"
                          [attr.data-range-end]="isRangeEnd(cell.date) || null"
                          [attr.data-range-middle]="isRangeMiddle(cell.date) || null"
                          [attr.data-outside]="!cell.inMonth || null"
                          [attr.data-today]="isToday(cell.date) || null"
                          [attr.aria-label]="dayAriaLabel(cell.date)"
                          [attr.aria-current]="isToday(cell.date) ? 'date' : null"
                          [attr.aria-selected]="isSelected(cell.date)"
                          [attr.aria-disabled]="isDateDisabled(cell.date) ? 'true' : null"
                          [attr.tabindex]="isFocusedDay(cell.date) ? 0 : -1"
                          [class]="dayButtonClass(cell)"
                          (click)="onDayClick(cell.date)"
                          (keydown)="onDayKeydown($event, cell.date)"
                        >
                          {{ cell.date.getDate() }}
                        </button>
                      } @else {
                        <span class="inline-block size-(--cell-size)" aria-hidden="true"></span>
                      }
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class LkCalendar implements ControlValueAccessor, FormValueControl<CalendarValue> {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cva = createCvaAdapter<CalendarValue>();
  private readonly baseId = nextLkId('lk-cal');

  readonly mode = input<CalendarMode>('single');
  readonly value = model<CalendarValue>(null);
  readonly month = model<Date>(startOfMonth(new Date()));
  readonly numberOfMonths = input<number>(1);
  readonly weekStartsOn = input<0 | 1>(0);
  readonly showOutsideDays = input<boolean>(true);
  readonly captionLayout = input<'label' | 'dropdown'>('label');
  readonly minDate = input<Date | null>(null);
  readonly maxDate = input<Date | null>(null);
  readonly disabledDates = input<((date: Date) => boolean) | Date[] | null>(null);
  readonly disabled = input<boolean>(false);
  readonly locale = input<string>('en-US');
  readonly class = input<string>('');

  protected readonly chevronLeftIcon = ChevronLeft;
  protected readonly chevronRightIcon = ChevronRight;
  protected readonly liveAnnouncement = signal<string>('');
  protected readonly focusedDate = signal<Date>(startOfDay(new Date()));

  protected readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  protected readonly hostClass = computed(() =>
    cn('group/calendar inline-block w-fit bg-background p-3 [--cell-size:2rem]', this.class()),
  );

  protected readonly visibleMonths = computed(() => {
    const count = Math.max(1, this.numberOfMonths());
    const base = startOfMonth(this.month());
    return Array.from({ length: count }, (_, i) => startOfMonth(addMonths(base, i)));
  });

  protected readonly weekdays = computed(() =>
    getWeekdayNames(this.locale(), this.weekStartsOn()),
  );

  protected readonly monthOptions = computed(() => getMonthOptions(this.locale()));

  constructor() {
    effect(() => {
      const val = this.value();
      const firstSelected =
        val instanceof Date
          ? val
          : Array.isArray(val)
            ? val[0]
            : val && typeof val === 'object' && 'from' in val
              ? val.from
              : null;
      if (firstSelected) {
        this.focusedDate.set(startOfDay(firstSelected));
      }
    });

    effect(() => {
      const visible = this.visibleMonths();
      const focused = this.focusedDate();
      const inVisible = visible.some(
        (m) => m.getMonth() === focused.getMonth() && m.getFullYear() === focused.getFullYear(),
      );
      if (!inVisible && visible.length > 0) {
        this.focusedDate.set(startOfMonth(visible[0]));
      }
    });
  }

  writeValue(val: CalendarValue): void {
    this.value.set(val ?? null);
  }

  registerOnChange(fn: (value: CalendarValue) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }

  protected headingId(monthIndex: number): string {
    return `${this.baseId}-heading-${monthIndex}`;
  }

  protected formatHeading(date: Date): string {
    return formatMonthYear(date, this.locale());
  }

  protected yearOptions(monthDate: Date): number[] {
    const center = monthDate.getFullYear();
    const minY = this.minDate()?.getFullYear() ?? center - 10;
    const maxY = this.maxDate()?.getFullYear() ?? center + 10;
    const start = Math.min(minY, center - 10);
    const end = Math.max(maxY, center + 10);
    const years: number[] = [];
    for (let y = start; y <= end; y++) {
      years.push(y);
    }
    return years;
  }

  protected monthGrid(monthDate: Date): CalendarDayCell[][] {
    return getMonthGrid(monthDate, this.weekStartsOn());
  }

  protected dayAriaLabel(date: Date): string {
    const base = formatDayAriaLabel(date, this.locale());
    if (this.isRangeStart(date)) return `${base}, range start`;
    if (this.isRangeEnd(date)) return `${base}, range end`;
    return base;
  }

  protected isToday(date: Date): boolean {
    return isSameDay(date, new Date());
  }

  protected isDateDisabled(date: Date): boolean {
    if (this.isDisabled()) return true;
    const min = this.minDate();
    if (min && isBeforeDay(date, min)) return true;
    const max = this.maxDate();
    if (max && isAfterDay(date, max)) return true;
    const rule = this.disabledDates();
    if (typeof rule === 'function') return rule(date);
    if (Array.isArray(rule)) return rule.some((d) => isSameDay(d, date));
    return false;
  }

  protected isSelected(date: Date): boolean {
    const val = this.value();
    const m = this.mode();
    if (!val) return false;
    if (m === 'single' && val instanceof Date) return isSameDay(date, val);
    if (m === 'multiple' && Array.isArray(val)) return val.some((d) => isSameDay(date, d));
    if (m === 'range' && !(val instanceof Date) && !Array.isArray(val)) {
      return isSameDay(date, val.from) || isSameDay(date, val.to);
    }
    return false;
  }

  protected isSelectedSingle(date: Date): boolean {
    if (this.mode() === 'range') return false;
    return this.isSelected(date);
  }

  protected isRangeStart(date: Date): boolean {
    if (this.mode() !== 'range') return false;
    const val = this.value();
    if (!val || val instanceof Date || Array.isArray(val)) return false;
    return Boolean(val.from && isSameDay(date, val.from));
  }

  protected isRangeEnd(date: Date): boolean {
    if (this.mode() !== 'range') return false;
    const val = this.value();
    if (!val || val instanceof Date || Array.isArray(val)) return false;
    return Boolean(val.to && isSameDay(date, val.to));
  }

  protected isRangeMiddle(date: Date): boolean {
    if (this.mode() !== 'range') return false;
    const val = this.value();
    if (!val || val instanceof Date || Array.isArray(val) || !val.from || !val.to) return false;
    return isBetweenDays(date, val.from, val.to);
  }

  protected isFocusedDay(date: Date): boolean {
    return isSameDay(date, this.focusedDate());
  }

  protected dayButtonClass(cell: CalendarDayCell): string {
    return cn(
      'inline-flex size-(--cell-size) w-full items-center justify-center rounded-md text-sm font-normal transition-colors',
      'hover:bg-accent hover:text-accent-foreground',
      'focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
      !cell.inMonth && 'text-muted-foreground opacity-50',
      this.isToday(cell.date) &&
        !this.isSelected(cell.date) &&
        'bg-accent text-accent-foreground font-medium',
      this.isSelectedSingle(cell.date) &&
        'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
      (this.isRangeStart(cell.date) || this.isRangeEnd(cell.date)) &&
        'bg-primary text-primary-foreground rounded-md hover:bg-primary hover:text-primary-foreground',
      this.isRangeMiddle(cell.date) && 'rounded-none bg-accent text-accent-foreground',
      this.isDateDisabled(cell.date) &&
        'pointer-events-auto cursor-not-allowed opacity-40 hover:bg-transparent hover:text-current',
    );
  }

  protected prevMonth(): void {
    const next = startOfMonth(addMonths(this.month(), -1));
    this.month.set(next);
    this.focusedDate.set(startOfMonth(next));
    this.liveAnnouncement.set(formatMonthYear(next, this.locale()));
  }

  protected nextMonth(): void {
    const next = startOfMonth(addMonths(this.month(), 1));
    this.month.set(next);
    this.focusedDate.set(startOfMonth(next));
    this.liveAnnouncement.set(formatMonthYear(next, this.locale()));
  }

  protected onSelectMonth(event: Event, offsetIndex: number): void {
    const targetMonth = Number((event.target as HTMLSelectElement).value);
    const current = this.visibleMonths()[offsetIndex];
    const updated = new Date(current.getFullYear(), targetMonth, 1);
    const base = startOfMonth(addMonths(updated, -offsetIndex));
    this.month.set(base);
    this.focusedDate.set(updated);
    this.liveAnnouncement.set(formatMonthYear(updated, this.locale()));
  }

  protected onSelectYear(event: Event, offsetIndex: number): void {
    const targetYear = Number((event.target as HTMLSelectElement).value);
    const current = this.visibleMonths()[offsetIndex];
    const updated = new Date(targetYear, current.getMonth(), 1);
    const base = startOfMonth(addMonths(updated, -offsetIndex));
    this.month.set(base);
    this.focusedDate.set(updated);
    this.liveAnnouncement.set(formatMonthYear(updated, this.locale()));
  }

  protected onDayClick(date: Date): void {
    this.focusedDate.set(startOfDay(date));
    this.selectDate(date);
  }

  protected onDayKeydown(event: KeyboardEvent, date: Date): void {
    let target: Date | null = null;

    switch (event.key) {
      case 'ArrowLeft':
        target = addDays(date, -1);
        break;
      case 'ArrowRight':
        target = addDays(date, 1);
        break;
      case 'ArrowUp':
        target = addDays(date, -7);
        break;
      case 'ArrowDown':
        target = addDays(date, 7);
        break;
      case 'Home': {
        const diff = (date.getDay() - this.weekStartsOn() + 7) % 7;
        target = addDays(date, -diff);
        break;
      }
      case 'End': {
        const diff = (date.getDay() - this.weekStartsOn() + 7) % 7;
        target = addDays(date, 6 - diff);
        break;
      }
      case 'PageUp':
        target = event.shiftKey ? addYears(date, -1) : addMonths(date, -1);
        break;
      case 'PageDown':
        target = event.shiftKey ? addYears(date, 1) : addMonths(date, 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.selectDate(date);
        return;
      default:
        return;
    }

    if (!target) return;
    event.preventDefault();
    const normalized = startOfDay(target);
    this.focusedDate.set(normalized);

    const visible = this.visibleMonths();
    const inVisible = visible.some(
      (m) => m.getMonth() === normalized.getMonth() && m.getFullYear() === normalized.getFullYear(),
    );
    if (!inVisible) {
      this.month.set(startOfMonth(normalized));
      this.liveAnnouncement.set(formatMonthYear(normalized, this.locale()));
    }

    queueMicrotask(() => {
      const btn = this.el.nativeElement.querySelector(
        `button[data-date="${toIsoDate(normalized)}"]`,
      ) as HTMLButtonElement | null;
      btn?.focus();
    });
  }

  private selectDate(date: Date): void {
    if (this.isDateDisabled(date)) return;
    const normalized = startOfDay(date);
    const m = this.mode();

    let nextValue: CalendarValue;

    if (m === 'single') {
      nextValue = normalized;
    } else if (m === 'multiple') {
      const current = Array.isArray(this.value()) ? (this.value() as Date[]) : [];
      const exists = current.some((d) => isSameDay(d, normalized));
      nextValue = exists
        ? current.filter((d) => !isSameDay(d, normalized))
        : [...current, normalized];
    } else {
      const current =
        this.value() && !(this.value() instanceof Date) && !Array.isArray(this.value())
          ? (this.value() as DateRange)
          : { from: null, to: null };

      if (!current.from || (current.from && current.to)) {
        nextValue = { from: normalized, to: null };
        this.liveAnnouncement.set(
          `Start ${formatDayAriaLabel(normalized, this.locale())} selected. Choose an end date.`,
        );
      } else if (isBeforeDay(normalized, current.from)) {
        nextValue = { from: normalized, to: current.from };
      } else {
        nextValue = { from: current.from, to: normalized };
      }
    }

    this.value.set(nextValue);
    this.cva.onChange(nextValue);
    this.cva.onTouched();
  }
}
