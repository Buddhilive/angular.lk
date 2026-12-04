import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  signal,
  viewChild,
  type Signal,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { LucideAngularModule, Minus } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, provideValueAccessor } from '../../utils/form-control';

export interface LkInputOtpSlotState {
  readonly char: string;
  readonly isActive: boolean;
  readonly hasFakeCaret: boolean;
}

export interface LkInputOtpContext {
  readonly getSlot: (index: number) => LkInputOtpSlotState;
  readonly focusAt: (index: number) => void;
  readonly invalid: Signal<boolean>;
}

export const LK_INPUT_OTP_CONTEXT = new InjectionToken<LkInputOtpContext>('LK_INPUT_OTP_CONTEXT');

/**
 * Multi-slot OTP input backed by a single native `<input autocomplete="one-time-code">`
 * for native paste, mobile SMS autofill, and keyboard navigation.
 */
@Component({
  selector: 'lk-input-otp',
  providers: [
    provideValueAccessor(LkInputOtp),
    { provide: LK_INPUT_OTP_CONTEXT, useExisting: LkInputOtp },
  ],
  host: {
    'data-slot': 'input-otp',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
    '[class]': 'hostClasses()',
  },
  template: `
    <div class="relative flex items-center gap-2 has-[:disabled]:opacity-50">
      <ng-content />
      <input
        #nativeInput
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        class="absolute inset-0 m-0 size-full cursor-text opacity-0 disabled:cursor-not-allowed"
        [attr.id]="resolvedId()"
        [attr.maxlength]="length()"
        [attr.aria-describedby]="resolvedDescribedBy()"
        [attr.aria-invalid]="resolvedInvalid() ? 'true' : null"
        [value]="value()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        (keydown)="onKeyDown()"
        (keyup)="syncCaret()"
        (click)="syncCaret()"
        (focus)="onFocus()"
        (blur)="onBlur()"
        (paste)="onPaste($event)"
      />
    </div>
  `,
})
export class LkInputOtp
  implements FormValueControl<string>, ControlValueAccessor, LkInputOtpContext
{
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<string>();
  private readonly nativeInput = viewChild.required<ElementRef<HTMLInputElement>>('nativeInput');

  readonly value = model<string>('');
  readonly length = input<number>(6);
  readonly allowedPattern = input<RegExp | string | null>(/^\d*$/);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  private readonly isFocused = signal(false);
  private readonly activeIndex = signal(0);

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(() => this.fieldCtx?.describedBy() ?? null);
  readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  // Expose `invalid` matching LkInputOtpContext
  get slotInvalid(): Signal<boolean> {
    return this.resolvedInvalid;
  }

  protected readonly hostClasses = computed(() =>
    cn('inline-flex items-center gap-2 select-none', this.class()),
  );

  getSlot(index: number): LkInputOtpSlotState {
    const val = this.value();
    const char = val[index] ?? '';
    const focused = this.isFocused();
    const active = focused && Math.min(this.activeIndex(), this.length() - 1) === index;
    return {
      char,
      isActive: active,
      hasFakeCaret: active && !char,
    };
  }

  focusAt(index: number): void {
    if (this.isDisabled()) return;
    const inputEl = this.nativeInput().nativeElement;
    inputEl.focus();
    const pos = Math.min(index, this.value().length);
    inputEl.setSelectionRange(pos, pos);
    this.activeIndex.set(pos);
  }

  protected onInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const filtered = this.filterValue(inputEl.value);
    if (filtered !== inputEl.value) {
      inputEl.value = filtered;
    }
    this.commitValue(filtered);
    this.syncCaret();
  }

  protected onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') ?? '';
    if (!pasted) return;
    event.preventDefault();
    const filtered = this.filterValue(pasted);
    const inputEl = this.nativeInput().nativeElement;
    inputEl.value = filtered;
    this.commitValue(filtered);
    this.activeIndex.set(Math.min(filtered.length, this.length() - 1));
  }

  protected onKeyDown(): void {
    queueMicrotask(() => this.syncCaret());
  }

  protected onFocus(): void {
    this.isFocused.set(true);
    this.syncCaret();
  }

  protected onBlur(): void {
    this.isFocused.set(false);
    this.cva.onTouched();
  }

  protected syncCaret(): void {
    const inputEl = this.nativeInput().nativeElement;
    const pos = inputEl.selectionStart ?? this.value().length;
    this.activeIndex.set(Math.min(pos, this.length() - 1));
  }

  private commitValue(next: string): void {
    this.value.set(next);
    this.cva.onChange(next);
  }

  private filterValue(raw: string): string {
    const max = Math.max(1, this.length());
    const pat = this.allowedPattern();
    if (!pat) return raw.slice(0, max);
    const regex = typeof pat === 'string' ? new RegExp(pat) : pat;
    return Array.from(raw)
      .filter((ch) => regex.test(ch))
      .join('')
      .slice(0, max);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }
}

@Directive({
  selector: 'lk-input-otp-group, [lkInputOtpGroup]',
  host: {
    'data-slot': 'input-otp-group',
    '[class]': 'hostClasses()',
  },
})
export class LkInputOtpGroup {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('flex items-center', this.class()));
}

@Component({
  selector: 'lk-input-otp-slot',
  host: {
    'data-slot': 'input-otp-slot',
    '[attr.data-active]': 'slot().isActive ? "true" : "false"',
    '[attr.aria-invalid]': 'otp.slotInvalid() ? "true" : null',
    '[class]': 'hostClasses()',
    '(click)': 'otp.focusAt(index())',
  },
  template: `
    {{ slot().char }}
    @if (slot().hasFakeCaret) {
      <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div class="h-4 w-px animate-pulse bg-foreground"></div>
      </div>
    }
  `,
})
export class LkInputOtpSlot {
  protected readonly otp = inject(LkInputOtp);
  readonly index = input.required<number>();
  readonly class = input<string>('');

  protected readonly slot = computed(() => this.otp.getSlot(this.index()));
  protected readonly hostClasses = computed(() =>
    cn(
      'relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-input-otp-separator',
  imports: [LucideAngularModule],
  host: {
    role: 'separator',
    'data-slot': 'input-otp-separator',
    '[class]': 'hostClasses()',
  },
  template: `<lucide-icon [img]="minusIcon" [size]="16" aria-hidden="true" />`,
})
export class LkInputOtpSeparator {
  protected readonly minusIcon = Minus;
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('flex items-center text-muted-foreground', this.class()));
}
