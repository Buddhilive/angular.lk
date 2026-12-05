import { booleanAttribute, Component, computed, Directive, inject, input } from '@angular/core';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';

export type NativeSelectSize = 'sm' | 'default';

/**
 * Optional wrapper providing the Shadcn chevron indicator for `<select lkNativeSelect>`.
 */
@Component({
  selector: 'lk-native-select-wrapper',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'native-select-wrapper',
    '[class]': 'hostClasses()',
  },
  template: `
    <ng-content />
    <lucide-icon
      [img]="chevronDownIcon"
      [size]="16"
      class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted-foreground opacity-50 select-none"
      aria-hidden="true"
      data-slot="native-select-icon"
    />
  `,
})
export class LkNativeSelectWrapper {
  protected readonly chevronDownIcon = ChevronDown;
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('group/native-select relative w-fit has-[select:disabled]:opacity-50', this.class()),
  );
}

/**
 * Native `<select lkNativeSelect>` directive.
 * Inherits Angular Signal Forms (`[formField]`) and `SelectControlValueAccessor` directly.
 */
@Directive({
  selector: 'select[lkNativeSelect]',
  host: {
    'data-slot': 'native-select',
    '[attr.data-size]': 'size()',
    '[class]': 'hostClasses()',
    '[attr.id]': 'resolvedId()',
    '[attr.aria-describedby]': 'resolvedDescribedBy()',
    '[attr.aria-invalid]': 'resolvedInvalid() ? "true" : null',
  },
})
export class LkNativeSelect {
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });

  readonly size = input<NativeSelectSize>('default');
  readonly id = input<string | undefined>(undefined);
  readonly ariaDescribedBy = input<string | undefined>(undefined, { alias: 'aria-describedby' });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(
    () => this.ariaDescribedBy() ?? this.fieldCtx?.describedBy() ?? null,
  );
  protected readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );

  protected readonly hostClasses = computed(() =>
    cn(
      'h-9 w-full min-w-0 appearance-none rounded-md border border-input bg-transparent px-3 py-2 pr-9 text-sm shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed data-[size=sm]:h-8 data-[size=sm]:py-1 dark:bg-input/30 dark:hover:bg-input/50',
      'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'option[lkNativeSelectOption]',
  host: {
    'data-slot': 'native-select-option',
    '[class]': 'hostClasses()',
  },
})
export class LkNativeSelectOption {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('bg-[Canvas] text-[CanvasText]', this.class()));
}

@Directive({
  selector: 'optgroup[lkNativeSelectOptGroup]',
  host: {
    'data-slot': 'native-select-optgroup',
    '[class]': 'hostClasses()',
  },
})
export class LkNativeSelectOptGroup {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('bg-[Canvas] text-[CanvasText]', this.class()));
}
