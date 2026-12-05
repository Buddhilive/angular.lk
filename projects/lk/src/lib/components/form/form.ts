import {
  Component,
  computed,
  contentChild,
  DestroyRef,
  Directive,
  effect,
  inject,
  InjectionToken,
  input,
  signal,
  type Signal,
} from '@angular/core';
import { type AbstractControl, NgControl, type ValidationErrors } from '@angular/forms';
import { type FieldTree } from '@angular/forms/signals';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT, type LkFieldContext } from '../../utils/field-context';
import { nextLkId } from '../../utils/form-control';

export interface LkFormFieldContext extends LkFieldContext {
  readonly errorMessage: Signal<string | null>;
}

export const LK_FORM_FIELD_CONTEXT = new InjectionToken<LkFormFieldContext>(
  'LK_FORM_FIELD_CONTEXT',
);

const DEFAULT_ERROR_MESSAGES: Record<string, (err: unknown) => string> = {
  required: () => 'This field is required.',
  email: () => 'Please enter a valid email address.',
  minlength: (err) => {
    const e = err as { requiredLength?: number };
    return `Must be at least ${e?.requiredLength ?? ''} characters.`.trim();
  },
  maxlength: (err) => {
    const e = err as { requiredLength?: number };
    return `Must be at most ${e?.requiredLength ?? ''} characters.`.trim();
  },
  min: (err) => {
    const e = err as { min?: number };
    return `Value must be at least ${e?.min ?? ''}.`.trim();
  },
  max: (err) => {
    const e = err as { max?: number };
    return `Value must be at most ${e?.max ?? ''}.`.trim();
  },
  pattern: () => 'Invalid format.',
};

function extractReactiveError(errors: ValidationErrors | null): string | null {
  if (!errors) return null;
  const entries = Object.entries(errors);
  if (entries.length === 0) return null;
  const [key, value] = entries[0];
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'message' in value && typeof value.message === 'string') {
    return value.message;
  }
  const formatter = DEFAULT_ERROR_MESSAGES[key];
  return formatter ? formatter(value) : `Invalid (${key}).`;
}

/**
 * Form field bridge supporting both Angular Reactive Forms (`AbstractControl` / `NgControl`)
 * and Angular 22 Signal Forms (`FieldTree`). Provides `LK_FIELD_CONTEXT` and `LK_FORM_FIELD_CONTEXT`.
 */
@Component({
  selector: 'lk-form-field',
  providers: [
    { provide: LK_FIELD_CONTEXT, useExisting: LkFormField },
    { provide: LK_FORM_FIELD_CONTEXT, useExisting: LkFormField },
  ],
  host: {
    'data-slot': 'form-field',
    '[class]': 'hostClasses()',
  },
  template: `<ng-content />`,
})
export class LkFormField implements LkFormFieldContext {
  private readonly destroyRef = inject(DestroyRef);
  private readonly projectedNgControl = contentChild(NgControl, { descendants: true });

  readonly control = input<AbstractControl | null>(null);
  readonly signalField = input<FieldTree<unknown> | null>(null);
  readonly controlIdInput = input<string | undefined>(undefined, { alias: 'controlId' });
  readonly class = input<string>('');

  private readonly fallbackId = nextLkId('lk-form-item');
  private readonly descriptionIds = signal<string[]>([]);
  private readonly errorIds = signal<string[]>([]);
  private readonly reactiveVersion = signal(0);

  readonly controlId = computed(() => this.controlIdInput() ?? this.fallbackId);
  readonly describedBy = computed(() => {
    const ids = [...this.descriptionIds(), ...this.errorIds()];
    return ids.length > 0 ? ids.join(' ') : null;
  });

  protected readonly hostClasses = computed(() => cn('grid gap-2', this.class()));

  private readonly resolvedControl = computed(
    () => this.control() ?? this.projectedNgControl()?.control ?? null,
  );

  readonly invalid = computed(() => {
    const sf = this.signalField();
    if (sf) {
      const state = sf();
      return state.invalid() && state.touched();
    }
    this.reactiveVersion();
    const ctrl = this.resolvedControl();
    return Boolean(ctrl && ctrl.invalid && (ctrl.touched || ctrl.dirty));
  });

  readonly errorMessage = computed(() => {
    const sf = this.signalField();
    if (sf) {
      const state = sf();
      if (!state.invalid() || !state.touched()) return null;
      const first = state.errors()[0];
      return first?.message ?? (first ? `Invalid (${first.kind}).` : null);
    }
    this.reactiveVersion();
    const ctrl = this.resolvedControl();
    if (!ctrl || !ctrl.invalid || (!ctrl.touched && !ctrl.dirty)) return null;
    return extractReactiveError(ctrl.errors);
  });

  constructor() {
    effect((onCleanup) => {
      const ctrl = this.resolvedControl();
      if (!ctrl?.events) return;
      const sub = ctrl.events.subscribe(() => {
        this.reactiveVersion.update((v) => v + 1);
      });
      onCleanup(() => sub.unsubscribe());
    });
    this.destroyRef.onDestroy(() => {});
  }

  registerDescription(id: string): () => void {
    this.descriptionIds.update((list) => (list.includes(id) ? list : [...list, id]));
    return () => this.descriptionIds.update((list) => list.filter((item) => item !== id));
  }

  registerError(id: string): () => void {
    this.errorIds.update((list) => (list.includes(id) ? list : [...list, id]));
    return () => this.errorIds.update((list) => list.filter((item) => item !== id));
  }
}

@Directive({
  selector: 'lk-form-item, [lkFormItem]',
  host: {
    'data-slot': 'form-item',
    '[class]': 'hostClasses()',
  },
})
export class LkFormItem {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('grid gap-2', this.class()));
}

@Directive({
  selector: 'label[lkFormLabel]',
  host: {
    'data-slot': 'form-label',
    '[attr.for]': 'resolvedFor()',
    '[attr.data-error]': 'isError() ? "true" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkFormLabel {
  private readonly formCtx = inject(LK_FORM_FIELD_CONTEXT, { optional: true });
  readonly for = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedFor = computed(() => this.for() ?? this.formCtx?.controlId() ?? null);
  protected readonly isError = computed(() => this.formCtx?.invalid() ?? false);
  protected readonly hostClasses = computed(() =>
    cn(
      'flex items-center gap-2 text-sm leading-none font-medium select-none data-[error=true]:text-destructive',
      this.class(),
    ),
  );
}

@Directive({
  selector: '[lkFormControl]',
  host: {
    'data-slot': 'form-control',
    '[attr.id]': 'formCtx?.controlId() ?? null',
    '[attr.aria-describedby]': 'formCtx?.describedBy() ?? null',
    '[attr.aria-invalid]': 'formCtx?.invalid() ? "true" : null',
  },
})
export class LkFormControl {
  protected readonly formCtx = inject(LK_FORM_FIELD_CONTEXT, { optional: true });
}

@Directive({
  selector: 'p[lkFormDescription], lk-form-description',
  host: {
    'data-slot': 'form-description',
    '[attr.id]': 'resolvedId()',
    '[class]': 'hostClasses()',
  },
})
export class LkFormDescription {
  private readonly formCtx = inject(LK_FORM_FIELD_CONTEXT, { optional: true });
  private readonly fallbackId = nextLkId('lk-form-desc');

  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fallbackId);
  protected readonly hostClasses = computed(() =>
    cn('text-sm text-muted-foreground', this.class()),
  );

  constructor() {
    if (this.formCtx) {
      effect((onCleanup) => {
        const unregister = this.formCtx!.registerDescription(this.resolvedId());
        onCleanup(unregister);
      });
    }
  }
}

@Component({
  selector: 'p[lkFormMessage], lk-form-message',
  host: {
    role: 'alert',
    'data-slot': 'form-message',
    '[attr.id]': 'resolvedId()',
    '[class]': 'hostClasses()',
  },
  template: `
    @if (formCtx?.errorMessage(); as msg) {
      {{ msg }}
    } @else {
      <ng-content />
    }
  `,
})
export class LkFormMessage {
  protected readonly formCtx = inject(LK_FORM_FIELD_CONTEXT, { optional: true });
  private readonly fallbackId = nextLkId('lk-form-msg');

  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fallbackId);
  protected readonly hostClasses = computed(() =>
    cn('text-sm font-medium text-destructive empty:hidden', this.class()),
  );

  constructor() {
    if (this.formCtx) {
      effect((onCleanup) => {
        const unregister = this.formCtx!.registerError(this.resolvedId());
        onCleanup(unregister);
      });
    }
  }
}
