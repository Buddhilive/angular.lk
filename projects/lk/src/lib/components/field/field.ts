import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';
import { LK_FIELD_CONTEXT, type LkFieldContext } from '../../utils/field-context';
import { nextLkId } from '../../utils/form-control';

export const fieldVariants = cva(
  'group/field flex w-full gap-3 data-[invalid=true]:text-destructive',
  {
    variants: {
      orientation: {
        vertical: 'flex-col [&>*]:w-full [&>.sr-only]:w-auto',
        horizontal:
          'flex-row items-center [&>[data-slot=field-label]]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
        responsive:
          'flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto @md/field-group:[&>[data-slot=field-label]]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
);

export type FieldOrientation = NonNullable<VariantProps<typeof fieldVariants>['orientation']>;

@Directive({
  selector: 'fieldset[lkFieldSet], lk-field-set',
  host: {
    'data-slot': 'field-set',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldSet {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'legend[lkFieldLegend], lk-field-legend',
  host: {
    'data-slot': 'field-legend',
    '[attr.data-variant]': 'variant()',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldLegend {
  readonly variant = input<'legend' | 'label'>('legend');
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'mb-3 font-medium data-[variant=legend]:text-base data-[variant=label]:text-sm',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-field-group, [lkFieldGroup]',
  host: {
    'data-slot': 'field-group',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldGroup {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4',
      this.class(),
    ),
  );
}

/**
 * Semantic field wrapper providing `LK_FIELD_CONTEXT` to coordinate `id`,
 * `aria-describedby`, and `aria-invalid` across label, control, description, and error.
 */
@Component({
  selector: 'lk-field',
  providers: [{ provide: LK_FIELD_CONTEXT, useExisting: LkField }],
  host: {
    role: 'group',
    'data-slot': 'field',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-invalid]': 'invalid() ? "true" : null',
    '[attr.data-disabled]': 'disabled() ? "true" : null',
    '[class]': 'hostClasses()',
  },
  template: `<ng-content />`,
})
export class LkField implements LkFieldContext {
  readonly orientation = input<FieldOrientation>('vertical');
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly controlIdInput = input<string | undefined>(undefined, { alias: 'controlId' });
  readonly class = input<string>('');

  private readonly fallbackControlId = nextLkId('lk-field');
  private readonly descriptionIds = signal<string[]>([]);
  private readonly errorIds = signal<string[]>([]);

  readonly controlId = computed(() => this.controlIdInput() ?? this.fallbackControlId);
  readonly describedBy = computed(() => {
    const ids = [...this.descriptionIds(), ...this.errorIds()];
    return ids.length > 0 ? ids.join(' ') : null;
  });

  protected readonly hostClasses = computed(() =>
    cn(fieldVariants({ orientation: this.orientation() }), this.class()),
  );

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
  selector: 'lk-field-content, [lkFieldContent]',
  host: {
    'data-slot': 'field-content',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('group/field-content flex flex-1 flex-col gap-1.5 leading-snug', this.class()),
  );
}

@Directive({
  selector: 'label[lkFieldLabel]',
  host: {
    'data-slot': 'field-label',
    '[attr.for]': 'resolvedFor()',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldLabel {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  readonly for = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedFor = computed(() => this.for() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly hostClasses = computed(() =>
    cn(
      'group/field-label peer/field-label flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none group-data-[disabled=true]/field:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
      'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4',
      'has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-field-title, [lkFieldTitle]',
  host: {
    'data-slot': 'field-label',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldTitle {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'p[lkFieldDescription], lk-field-description',
  host: {
    'data-slot': 'field-description',
    '[attr.id]': 'resolvedId()',
    '[class]': 'hostClasses()',
  },
})
export class LkFieldDescription {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly fallbackId = nextLkId('lk-field-desc');

  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fallbackId);
  protected readonly hostClasses = computed(() =>
    cn(
      'text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class(),
    ),
  );

  constructor() {
    if (this.fieldCtx) {
      effect((onCleanup) => {
        const unregister = this.fieldCtx!.registerDescription(this.resolvedId());
        onCleanup(unregister);
      });
    }
  }
}

export interface LkFieldErrorItem {
  readonly message?: string;
}

@Component({
  selector: 'lk-field-error, [lkFieldError]',
  host: {
    role: 'alert',
    'data-slot': 'field-error',
    '[attr.id]': 'resolvedId()',
    '[class]': 'hostClasses()',
  },
  template: `
    @if (uniqueMessages().length === 1) {
      {{ uniqueMessages()[0] }}
    } @else if (uniqueMessages().length > 1) {
      <ul class="ml-4 flex list-disc flex-col gap-1">
        @for (msg of uniqueMessages(); track msg) {
          <li>{{ msg }}</li>
        }
      </ul>
    } @else {
      <ng-content />
    }
  `,
})
export class LkFieldError {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly fallbackId = nextLkId('lk-field-err');

  readonly id = input<string | undefined>(undefined);
  readonly errors = input<(LkFieldErrorItem | undefined)[] | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fallbackId);
  protected readonly uniqueMessages = computed(() => {
    const msgs = (this.errors() ?? [])
      .map((e) => e?.message?.trim())
      .filter((m): m is string => Boolean(m));
    return Array.from(new Set(msgs));
  });

  protected readonly hostClasses = computed(() =>
    cn('text-sm font-normal text-destructive', this.class()),
  );

  constructor() {
    if (this.fieldCtx) {
      effect((onCleanup) => {
        const unregister = this.fieldCtx!.registerError(this.resolvedId());
        onCleanup(unregister);
      });
    }
  }
}

@Component({
  selector: 'lk-field-separator',
  host: {
    'data-slot': 'field-separator',
    '[class]': 'hostClasses()',
  },
  template: `
    <div class="absolute inset-0 top-1/2 h-px w-full bg-border" aria-hidden="true"></div>
    <span
      data-slot="field-separator-content"
      class="relative mx-auto block w-fit bg-background px-2 text-muted-foreground empty:hidden"
    >
      <ng-content />
    </span>
  `,
})
export class LkFieldSeparator {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('relative -my-2 block h-5 text-sm group-data-[variant=outline]/field-group:-mb-2', this.class()),
  );
}
