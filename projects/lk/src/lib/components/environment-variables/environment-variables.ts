import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  Directive,
  forwardRef,
  inject,
  InjectionToken,
  input,
  model,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {
  LucideCheck,
  LucideCopy,
  LucideDynamicIcon,
  LucideEye,
  LucideEyeOff,
} from '@lucide/angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';

export interface LkEnvironmentVariablesContext {
  readonly showValues: () => boolean;
  readonly toggleShowValues: () => void;
}

export const LK_ENVIRONMENT_VARIABLES_CONTEXT = new InjectionToken<LkEnvironmentVariablesContext>(
  'LK_ENVIRONMENT_VARIABLES_CONTEXT',
);

export interface LkEnvironmentVariableItemContext {
  readonly name: () => string;
  readonly value: () => string;
}

export const LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT =
  new InjectionToken<LkEnvironmentVariableItemContext>('LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT');

/**
 * Masked `.env` key-value list with global reveal toggle and per-variable copy actions.
 */
@Component({
  selector: 'lk-environment-variables',
  providers: [
    {
      provide: LK_ENVIRONMENT_VARIABLES_CONTEXT,
      useFactory: () => inject(LkEnvironmentVariables).context,
    },
  ],
  host: {
    'data-slot': 'environment-variables',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkEnvironmentVariables {
  readonly showValues = model<boolean>(false);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'block w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground',
      this.class(),
    ),
  );

  readonly context: LkEnvironmentVariablesContext = {
    showValues: () => this.showValues(),
    toggleShowValues: () => this.showValues.update((v) => !v),
  };
}

@Directive({
  selector: 'lk-environment-variables-header, [lkEnvironmentVariablesHeader]',
  host: {
    'data-slot': 'environment-variables-header',
    '[class]': 'hostClass()',
  },
})
export class LkEnvironmentVariablesHeader {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-environment-variables-title, [lkEnvironmentVariablesTitle]',
  host: {
    'data-slot': 'environment-variables-title',
    '[class]': 'hostClass()',
  },
})
export class LkEnvironmentVariablesTitle {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('text-xs font-semibold uppercase tracking-wide text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'button[lkEnvironmentVariablesToggle], lk-environment-variables-toggle',
  imports: [LucideDynamicIcon],
  host: {
    'data-slot': 'environment-variables-toggle',
    type: 'button',
    '[attr.aria-pressed]': 'ctx.showValues()',
    '[class]': 'hostClass()',
    '(click)': 'ctx.toggleShowValues()',
  },
  template: `
    <svg [lucideIcon]="ctx.showValues() ? EyeOffIcon : EyeIcon" class="size-3.5" aria-hidden="true" />
    <span>{{ ctx.showValues() ? 'Hide values' : 'Reveal values' }}</span>
  `,
})
export class LkEnvironmentVariablesToggle {
  protected readonly ctx = inject(LK_ENVIRONMENT_VARIABLES_CONTEXT);
  protected readonly EyeIcon = LucideEye;
  protected readonly EyeOffIcon = LucideEyeOff;

  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'xs' }), 'gap-1.5', this.class()),
  );
}

@Directive({
  selector: 'lk-environment-variables-content, [lkEnvironmentVariablesContent]',
  host: {
    'data-slot': 'environment-variables-content',
    '[class]': 'hostClass()',
  },
})
export class LkEnvironmentVariablesContent {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block divide-y divide-border', this.class()));
}

@Component({
  selector: 'lk-environment-variable',
  imports: [
    forwardRef(() => LkEnvironmentVariableName),
    forwardRef(() => LkEnvironmentVariableValue),
    forwardRef(() => LkEnvironmentVariableCopyButton),
  ],
  providers: [
    {
      provide: LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT,
      useFactory: () => inject(LkEnvironmentVariable).itemContext,
    },
  ],
  host: {
    'data-slot': 'environment-variable',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content>
      <lk-environment-variable-name />
      <div class="flex min-w-0 items-center gap-2">
        <lk-environment-variable-value />
        <lk-environment-variable-copy-button />
      </div>
    </ng-content>
  `,
})
export class LkEnvironmentVariable {
  readonly name = input.required<string>();
  readonly value = input.required<string>();
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-xs',
      this.class(),
    ),
  );

  readonly itemContext: LkEnvironmentVariableItemContext = {
    name: () => this.name(),
    value: () => this.value(),
  };
}

@Component({
  selector: 'lk-environment-variable-name',
  host: {
    'data-slot': 'environment-variable-name',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ itemCtx.name() }}</ng-content>`,
})
export class LkEnvironmentVariableName {
  protected readonly itemCtx = inject(LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('font-semibold text-foreground', this.class()),
  );
}

@Component({
  selector: 'lk-environment-variable-value',
  host: {
    'data-slot': 'environment-variable-value',
    '[class]': 'hostClass()',
  },
  template: `{{ displayValue() }}`,
})
export class LkEnvironmentVariableValue {
  protected readonly rootCtx = inject(LK_ENVIRONMENT_VARIABLES_CONTEXT);
  protected readonly itemCtx = inject(LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT);

  readonly class = input<string>('');

  protected readonly displayValue = computed(() => {
    const val = this.itemCtx.value();
    if (this.rootCtx.showValues()) return val;
    return '•'.repeat(Math.min(16, Math.max(8, val.length)));
  });

  protected readonly hostClass = computed(() =>
    cn('max-w-[260px] truncate text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'button[lkEnvironmentVariableCopyButton], lk-environment-variable-copy-button',
  imports: [LucideDynamicIcon],
  host: {
    'data-slot': 'environment-variable-copy-button',
    type: 'button',
    '[attr.aria-label]': 'copied() ? "Copied " + itemCtx.name() : "Copy " + itemCtx.name()',
    '[class]': 'hostClass()',
    '(click)': 'copy()',
  },
  template: `<svg [lucideIcon]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkEnvironmentVariableCopyButton {
  protected readonly itemCtx = inject(LK_ENVIRONMENT_VARIABLE_ITEM_CONTEXT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly CopyIcon = LucideCopy;
  protected readonly CheckIcon = LucideCheck;

  readonly copyFormat = input<'value' | 'env'>('value');
  readonly class = input<string>('');
  readonly copied = signal(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), this.class()),
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.timer !== null) clearTimeout(this.timer);
    });
  }

  protected async copy(): Promise<void> {
    if (!this.isBrowser) return;
    const text =
      this.copyFormat() === 'env'
        ? `${this.itemCtx.name()}=${this.itemCtx.value()}`
        : this.itemCtx.value();
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // ignore
    }
    this.copied.set(true);
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(false);
      this.timer = null;
    }, 2000);
  }
}
