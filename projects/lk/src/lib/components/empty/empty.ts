import { Component, computed, input } from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';

export const emptyMediaVariants = cva(
  'mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type EmptyMediaVariant = NonNullable<VariantProps<typeof emptyMediaVariants>['variant']>;

/**
 * Root container for empty-state layouts.
 */
@Component({
  selector: 'lk-empty',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty',
  },
  template: '<ng-content />',
})
export class LkEmpty {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12',
      this.class(),
    ),
  );
}

/**
 * Header group for empty-state media, title, and description.
 */
@Component({
  selector: 'lk-empty-header',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty-header',
  },
  template: '<ng-content />',
})
export class LkEmptyHeader {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex max-w-sm flex-col items-center gap-2 text-center', this.class()),
  );
}

/**
 * Icon or illustration slot inside `<lk-empty-header>`.
 */
@Component({
  selector: 'lk-empty-media',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty-icon',
    '[attr.data-variant]': 'variant()',
  },
  template: '<ng-content />',
})
export class LkEmptyMedia {
  readonly variant = input<EmptyMediaVariant>('default');
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(emptyMediaVariants({ variant: this.variant() }), this.class()),
  );
}

/**
 * Title slot for an empty state.
 */
@Component({
  selector: 'lk-empty-title',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty-title',
  },
  template: '<ng-content />',
})
export class LkEmptyTitle {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('block text-lg font-medium tracking-tight', this.class()),
  );
}

/**
 * Description slot for an empty state.
 */
@Component({
  selector: 'lk-empty-description',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty-description',
  },
  template: '<ng-content />',
})
export class LkEmptyDescription {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'block text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class(),
    ),
  );
}

/**
 * Action/body slot for an empty state.
 */
@Component({
  selector: 'lk-empty-content',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'empty-content',
  },
  template: '<ng-content />',
})
export class LkEmptyContent {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance', this.class()),
  );
}
