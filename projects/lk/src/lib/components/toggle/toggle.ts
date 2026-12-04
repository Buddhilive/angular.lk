import { booleanAttribute, Component, computed, Directive, inject, input, model } from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormCheckboxControl } from '@angular/forms/signals';
import { cn, cva, type VariantProps } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, provideValueAccessor } from '../../utils/form-control';

export const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline:
          'border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-9 min-w-9 px-2',
        sm: 'h-8 min-w-8 px-1.5',
        lg: 'h-10 min-w-10 px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ToggleVariant = NonNullable<VariantProps<typeof toggleVariants>['variant']>;
export type ToggleSize = NonNullable<VariantProps<typeof toggleVariants>['size']>;

/**
 * Pressable toggle button directive for `<button lkToggle>`.
 * Supports Signal Forms (`FormCheckboxControl`) and Reactive Forms (`ControlValueAccessor`).
 */
@Directive({
  selector: 'button[lkToggle]',
  providers: [provideValueAccessor(LkToggle)],
  host: {
    type: 'button',
    'data-slot': 'toggle',
    '[attr.data-state]': 'checked() ? "on" : "off"',
    '[attr.aria-pressed]': 'checked()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.id]': 'resolvedId()',
    '[attr.aria-describedby]': 'resolvedDescribedBy()',
    '[attr.aria-invalid]': 'resolvedInvalid() ? "true" : null',
    '[class]': 'hostClasses()',
    '(click)': 'toggle()',
    '(blur)': 'onBlur()',
  },
})
export class LkToggle implements FormCheckboxControl, ControlValueAccessor {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<boolean>();

  readonly checked = model<boolean>(false);
  readonly variant = input<ToggleVariant>('default');
  readonly size = input<ToggleSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(() => this.fieldCtx?.describedBy() ?? null);
  protected readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  protected readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  protected readonly hostClasses = computed(() =>
    cn(toggleVariants({ variant: this.variant(), size: this.size() }), this.class()),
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

/**
 * Optional component alias `<lk-toggle>` wrapping `<button lkToggle>` behavior.
 */
@Component({
  selector: 'lk-toggle',
  providers: [provideValueAccessor(LkToggleComponent)],
  host: {
    class: 'inline-flex',
  },
  template: `
    <button
      type="button"
      data-slot="toggle"
      [attr.data-state]="checked() ? 'on' : 'off'"
      [attr.aria-pressed]="checked()"
      [disabled]="isDisabled()"
      [class]="buttonClasses()"
      (click)="toggle()"
      (blur)="onBlur()"
    >
      <ng-content />
    </button>
  `,
})
export class LkToggleComponent implements FormCheckboxControl, ControlValueAccessor {
  private readonly cva = createCvaAdapter<boolean>();

  readonly checked = model<boolean>(false);
  readonly variant = input<ToggleVariant>('default');
  readonly size = input<ToggleSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());
  protected readonly buttonClasses = computed(() =>
    cn(toggleVariants({ variant: this.variant(), size: this.size() }), this.class()),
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
