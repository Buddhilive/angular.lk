---
keyword: UtilitiesPage
---

`@buddhilive/lk` exports `cn()` (`clsx` + `tailwind-merge`), `cva`, and `VariantProps` so components can compose conditional Tailwind CSS v4 utility classes on `host` bindings without class conflicts.

## `cn()` Class Merging

```ts
import { cn } from '@buddhilive/lk';

// Combines conditional objects/arrays and resolves Tailwind conflicts
const classes = cn(
  'inline-flex items-center px-3 py-2 text-sm',
  isDisabled && 'opacity-50 pointer-events-none',
  'px-6', // overrides px-3 cleanly
);
```

## `cva` Variants & Host Overrides

Use `cva` with Angular 22 signal `input()` and `computed()` host bindings so consumers can override default styles via `[class]`:

```ts
import { computed, Directive, input } from '@angular/core';
import { cn, cva, type VariantProps } from '@buddhilive/lk';

export const pillVariants = cva('inline-flex items-center rounded-md text-xs font-medium', {
  variants: {
    tone: {
      default: 'bg-primary text-primary-foreground',
      muted: 'bg-muted text-muted-foreground',
    },
  },
  defaultVariants: {
    tone: 'default',
  },
});

export type PillTone = NonNullable<VariantProps<typeof pillVariants>['tone']>;

@Directive({
  selector: '[appPill]',
  host: { '[class]': 'hostClasses()' },
})
export class AppPill {
  readonly tone = input<PillTone>('default');
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(pillVariants({ tone: this.tone() }), this.class()),
  );
}
```
