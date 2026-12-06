import { isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  Directive,
  inject,
  InjectionToken,
  input,
  model,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {
  AlertTriangleIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  LucideAngularModule,
} from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import {
  LK_COLLAPSIBLE,
  LkCollapsibleContent,
} from '../collapsible';

export interface StackTraceFrame {
  readonly raw: string;
  readonly fnName?: string;
  readonly filePath?: string;
  readonly lineNumber?: number;
  readonly columnNumber?: number;
  readonly isInternal: boolean;
}

export interface ParsedStackTrace {
  readonly errorType: string;
  readonly errorMessage: string;
  readonly frames: readonly StackTraceFrame[];
}

export function parseStackTrace(trace: string): ParsedStackTrace {
  const lines = trace
    .split('\n')
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);

  if (lines.length === 0) {
    return { errorType: 'Error', errorMessage: '', frames: [] };
  }

  const first = lines[0] ?? 'Error';
  const colonIdx = first.indexOf(':');
  const errorType = colonIdx > 0 ? first.slice(0, colonIdx).trim() : 'Error';
  const errorMessage = colonIdx > 0 ? first.slice(colonIdx + 1).trim() : first;

  const frameRegex = /^\s*at\s+(?:(.+?)\s+\((.+?):(\d+):(\d+)\)|(.+?):(\d+):(\d+))/;
  const frames: StackTraceFrame[] = [];

  for (const line of lines.slice(1)) {
    const match = line.match(frameRegex);
    if (!match) {
      frames.push({
        raw: line.trim(),
        isInternal: line.includes('node_modules') || line.includes('node:internal'),
      });
      continue;
    }

    const fnName = match[1]?.trim();
    const filePath = (match[2] ?? match[5])?.trim();
    const lineNumber = Number.parseInt(match[3] ?? match[6] ?? '0', 10) || undefined;
    const columnNumber = Number.parseInt(match[4] ?? match[7] ?? '0', 10) || undefined;
    const isInternal = Boolean(
      filePath &&
        (filePath.includes('node_modules') ||
          filePath.startsWith('node:') ||
          filePath.includes('<anonymous>')),
    );

    frames.push({
      raw: line.trim(),
      fnName,
      filePath,
      lineNumber,
      columnNumber,
      isInternal,
    });
  }

  return { errorType, errorMessage, frames };
}

export interface LkStackTraceContext {
  readonly trace: () => string;
  readonly parsed: () => ParsedStackTrace;
  readonly open: () => boolean;
  readonly showInternalFrames: () => boolean;
  readonly toggleInternalFrames: () => void;
  readonly emitFileClick: (path: string, line?: number, col?: number) => void;
}

export const LK_STACK_TRACE_CONTEXT = new InjectionToken<LkStackTraceContext>(
  'LK_STACK_TRACE_CONTEXT',
);

/**
 * Interactive collapsible error stack trace viewer with internal frame dimming and clickable file paths.
 */
@Component({
  selector: 'lk-stack-trace',
  providers: [
    { provide: LK_COLLAPSIBLE, useExisting: LkStackTrace },
    {
      provide: LK_STACK_TRACE_CONTEXT,
      useFactory: () => inject(LkStackTrace).context,
    },
  ],
  host: {
    'data-slot': 'stack-trace',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkStackTrace {
  readonly trace = input.required<string>();
  readonly open = model<boolean>(true);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly showInternalFrames = model<boolean>(false);
  readonly class = input<string>('');

  readonly fileClick = output<{ filePath: string; lineNumber?: number; columnNumber?: number }>();

  readonly parsed = computed(() => parseStackTrace(this.trace()));

  protected readonly hostClass = computed(() =>
    cn(
      'block w-full overflow-hidden rounded-lg border border-border bg-background font-mono text-xs',
      this.class(),
    ),
  );

  readonly context: LkStackTraceContext = {
    trace: () => this.trace(),
    parsed: () => this.parsed(),
    open: () => this.open(),
    showInternalFrames: () => this.showInternalFrames(),
    toggleInternalFrames: () => this.showInternalFrames.update((v) => !v),
    emitFileClick: (filePath, lineNumber, columnNumber) =>
      this.fileClick.emit({ filePath, lineNumber, columnNumber }),
  };

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((prev) => !prev);
  }
}

@Directive({
  selector: 'lk-stack-trace-header, [lkStackTraceHeader]',
  host: {
    'data-slot': 'stack-trace-header',
    '[class]': 'hostClass()',
  },
})
export class LkStackTraceHeader {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'flex items-center justify-between gap-3 bg-muted/50 px-3.5 py-2.5',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-stack-trace-error',
  imports: [LucideAngularModule],
  template: `
    <button
      type="button"
      class="flex min-w-0 flex-1 items-center gap-2 text-left"
      [attr.aria-expanded]="collapsible.open()"
      [attr.data-state]="collapsible.open() ? 'open' : 'closed'"
      (click)="collapsible.toggle()"
    >
      <lucide-icon [img]="AlertTriangleIcon" class="size-4 shrink-0 text-destructive" aria-hidden="true" />
      <div class="flex min-w-0 flex-1 flex-wrap items-baseline gap-1.5">
        <ng-content />
      </div>
    </button>
  `,
})
export class LkStackTraceError {
  protected readonly collapsible = inject(LK_COLLAPSIBLE);
  protected readonly AlertTriangleIcon = AlertTriangleIcon;
}

@Component({
  selector: 'lk-stack-trace-error-type',
  host: {
    'data-slot': 'stack-trace-error-type',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx.parsed().errorType }}</ng-content>`,
})
export class LkStackTraceErrorType {
  protected readonly ctx = inject(LK_STACK_TRACE_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('font-semibold text-destructive', this.class()),
  );
}

@Component({
  selector: 'lk-stack-trace-error-message',
  host: {
    'data-slot': 'stack-trace-error-message',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx.parsed().errorMessage }}</ng-content>`,
})
export class LkStackTraceErrorMessage {
  protected readonly ctx = inject(LK_STACK_TRACE_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('text-foreground', this.class()));
}

@Directive({
  selector: 'lk-stack-trace-actions, [lkStackTraceActions]',
  host: {
    'data-slot': 'stack-trace-actions',
    '[class]': 'hostClass()',
  },
})
export class LkStackTraceActions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('flex shrink-0 items-center gap-1', this.class()));
}

@Component({
  selector: 'button[lkStackTraceCopyButton], lk-stack-trace-copy-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'stack-trace-copy-button',
    type: 'button',
    '[attr.aria-label]': 'copied() ? "Copied stack trace" : "Copy stack trace"',
    '[class]': 'hostClass()',
    '(click)': 'copy()',
  },
  template: `<lucide-icon [img]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkStackTraceCopyButton {
  protected readonly ctx = inject(LK_STACK_TRACE_CONTEXT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly CopyIcon = CopyIcon;
  protected readonly CheckIcon = CheckIcon;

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
    try {
      await navigator.clipboard?.writeText(this.ctx.trace());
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

@Component({
  selector: 'button[lkStackTraceExpandButton], lk-stack-trace-expand-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'stack-trace-expand-button',
    type: 'button',
    '[attr.aria-expanded]': 'ctx.open()',
    'aria-label': 'Toggle stack frames',
    '[class]': 'hostClass()',
    '(click)': 'collapsible.toggle()',
  },
  template: `
    <lucide-icon
      [img]="ChevronDownIcon"
      class="size-3.5 transition-transform duration-200"
      [class.rotate-180]="ctx.open()"
      aria-hidden="true"
    />
  `,
})
export class LkStackTraceExpandButton {
  protected readonly ctx = inject(LK_STACK_TRACE_CONTEXT);
  protected readonly collapsible = inject(LK_COLLAPSIBLE);
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), this.class()),
  );
}

@Component({
  selector: 'lk-stack-trace-content',
  imports: [LkCollapsibleContent],
  template: `
    <lk-collapsible-content>
      <div [class]="contentClass()">
        <ng-content />
      </div>
    </lk-collapsible-content>
  `,
})
export class LkStackTraceContent {
  readonly class = input<string>('');
  protected readonly contentClass = computed(() =>
    cn('max-h-60 overflow-y-auto border-t border-border bg-muted/20', this.class()),
  );
}

@Component({
  selector: 'lk-stack-trace-frames',
  host: {
    'data-slot': 'stack-trace-frames',
    '[class]': 'hostClass()',
  },
  template: `
    @for (frame of visibleFrames(); track $index) {
      <div
        class="flex flex-wrap items-center gap-1 rounded-xs px-2 py-1"
        [class.text-muted-foreground]="frame.isInternal"
        [class.opacity-65]="frame.isInternal"
      >
        <span class="text-muted-foreground">at</span>
        @if (frame.fnName) {
          <span class="font-medium text-foreground">{{ frame.fnName }}</span>
        }
        @if (frame.filePath) {
          <button
            type="button"
            class="underline decoration-border underline-offset-2 hover:text-primary"
            (click)="ctx.emitFileClick(frame.filePath!, frame.lineNumber, frame.columnNumber)"
          >
            {{ frame.filePath }}{{ frame.lineNumber ? ':' + frame.lineNumber : '' }}{{ frame.columnNumber ? ':' + frame.columnNumber : '' }}
          </button>
        } @else {
          <span>{{ frame.raw }}</span>
        }
      </div>
    } @empty {
      <div class="px-2 py-1 text-muted-foreground">No stack frames available.</div>
    }
    @if (hiddenInternalCount() > 0) {
      <button
        type="button"
        class="mt-1 px-2 py-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
        (click)="ctx.toggleInternalFrames()"
      >
        {{
          ctx.showInternalFrames()
            ? 'Hide internal frames'
            : 'Show ' + hiddenInternalCount() + ' internal frames'
        }}
      </button>
    }
  `,
})
export class LkStackTraceFrames {
  protected readonly ctx = inject(LK_STACK_TRACE_CONTEXT);
  readonly showInternalFrames = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('block space-y-1 p-3', this.class()));

  protected readonly hiddenInternalCount = computed(
    () => this.ctx.parsed().frames.filter((f) => f.isInternal).length,
  );

  protected readonly visibleFrames = computed(() => {
    const show = this.showInternalFrames() || this.ctx.showInternalFrames();
    return this.ctx.parsed().frames.filter((f) => show || !f.isInternal);
  });
}
