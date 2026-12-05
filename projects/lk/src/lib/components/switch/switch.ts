import { booleanAttribute, Component, computed, inject, input, model } from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormCheckboxControl } from '@angular/forms/signals';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, provideValueAccessor } from '../../utils/form-control';

export type SwitchSize = 'sm' | 'default';

/**
 * Accessible toggle switch using `<button type="button" role="switch">`.
 * Supports Signal Forms (`FormCheckboxControl`) and Reactive Forms (`ControlValueAccessor`).
 */
@Component({
  selector: 'lk-switch',
  providers: [provideValueAccessor(LkSwitch)],
  host: {
    class: 'inline-flex items-center',
  },
  template: `
    <button
      type="button"
      role="switch"
      data-slot="switch"
      [attr.id]="resolvedId()"
      [attr.data-size]="size()"
      [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      [attr.aria-checked]="checked()"
      [attr.aria-describedby]="resolvedDescribedBy()"
      [attr.aria-invalid]="resolvedInvalid() ? 'true' : null"
      [disabled]="isDisabled()"
      [class]="buttonClasses()"
      (click)="toggle()"
      (blur)="onBlur()"
    >
      <span
        data-slot="switch-thumb"
        [attr.data-state]="checked() ? 'checked' : 'unchecked'"
        [class]="thumbClasses()"
      ></span>
    </button>
  `,
})
export class LkSwitch implements FormCheckboxControl, ControlValueAccessor {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<boolean>();

  readonly checked = model<boolean>(false);
  readonly size = input<SwitchSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly ariaDescribedBy = input<string | undefined>(undefined, { alias: 'aria-describedby' });
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(
    () => this.ariaDescribedBy() ?? this.fieldCtx?.describedBy() ?? null,
  );
  protected readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  protected readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  protected readonly buttonClasses = computed(() =>
    cn(
      'peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80',
      this.class(),
    ),
  );

  protected readonly thumbClasses = computed(() =>
    cn(
      'pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground',
    ),
  );

  protected toggle(): void {
    if (this.isDisabled()) return;
    const next = !this.checked();
    this.checked.set(next);
    this.cva.onChange(next);
    this.cva.onTouched();
  }

  protected onBlur(): void {
    this.cva.onTouched();
  }

  writeValue(value: boolean | null): void {
    this.checked.set(Boolean(value));
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }
}
