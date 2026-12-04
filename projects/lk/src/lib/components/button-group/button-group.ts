import { Component, computed, input } from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';
import type { SeparatorOrientation } from '../separator';

export const buttonGroupVariants = cva(
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
        vertical:
          'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
);

export type ButtonGroupOrientation = NonNullable<
  VariantProps<typeof buttonGroupVariants>['orientation']
>;

/**
 * Groups related buttons or controls with collapsed inner borders and `role="group"`.
 */
@Component({
  selector: 'lk-button-group',
  host: {
    '[class]': 'hostClasses()',
    role: 'group',
    'data-slot': 'button-group',
    '[attr.data-orientation]': 'orientation()',
  },
  template: '<ng-content />',
})
export class LkButtonGroup {
  readonly orientation = input<ButtonGroupOrientation>('horizontal');
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(buttonGroupVariants({ orientation: this.orientation() }), this.class()),
  );
}

/**
 * Static text or addon slot inside a `<lk-button-group>`.
 */
@Component({
  selector: 'lk-button-group-text, [lkButtonGroupText]',
  host: {
    '[class]': 'hostClasses()',
  },
  template: '<ng-content />',
})
export class LkButtonGroupText {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      "flex items-center gap-2 rounded-md border bg-muted px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}

/**
 * Visual separator between buttons inside a `<lk-button-group>`.
 */
@Component({
  selector: 'lk-button-group-separator',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'button-group-separator',
    '[attr.data-orientation]': 'orientation()',
    '[attr.role]': 'decorative() ? "none" : "separator"',
    '[attr.aria-orientation]': 'decorative() ? null : orientation()',
  },
  template: '',
})
export class LkButtonGroupSeparator {
  readonly orientation = input<SeparatorOrientation>('vertical');
  readonly decorative = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'relative block shrink-0 m-0! self-stretch bg-input data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-px',
      this.class(),
    ),
  );
}
