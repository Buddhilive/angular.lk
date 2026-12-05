import { computed, Directive, input } from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';

export const markerVariants = cva(
  "group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: '',
        separator:
          'before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border',
        border: 'border-b border-border pb-2',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type MarkerVariant = NonNullable<VariantProps<typeof markerVariants>['variant']>;

/**
 * Inline or separator timeline marker for chat status notices and day dividers.
 */
@Directive({
  selector: 'lk-marker, [lkMarker]',
  host: {
    'data-slot': 'marker',
    '[attr.data-variant]': 'variant()',
    '[class]': 'hostClass()',
  },
})
export class LkMarker {
  readonly variant = input<MarkerVariant>('default');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(markerVariants({ variant: this.variant(), className: this.class() })),
  );
}

/**
 * Decorative icon slot inside `LkMarker` hidden from screen readers.
 */
@Directive({
  selector: 'lk-marker-icon, [lkMarkerIcon]',
  host: {
    'data-slot': 'marker-icon',
    'aria-hidden': 'true',
    '[class]': 'hostClass()',
  },
})
export class LkMarkerIcon {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", this.class()),
  );
}

/**
 * Text and inline link content slot inside `LkMarker`.
 */
@Directive({
  selector: 'lk-marker-content, [lkMarkerContent]',
  host: {
    'data-slot': 'marker-content',
    '[class]': 'hostClass()',
  },
})
export class LkMarkerContent {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      this.class(),
    ),
  );
}
