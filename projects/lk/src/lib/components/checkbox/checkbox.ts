import {
  booleanAttribute,
  Component,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormCheckboxControl } from '@angular/forms/signals';
import { Check, LucideAngularModule, Minus } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, nextLkId, provideValueAccessor } from '../../utils/form-control';

/**
 * Accessible native-first checkbox component supporting `checked`, `indeterminate`,
 * Signal Forms (`FormCheckboxControl`), and Reactive Forms (`ControlValueAccessor`).
 */
@Component({
  selector: 'lk-checkbox',
  imports: [LucideAngularModule],
  providers: [provideValueAccessor(LkCheckbox)],
  host: {
    'data-slot': 'checkbox',
    '[attr.data-state]': 'dataState()',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
    '[class]': 'hostClasses()',
  },
  template: `
    <input
      type="checkbox"
      class="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      [attr.id]="resolvedId()"
      [attr.name]="name() || null"
      [checked]="checked()"
      [indeterminate]="indeterminate()"
      [disabled]="isDisabled()"
      [required]="required()"
      [attr.aria-describedby]="resolvedDescribedBy()"
      [attr.aria-invalid]="resolvedInvalid() ? 'true' : null"
      (change)="onNativeChange($event)"
      (blur)="onBlur()"
    />
    <span
      data-slot="checkbox-indicator"
      aria-hidden="true"
      class="pointer-events-none grid size-full place-content-center text-current transition-none"
    >
      @if (indeterminate()) {
        <lucide-icon [img]="minusIcon" [size]="14" strokeWidth="2.5" aria-hidden="true" />
      } @else if (checked()) {
        <lucide-icon [img]="checkIcon" [size]="14" strokeWidth="2.5" aria-hidden="true" />
      }
    </span>
  `,
})
export class LkCheckbox implements FormCheckboxControl, ControlValueAccessor {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<boolean>();
  private readonly fallbackId = nextLkId('lk-checkbox');

  protected readonly checkIcon = Check;
  protected readonly minusIcon = Minus;

  readonly checked = model<boolean>(false);
  readonly indeterminate = model<boolean>(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string>('');
  readonly ariaDescribedBy = input<string | undefined>(undefined, { alias: 'aria-describedby' });
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? this.fallbackId);
  protected readonly resolvedDescribedBy = computed(
    () => this.ariaDescribedBy() ?? this.fieldCtx?.describedBy() ?? null,
  );
  protected readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  protected readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());
  protected readonly dataState = computed(() => {
    if (this.indeterminate()) return 'indeterminate';
    return this.checked() ? 'checked' : 'unchecked';
  });

  protected readonly hostClasses = computed(() =>
    cn(
      'relative inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input shadow-xs transition-shadow outline-none',
      'has-[:focus-visible]:border-ring has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
      'data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground',
      'dark:bg-input/30 dark:data-[state=checked]:bg-primary dark:data-[state=indeterminate]:bg-primary',
      this.resolvedInvalid() && 'border-destructive ring-destructive/20 dark:ring-destructive/40',
      this.class(),
    ),
  );

  protected onNativeChange(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    if (this.indeterminate()) {
      this.indeterminate.set(false);
    }
    this.checked.set(inputEl.checked);
    this.cva.onChange(inputEl.checked);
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
