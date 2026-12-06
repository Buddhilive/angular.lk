import { isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, provideValueAccessor } from '../../utils/form-control';

export type SliderOrientation = 'horizontal' | 'vertical';

/**
 * Single-thumb and multi-thumb range slider (`number[]`) with pointer drag,
 * track click, and full keyboard navigation.
 */
@Component({
  selector: 'lk-slider',
  providers: [provideValueAccessor(LkSlider)],
  host: {
    'data-slot': 'slider',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
    '[class]': 'hostClasses()',
  },
  template: `
    <div
      #trackEl
      data-slot="slider-track"
      [attr.data-orientation]="orientation()"
      class="relative grow cursor-pointer overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
      (pointerdown)="onTrackPointerDown($event)"
    >
      <div
        data-slot="slider-range"
        [attr.data-orientation]="orientation()"
        class="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        [style]="rangeStyle()"
      ></div>
    </div>
    @for (val of normalizedValues(); track $index) {
      <span
        role="slider"
        data-slot="slider-thumb"
        [attr.id]="$index === 0 ? resolvedId() : null"
        [attr.tabindex]="isDisabled() ? -1 : 0"
        [attr.aria-label]="ariaLabel() ?? null"
        [attr.aria-describedby]="resolvedDescribedBy()"
        [attr.aria-invalid]="resolvedInvalid() ? 'true' : null"
        [attr.aria-valuemin]="safeMin()"
        [attr.aria-valuemax]="safeMax()"
        [attr.aria-valuenow]="val"
        [attr.aria-orientation]="orientation()"
        [attr.aria-disabled]="isDisabled() ? 'true' : null"
        [style]="thumbStyle($index)"
        class="absolute block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        [attr.data-disabled]="isDisabled() ? '' : null"
        (pointerdown)="onThumbPointerDown($event, $index)"
        (keydown)="onThumbKeyDown($event, $index)"
        (blur)="onBlur()"
      ></span>
    }
  `,
})
export class LkSlider implements FormValueControl<number[]>, ControlValueAccessor {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<number[]>();
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly trackEl = viewChild.required<ElementRef<HTMLElement>>('trackEl');
  private activeDragCleanup: (() => void) | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.activeDragCleanup?.();
    });
  }

  readonly value = model<number[]>([0]);
  readonly minValue = input<number>(0);
  readonly maxValue = input<number>(100);
  readonly step = input<number>(1);
  readonly minStepsBetweenThumbs = input<number>(0);
  readonly orientation = input<SliderOrientation>('horizontal');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  readonly ariaDescribedBy = input<string | undefined>(undefined, { alias: 'aria-describedby' });
  readonly id = input<string | undefined>(undefined);
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  private readonly draggingIndex = signal<number | null>(null);

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(
    () => this.ariaDescribedBy() ?? this.fieldCtx?.describedBy() ?? null,
  );
  protected readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());
  protected readonly safeMin = computed(() => this.minValue());
  protected readonly safeMax = computed(() => Math.max(this.minValue(), this.maxValue()));
  protected readonly safeStep = computed(() => (this.step() > 0 ? this.step() : 1));

  protected readonly normalizedValues = computed(() => {
    const raw = this.value();
    const list = Array.isArray(raw) && raw.length > 0 ? raw : [this.safeMin()];
    return list.map((v) => this.clampAndSnap(v));
  });

  protected readonly hostClasses = computed(() =>
    cn(
      'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
      this.class(),
    ),
  );

  protected readonly rangeStyle = computed(() => {
    const vals = this.normalizedValues();
    const minVal = vals.length === 1 ? this.safeMin() : Math.min(...vals);
    const maxVal = Math.max(...vals);
    const startPct = this.toPercent(minVal);
    const endPct = this.toPercent(maxVal);

    if (this.orientation() === 'vertical') {
      return `bottom: ${startPct}%; height: ${Math.max(0, endPct - startPct)}%;`;
    }
    return `left: ${startPct}%; width: ${Math.max(0, endPct - startPct)}%;`;
  });

  protected thumbStyle(index: number): string {
    const val = this.normalizedValues()[index] ?? this.safeMin();
    const pct = this.toPercent(val);
    if (this.orientation() === 'vertical') {
      return `bottom: calc(${pct}% - 8px); left: 50%; transform: translateX(-50%);`;
    }
    return `left: calc(${pct}% - 8px); top: 50%; transform: translateY(-50%);`;
  }

  protected onTrackPointerDown(event: PointerEvent): void {
    if (this.isDisabled() || !isPlatformBrowser(this.platformId)) return;
    const nextVal = this.valueFromPointer(event);
    const vals = [...this.normalizedValues()];
    let closestIdx = 0;
    let minDiff = Infinity;
    vals.forEach((v, i) => {
      const diff = Math.abs(v - nextVal);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    });
    this.updateThumb(closestIdx, nextVal);
    this.startPointerDrag(closestIdx);
  }

  protected onThumbPointerDown(event: PointerEvent, index: number): void {
    if (this.isDisabled() || !isPlatformBrowser(this.platformId)) return;
    event.stopPropagation();
    (event.currentTarget as HTMLElement).focus();
    this.startPointerDrag(index);
  }

  protected onThumbKeyDown(event: KeyboardEvent, index: number): void {
    if (this.isDisabled()) return;
    const step = this.safeStep();
    const largeStep = step * 10;
    const current = this.normalizedValues()[index] ?? this.safeMin();
    let next: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = current + step;
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = current - step;
        break;
      case 'PageUp':
        next = current + largeStep;
        break;
      case 'PageDown':
        next = current - largeStep;
        break;
      case 'Home':
        next = this.safeMin();
        break;
      case 'End':
        next = this.safeMax();
        break;
      default:
        return;
    }

    event.preventDefault();
    this.updateThumb(index, next);
  }

  protected onBlur(): void {
    this.cva.onTouched();
  }

  private startPointerDrag(index: number): void {
    this.activeDragCleanup?.();
    this.draggingIndex.set(index);
    const onMove = (e: PointerEvent) => {
      if (this.draggingIndex() === null) return;
      this.updateThumb(index, this.valueFromPointer(e));
    };
    const cleanup = () => {
      this.draggingIndex.set(null);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      this.activeDragCleanup = null;
    };
    const onEnd = () => {
      cleanup();
      this.cva.onTouched();
    };
    this.activeDragCleanup = cleanup;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  }

  private valueFromPointer(event: PointerEvent): number {
    const rect = this.trackEl().nativeElement.getBoundingClientRect();
    const min = this.safeMin();
    const max = this.safeMax();
    if (max === min) return min;

    let ratio = 0;
    if (this.orientation() === 'vertical') {
      ratio = rect.height > 0 ? (rect.bottom - event.clientY) / rect.height : 0;
    } else {
      ratio = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0;
    }
    ratio = Math.min(1, Math.max(0, ratio));
    return this.clampAndSnap(min + ratio * (max - min));
  }

  private updateThumb(index: number, rawVal: number): void {
    const vals = [...this.normalizedValues()];
    const minGap = this.minStepsBetweenThumbs() * this.safeStep();
    const lowerBound = index > 0 ? vals[index - 1] + minGap : this.safeMin();
    const upperBound = index < vals.length - 1 ? vals[index + 1] - minGap : this.safeMax();
    const clamped = this.clampAndSnap(Math.min(upperBound, Math.max(lowerBound, rawVal)));

    if (vals[index] === clamped) return;
    vals[index] = clamped;
    this.value.set(vals);
    this.cva.onChange(vals);
  }

  private clampAndSnap(val: number): number {
    const min = this.safeMin();
    const max = this.safeMax();
    const step = this.safeStep();
    const clamped = Math.min(max, Math.max(min, val));
    const snapped = min + Math.round((clamped - min) / step) * step;
    return Number(Math.min(max, Math.max(min, snapped)).toFixed(6));
  }

  private toPercent(val: number): number {
    const min = this.safeMin();
    const max = this.safeMax();
    if (max <= min) return 0;
    return ((val - min) / (max - min)) * 100;
  }

  writeValue(value: number[] | number | null): void {
    if (Array.isArray(value)) {
      this.value.set(value.length > 0 ? value : [this.safeMin()]);
    } else if (typeof value === 'number' && !Number.isNaN(value)) {
      this.value.set([value]);
    } else {
      this.value.set([this.safeMin()]);
    }
  }

  registerOnChange(fn: (value: number[]) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }
}
