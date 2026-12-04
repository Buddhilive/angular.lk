import { Component, computed, Directive, input } from '@angular/core';
import { cn } from '../../utils/cn';

/**
 * Displays a keyboard shortcut key using native `<kbd>` semantics.
 */
@Directive({
  selector: 'kbd[lkKbd]',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'kbd',
  },
})
export class LkKbd {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3 [[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10",
      this.class(),
    ),
  );
}

/**
 * Groups multiple `<kbd lkKbd>` elements together.
 */
@Component({
  selector: 'lk-kbd-group, [lkKbdGroup]',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'kbd-group',
  },
  template: '<ng-content />',
})
export class LkKbdGroup {
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn('inline-flex items-center gap-1', this.class()),
  );
}
