import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  InjectionToken,
  input,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { LucideCheck, LucideCopy, LucideDynamicIcon } from '@lucide/angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import {
  inputGroupButtonVariants,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkInputGroupText,
} from '../input-group';

export interface LkSnippetContext {
  readonly code: () => string;
}

export const LK_SNIPPET_CONTEXT = new InjectionToken<LkSnippetContext>('LK_SNIPPET_CONTEXT');

/**
 * Single-line command or install snippet bar with prefix addon and one-click copy.
 */
@Component({
  selector: 'lk-snippet',
  imports: [LkInputGroup],
  providers: [
    {
      provide: LK_SNIPPET_CONTEXT,
      useFactory: () => {
        const host = inject(LkSnippet);
        return { code: () => host.code() } satisfies LkSnippetContext;
      },
    },
  ],
  host: {
    'data-slot': 'snippet',
    '[class]': 'hostClass()',
  },
  template: `
    <lk-input-group class="bg-card font-mono">
      <ng-content />
    </lk-input-group>
  `,
})
export class LkSnippet {
  readonly code = input.required<string>();
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block w-full', this.class()));
}

@Directive({
  selector: 'lk-snippet-addon, [lkSnippetAddon]',
  hostDirectives: [
    {
      directive: LkInputGroupAddon,
      inputs: ['align'],
    },
  ],
  host: {
    'data-slot': 'snippet-addon',
  },
})
export class LkSnippetAddon {}

@Directive({
  selector: 'lk-snippet-text, span[lkSnippetText]',
  hostDirectives: [LkInputGroupText],
  host: {
    'data-slot': 'snippet-text',
    '[class]': 'hostClass()',
  },
})
export class LkSnippetText {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('font-mono text-xs', this.class()));
}

@Component({
  selector: 'lk-snippet-input',
  imports: [LkInputGroupInput],
  template: `
    <input
      lkInputGroupInput
      readonly
      aria-label="Command snippet"
      class="font-mono text-xs"
      [value]="ctx.code()"
    />
  `,
})
export class LkSnippetInput {
  protected readonly ctx = inject(LK_SNIPPET_CONTEXT);
}

@Component({
  selector: 'button[lkSnippetCopyButton], lk-snippet-copy-button',
  imports: [LucideDynamicIcon],
  host: {
    'data-slot': 'snippet-copy-button',
    'data-size': 'icon-xs',
    '[attr.type]': 'isNativeButton ? "button" : null',
    '[attr.role]': 'isNativeButton ? null : "button"',
    '[attr.tabindex]': 'isNativeButton ? null : "0"',
    '[attr.aria-label]': 'copied() ? "Copied" : "Copy snippet"',
    '[class]': 'hostClass()',
    '(click)': 'copy()',
    '(keydown.enter)': 'copy()',
    '(keydown.space)': 'onSpace($event)',
  },
  template: `<svg [lucideIcon]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkSnippetCopyButton {
  protected readonly ctx = inject(LK_SNIPPET_CONTEXT);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isNativeButton = this.el.nativeElement.tagName === 'BUTTON';
  protected readonly CopyIcon = LucideCopy;
  protected readonly CheckIcon = LucideCheck;

  readonly timeout = input<number>(2000);
  readonly class = input<string>('');
  readonly copied = signal(false);
  readonly copiedChange = output<boolean>();

  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: 'ghost', size: 'default' }),
      inputGroupButtonVariants({ size: 'icon-xs' }),
      'mr-1.5',
      this.class(),
    ),
  );

  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.timer !== null) clearTimeout(this.timer);
    });
  }

  protected onSpace(event: Event): void {
    if (!this.isNativeButton) {
      event.preventDefault();
      void this.copy();
    }
  }

  protected async copy(): Promise<void> {
    const code = this.ctx.code();
    if (!this.isBrowser || !code) return;
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard may be unavailable
    }
    this.copied.set(true);
    this.copiedChange.emit(true);
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(false);
      this.copiedChange.emit(false);
      this.timer = null;
    }, this.timeout());
  }
}
