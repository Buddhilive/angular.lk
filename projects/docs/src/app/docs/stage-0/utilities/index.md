---
keyword: UtilitiesPage
---

`lk` exports `cn()` (`clsx` + `tailwind-merge`) alongside `cva` and `VariantProps` from `class-variance-authority` so components can merge base styles, variant classes, and consumer host classes without Tailwind utility conflicts.

## Usage

```ts
import { Component, computed, input } from '@angular/core';
import { cn, cva, type VariantProps } from 'lk';

const badgeVariants = cva('inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium', {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

@Component({
  selector: 'app-badge',
  host: { '[class]': 'hostClasses()' },
  template: `<ng-content />`,
})
export class Badge {
  readonly variant = input<BadgeVariant>('default');
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(badgeVariants({ variant: this.variant() }), this.class()),
  );
}
```
