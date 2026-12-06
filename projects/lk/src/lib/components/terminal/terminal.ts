import { isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  output,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { CheckIcon, CopyIcon, LucideAngularModule, TerminalIcon, Trash2Icon } from 'lucide-angular';
import { parseAnsiSegments, stripAnsi } from '../../utils/ansi';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button';
import { LkShimmer } from '../shimmer';

export interface LkTerminalContext {
  readonly output: () => string;
  readonly isStreaming: () => boolean;
  readonly autoScroll: () => boolean;
  readonly clear: () => void;
}

export const LK_TERMINAL_CONTEXT = new InjectionToken<LkTerminalContext>('LK_TERMINAL_CONTEXT');

/**
 * CLI output terminal surface with safe ANSI color rendering, auto-scroll, and streaming cursor.
 */
@Component({
  selector: 'lk-terminal',
  providers: [
    {
      provide: LK_TERMINAL_CONTEXT,
      useFactory: () => inject(LkTerminal).context,
    },
  ],
  host: {
    'data-slot': 'terminal',
    '[attr.data-streaming]': 'isStreaming() ? "true" : null',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkTerminal {
  readonly output = input<string>('');
  readonly isStreaming = input(false, { transform: booleanAttribute });
  readonly autoScroll = input(true, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly cleared = output<void>();

  protected readonly hostClass = computed(() =>
    cn(
      'flex w-full flex-col overflow-hidden rounded-lg border border-border bg-zinc-950 text-zinc-100',
      this.class(),
    ),
  );

  readonly context: LkTerminalContext = {
    output: () => this.output(),
    isStreaming: () => this.isStreaming(),
    autoScroll: () => this.autoScroll(),
    clear: () => this.cleared.emit(),
  };
}

@Directive({
  selector: 'lk-terminal-header, [lkTerminalHeader]',
  host: {
    'data-slot': 'terminal-header',
    '[class]': 'hostClass()',
  },
})
export class LkTerminalHeader {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/70 px-4 py-2.5 text-xs',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-terminal-title',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'terminal-title',
    '[class]': 'hostClass()',
  },
  template: `
    <lucide-icon [img]="TerminalIcon" class="size-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
    <span class="truncate font-mono"><ng-content>Terminal</ng-content></span>
  `,
})
export class LkTerminalTitle {
  protected readonly TerminalIcon = TerminalIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex min-w-0 items-center gap-2 text-xs font-medium text-zinc-300', this.class()),
  );
}

@Component({
  selector: 'lk-terminal-status',
  imports: [LkShimmer],
  host: {
    'data-slot': 'terminal-status',
    '[class]': 'hostClass()',
  },
  template: `
    @if (ctx.isStreaming()) {
      <lk-shimmer class="text-xs text-zinc-400">
        <ng-content>Running...</ng-content>
      </lk-shimmer>
    }
  `,
})
export class LkTerminalStatus {
  protected readonly ctx = inject(LK_TERMINAL_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('flex items-center text-xs', this.class()));
}

@Directive({
  selector: 'lk-terminal-actions, [lkTerminalActions]',
  host: {
    'data-slot': 'terminal-actions',
    '[class]': 'hostClass()',
  },
})
export class LkTerminalActions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('flex items-center gap-1', this.class()));
}

@Component({
  selector: 'button[lkTerminalCopyButton], lk-terminal-copy-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'terminal-copy-button',
    type: 'button',
    '[attr.aria-label]': 'copied() ? "Copied" : "Copy terminal output"',
    '[class]': 'hostClass()',
    '(click)': 'copy()',
  },
  template: `
    <lucide-icon [img]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />
  `,
})
export class LkTerminalCopyButton {
  private readonly ctx = inject(LK_TERMINAL_CONTEXT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly CopyIcon = CopyIcon;
  protected readonly CheckIcon = CheckIcon;

  readonly variant = input<ButtonVariant>('ghost');
  readonly size = input<ButtonSize>('icon-xs');
  readonly class = input<string>('');
  readonly copied = signal(false);

  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100',
      this.class(),
    ),
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.timer !== null) clearTimeout(this.timer);
    });
  }

  protected async copy(): Promise<void> {
    const plain = stripAnsi(this.ctx.output());
    if (!this.isBrowser || !plain) return;
    try {
      await navigator.clipboard?.writeText(plain);
    } catch {
      // Clipboard may be unavailable
    }
    this.copied.set(true);
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(false);
      this.timer = null;
    }, 2000);
  }
}

@Component({
  selector: 'button[lkTerminalClearButton], lk-terminal-clear-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'terminal-clear-button',
    type: 'button',
    'aria-label': 'Clear terminal',
    '[class]': 'hostClass()',
    '(click)': 'ctx.clear()',
  },
  template: `<lucide-icon [img]="Trash2Icon" class="size-3.5" aria-hidden="true" />`,
})
export class LkTerminalClearButton {
  protected readonly ctx = inject(LK_TERMINAL_CONTEXT);
  protected readonly Trash2Icon = Trash2Icon;
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: 'ghost', size: 'icon-xs' }),
      'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-terminal-content',
  host: {
    'data-slot': 'terminal-content',
    '[class]': 'hostClass()',
  },
  template: `
    <div #scrollEl class="max-h-96 overflow-auto p-4 font-mono text-xs leading-relaxed">
      <pre class="m-0 whitespace-pre-wrap break-words">@for (seg of segments(); track $index) {<span [class]="seg.className">{{ seg.text }}</span>}@if (ctx.isStreaming()) {<span class="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-zinc-200 align-middle" aria-hidden="true"></span>}</pre>
      <ng-content />
    </div>
  `,
})
export class LkTerminalContent {
  protected readonly ctx = inject(LK_TERMINAL_CONTEXT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly scrollEl = viewChild<ElementRef<HTMLElement>>('scrollEl');
  readonly class = input<string>('');

  protected readonly segments = computed(() => parseAnsiSegments(this.ctx.output()));
  protected readonly hostClass = computed(() => cn('block w-full', this.class()));

  constructor() {
    effect(() => {
      this.ctx.output();
      const auto = this.ctx.autoScroll();
      const el = this.scrollEl()?.nativeElement;
      if (this.isBrowser && auto && el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }
}
