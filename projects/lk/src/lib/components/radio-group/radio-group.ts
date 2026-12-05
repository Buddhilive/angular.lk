import {
  booleanAttribute,
  Component,
  computed,
  inject,
  InjectionToken,
  input,
  model,
  type Signal,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { Circle, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, nextLkId, provideValueAccessor } from '../../utils/form-control';

export interface LkRadioGroupContext {
  readonly name: Signal<string>;
  readonly value: Signal<string | null>;
  readonly disabled: Signal<boolean>;
  readonly invalid: Signal<boolean>;
  readonly select: (val: string) => void;
  readonly markTouched: () => void;
}

export const LK_RADIO_GROUP = new InjectionToken<LkRadioGroupContext>('LK_RADIO_GROUP');

/**
 * Accessible radio group container wrapping native `<input type="radio">` items.
 * Supports Signal Forms (`FormValueControl`) and Reactive Forms (`ControlValueAccessor`).
 */
@Component({
  selector: 'lk-radio-group',
  providers: [
    provideValueAccessor(LkRadioGroup),
    { provide: LK_RADIO_GROUP, useExisting: LkRadioGroup },
  ],
  host: {
    role: 'radiogroup',
    'data-slot': 'radio-group',
    '[class]': 'hostClasses()',
    '[attr.id]': 'resolvedId()',
    '[attr.aria-describedby]': 'resolvedDescribedBy()',
    '[attr.aria-invalid]': 'resolvedInvalid() ? "true" : null',
    '[attr.aria-disabled]': 'isDisabled() ? "true" : null',
  },
  template: `<ng-content />`,
})
export class LkRadioGroup
  implements FormValueControl<string | null>, ControlValueAccessor, LkRadioGroupContext
{
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<string | null>();

  readonly value = model<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string>(nextLkId('lk-radio-group'));
  readonly ariaDescribedBy = input<string | undefined>(undefined, { alias: 'aria-describedby' });
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(
    () => this.ariaDescribedBy() ?? this.fieldCtx?.describedBy() ?? null,
  );
  readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  // Expose `disabled` signal as `LkRadioGroupContext['disabled']` combining input + CVA
  private readonly combinedDisabled = this.isDisabled;
  get groupDisabled(): Signal<boolean> {
    return this.combinedDisabled;
  }

  protected readonly hostClasses = computed(() => cn('grid gap-3', this.class()));

  select(val: string): void {
    if (this.isDisabled()) return;
    this.value.set(val);
    this.cva.onChange(val);
    this.cva.onTouched();
  }

  markTouched(): void {
    this.cva.onTouched();
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? null);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }
}

/**
 * Individual radio option inside `lk-radio-group`, backed by native `<input type="radio">`.
 */
@Component({
  selector: 'lk-radio-group-item',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'radio-group-item',
    '[attr.data-state]': 'isChecked() ? "checked" : "unchecked"',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
    '[class]': 'hostClasses()',
  },
  template: `
    <input
      type="radio"
      class="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      [attr.id]="resolvedId()"
      [attr.name]="group.name()"
      [value]="value()"
      [checked]="isChecked()"
      [disabled]="isDisabled()"
      (change)="onNativeChange()"
      (blur)="group.markTouched()"
    />
    @if (isChecked()) {
      <span
        data-slot="radio-group-indicator"
        aria-hidden="true"
        class="pointer-events-none relative flex items-center justify-center"
      >
        <lucide-icon [img]="circleIcon" [size]="8" class="fill-primary text-primary" aria-hidden="true" />
      </span>
    }
  `,
})
export class LkRadioGroupItem {
  protected readonly group = inject(LkRadioGroup);
  protected readonly circleIcon = Circle;
  private readonly fallbackId = nextLkId('lk-radio-item');

  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fallbackId);
  protected readonly isChecked = computed(() => this.group.value() === this.value());
  protected readonly isDisabled = computed(() => this.disabled() || this.group.groupDisabled());

  protected readonly hostClasses = computed(() =>
    cn(
      'relative inline-flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none',
      'has-[:focus-visible]:border-ring has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      'dark:bg-input/30',
      this.group.resolvedInvalid() && 'border-destructive ring-destructive/20 dark:ring-destructive/40',
      this.class(),
    ),
  );

  protected onNativeChange(): void {
    if (!this.isDisabled()) {
      this.group.select(this.value());
    }
  }
}
