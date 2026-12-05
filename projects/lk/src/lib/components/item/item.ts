import { Component, computed, ElementRef, inject, input } from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';

/**
 * Semantic list container (`role="list"`) for `<lk-item>` rows.
 */
@Component({
  selector: 'lk-item-group',
  host: {
    '[class]': 'hostClasses()',
    role: 'list',
    'data-slot': 'item-group',
  },
  template: '<ng-content />',
})
export class LkItemGroup {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('group/item-group flex flex-col', this.class()),
  );
}

/**
 * Horizontal divider between `<lk-item>` rows.
 */
@Component({
  selector: 'lk-item-separator',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-separator',
    'data-orientation': 'horizontal',
    '[attr.role]': 'decorative() ? "none" : "separator"',
    '[attr.aria-orientation]': 'decorative() ? null : "horizontal"',
  },
  template: '',
})
export class LkItemSeparator {
  readonly decorative = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('my-0 block h-px w-full shrink-0 bg-border', this.class()),
  );
}

export const itemVariants = cva(
  'group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors duration-100 outline-2 outline-transparent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a&]:transition-colors [a&]:hover:bg-accent/50',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border-border',
        muted: 'bg-muted/50',
      },
      size: {
        default: 'gap-4 p-4',
        sm: 'gap-2.5 px-4 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ItemVariant = NonNullable<VariantProps<typeof itemVariants>['variant']>;
export type ItemSize = NonNullable<VariantProps<typeof itemVariants>['size']>;

/**
 * Flexible list/row container supporting `<lk-item>` or `<a lkItem>` for interactive items.
 */
@Component({
  selector: 'lk-item, [lkItem]',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[attr.role]': 'isNativeListItemOrLink ? null : "listitem"',
  },
  template: '<ng-content />',
})
export class LkItem {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly isNativeListItemOrLink =
    this.elementRef.nativeElement.tagName === 'A' ||
    this.elementRef.nativeElement.tagName === 'LI';

  readonly variant = input<ItemVariant>('default');
  readonly size = input<ItemSize>('default');
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(itemVariants({ variant: this.variant(), size: this.size() }), this.class()),
  );
}

export const itemMediaVariants = cva(
  'flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:translate-y-0.5 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
        image: 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type ItemMediaVariant = NonNullable<VariantProps<typeof itemMediaVariants>['variant']>;

/**
 * Leading media slot (icon, avatar, or thumbnail) inside `<lk-item>`.
 */
@Component({
  selector: 'lk-item-media',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-media',
    '[attr.data-variant]': 'variant()',
  },
  template: '<ng-content />',
})
export class LkItemMedia {
  readonly variant = input<ItemMediaVariant>('default');
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(itemMediaVariants({ variant: this.variant() }), this.class()),
  );
}

/**
 * Primary text content column inside `<lk-item>`.
 */
@Component({
  selector: 'lk-item-content',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-content',
  },
  template: '<ng-content />',
})
export class LkItemContent {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none', this.class()),
  );
}

/**
 * Title row inside `<lk-item-content>`.
 */
@Component({
  selector: 'lk-item-title',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-title',
  },
  template: '<ng-content />',
})
export class LkItemTitle {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex w-fit items-center gap-2 text-sm leading-snug font-medium', this.class()),
  );
}

/**
 * Supporting description text inside `<lk-item-content>`.
 */
@Component({
  selector: 'lk-item-description',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-description',
  },
  template: '<ng-content />',
})
export class LkItemDescription {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'line-clamp-2 block text-sm leading-normal font-normal text-balance text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      this.class(),
    ),
  );
}

/**
 * Trailing actions slot inside `<lk-item>`.
 */
@Component({
  selector: 'lk-item-actions',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-actions',
  },
  template: '<ng-content />',
})
export class LkItemActions {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex items-center gap-2', this.class()),
  );
}

/**
 * Full-width header row inside `<lk-item>`.
 */
@Component({
  selector: 'lk-item-header',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-header',
  },
  template: '<ng-content />',
})
export class LkItemHeader {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex basis-full items-center justify-between gap-2', this.class()),
  );
}

/**
 * Full-width footer row inside `<lk-item>`.
 */
@Component({
  selector: 'lk-item-footer',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'item-footer',
  },
  template: '<ng-content />',
})
export class LkItemFooter {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('flex basis-full items-center justify-between gap-2', this.class()),
  );
}
