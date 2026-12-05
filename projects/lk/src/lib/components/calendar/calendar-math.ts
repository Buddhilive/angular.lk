export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export type CalendarMode = 'single' | 'multiple' | 'range';

export interface CalendarDayCell {
  date: Date;
  iso: string;
  inMonth: boolean;
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isSameDay(a: Date | null | undefined, b: Date | null | undefined): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isBeforeDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() < startOfDay(b).getTime();
}

export function isAfterDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() > startOfDay(b).getTime();
}

export function isBetweenDays(date: Date, from: Date, to: Date): boolean {
  const t = startOfDay(date).getTime();
  const f = startOfDay(from).getTime();
  const end = startOfDay(to).getTime();
  return t > Math.min(f, end) && t < Math.max(f, end);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function addMonths(date: Date, months: number): Date {
  const targetMonth = date.getMonth() + months;
  const candidate = new Date(date.getFullYear(), targetMonth, 1);
  const daysInTargetMonth = new Date(
    candidate.getFullYear(),
    candidate.getMonth() + 1,
    0,
  ).getDate();
  return new Date(
    candidate.getFullYear(),
    candidate.getMonth(),
    Math.min(date.getDate(), daysInTargetMonth),
  );
}

export function addYears(date: Date, years: number): Date {
  return addMonths(date, years * 12);
}

export function getMonthGrid(monthDate: Date, weekStartsOn: 0 | 1 = 0): CalendarDayCell[][] {
  const firstOfMonth = startOfMonth(monthDate);
  const firstDayOfWeek = firstOfMonth.getDay();
  const offset = (firstDayOfWeek - weekStartsOn + 7) % 7;
  const gridStart = addDays(firstOfMonth, -offset);

  const weeks: CalendarDayCell[][] = [];
  for (let w = 0; w < 6; w++) {
    const row: CalendarDayCell[] = [];
    for (let d = 0; d < 7; d++) {
      const cellDate = addDays(gridStart, w * 7 + d);
      row.push({
        date: cellDate,
        iso: toIsoDate(cellDate),
        inMonth:
          cellDate.getMonth() === firstOfMonth.getMonth() &&
          cellDate.getFullYear() === firstOfMonth.getFullYear(),
      });
    }
    weeks.push(row);
  }
  return weeks;
}

export function getWeekdayNames(
  locale: string,
  weekStartsOn: 0 | 1 = 0,
): { short: string; long: string }[] {
  const shortFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const longFmt = new Intl.DateTimeFormat(locale, { weekday: 'long' });
  // 2024-01-07 is a Sunday
  const baseSunday = new Date(2024, 0, 7);
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(baseSunday, (i + weekStartsOn) % 7);
    return {
      short: shortFmt.format(day),
      long: longFmt.format(day),
    };
  });
}

export function formatDayAriaLabel(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatMonthYear(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date);
}

export function getMonthOptions(locale: string): { value: number; label: string }[] {
  const fmt = new Intl.DateTimeFormat(locale, { month: 'short' });
  return Array.from({ length: 12 }, (_, m) => ({
    value: m,
    label: fmt.format(new Date(2024, m, 1)),
  }));
}
