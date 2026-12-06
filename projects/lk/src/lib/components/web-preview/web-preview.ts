import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  Directive,
  effect,
  inject,
  InjectionToken,
  input,
  model,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  LucideAngularModule,
  RefreshCwIcon,
  TerminalIcon,
  Trash2Icon,
} from 'lucide-angular';
import { isSafeUrl } from '../../services/ai-markdown.service';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import { LkTooltip, LkTooltipContent, LkTooltipTrigger } from '../tooltip';

export interface WebPreviewLogEntry {
  readonly level: 'log' | 'warn' | 'error';
  readonly message: string;
  readonly timestamp?: string;
}

export interface LkWebPreviewContext {
  readonly url: () => string;
  readonly setUrl: (nextUrl: string) => void;
  readonly consoleOpen: () => boolean;
  readonly toggleConsole: () => void;
  readonly reloadNonce: () => number;
  readonly reload: () => void;
}

export const LK_WEB_PREVIEW_CONTEXT = new InjectionToken<LkWebPreviewContext>(
  'LK_WEB_PREVIEW_CONTEXT',
);

/**
 * Sandboxed web application preview frame with interactive URL bar and console log drawer.
 */
@Component({
  selector: 'lk-web-preview',
  providers: [
    {
      provide: LK_WEB_PREVIEW_CONTEXT,
      useFactory: () => inject(LkWebPreview).context,
    },
  ],
  host: {
    'data-slot': 'web-preview',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkWebPreview {
  readonly defaultUrl = input<string>('');
  readonly url = model<string>('');
  readonly consoleOpen = model<boolean>(false);
  readonly class = input<string>('');

  readonly reloadNonce = signal(0);

  constructor() {
    effect(() => {
      const def = this.defaultUrl();
      if (def && !this.url()) {
        this.url.set(def);
      }
    });
  }

  protected readonly hostClass = computed(() =>
    cn(
      'flex size-full flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground',
      this.class(),
    ),
  );

  readonly context: LkWebPreviewContext = {
    url: () => this.url() || this.defaultUrl(),
    setUrl: (nextUrl: string) => {
      this.url.set(nextUrl);
    },
    consoleOpen: () => this.consoleOpen(),
    toggleConsole: () => this.consoleOpen.update((v) => !v),
    reloadNonce: () => this.reloadNonce(),
    reload: () => this.reloadNonce.update((n) => n + 1),
  };
}

@Directive({
  selector: 'lk-web-preview-navigation, [lkWebPreviewNavigation]',
  host: {
    'data-slot': 'web-preview-navigation',
    '[class]': 'hostClass()',
  },
})
export class LkWebPreviewNavigation {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex items-center gap-1.5 border-b border-border bg-muted/40 p-2', this.class()),
  );
}

@Component({
  selector: 'button[lkWebPreviewNavigationButton], lk-web-preview-navigation-button',
  imports: [NgTemplateOutlet, LkTooltip, LkTooltipTrigger, LkTooltipContent],
  host: {
    'data-slot': 'web-preview-navigation-button',
    type: 'button',
    '[attr.aria-label]': 'tooltip() || null',
    '[attr.disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-template #iconContent>
      <ng-content />
    </ng-template>
    @if (tooltip()) {
      <lk-tooltip>
        <span lkTooltipTrigger class="inline-flex size-full items-center justify-center">
          <ng-container *ngTemplateOutlet="iconContent" />
        </span>
        <lk-tooltip-content>{{ tooltip() }}</lk-tooltip-content>
      </lk-tooltip>
    } @else {
      <ng-container *ngTemplateOutlet="iconContent" />
    }
  `,
})
export class LkWebPreviewNavigationButton {
  readonly tooltip = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
      'size-8 shrink-0 text-muted-foreground hover:text-foreground',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-web-preview-url',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'web-preview-url',
    '[class]': 'hostClass()',
  },
  template: `
    <input
      type="url"
      class="h-8 w-full flex-1 rounded-md border border-input bg-background px-2.5 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
      aria-label="Preview URL"
      [placeholder]="placeholder()"
      [value]="draftUrl()"
      (input)="onInput($event)"
      (keydown.enter)="commitUrl()"
    />
    @if (showRefresh()) {
      <button
        type="button"
        class="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"
        aria-label="Reload preview"
        (click)="ctx.reload()"
      >
        <lucide-icon [img]="RefreshCwIcon" class="size-3.5" aria-hidden="true" />
      </button>
    }
    @if (safeExternalUrl(); as extUrl) {
      <a
        [href]="extUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"
        aria-label="Open preview in new tab"
      >
        <lucide-icon [img]="ExternalLinkIcon" class="size-3.5" aria-hidden="true" />
      </a>
    }
  `,
})
export class LkWebPreviewUrl {
  protected readonly ctx = inject(LK_WEB_PREVIEW_CONTEXT);
  protected readonly RefreshCwIcon = RefreshCwIcon;
  protected readonly ExternalLinkIcon = ExternalLinkIcon;

  readonly placeholder = input<string>('https://example.com');
  readonly showRefresh = input<boolean>(true);
  readonly class = input<string>('');

  protected readonly draftUrl = signal('');

  constructor() {
    effect(() => {
      this.draftUrl.set(this.ctx.url());
    });
  }

  protected readonly hostClass = computed(() =>
    cn('flex min-w-0 flex-1 items-center gap-1', this.class()),
  );

  protected readonly safeExternalUrl = computed(() => {
    const u = this.ctx.url().trim();
    return u && isSafeUrl(u) && (u.startsWith('http://') || u.startsWith('https://')) ? u : null;
  });

  protected onInput(event: Event): void {
    this.draftUrl.set((event.target as HTMLInputElement).value);
  }

  protected commitUrl(): void {
    const next = this.draftUrl().trim();
    if (!next || isSafeUrl(next)) {
      this.ctx.setUrl(next);
    }
  }
}

@Component({
  selector: 'lk-web-preview-body',
  host: {
    'data-slot': 'web-preview-body',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="relative flex-1 overflow-hidden bg-background">
      @if (trustedUrl(); as iframeUrl) {
        <iframe
          [src]="iframeUrl"
          [title]="title()"
          sandbox="allow-scripts allow-forms allow-popups"
          class="size-full border-0 bg-background"
        ></iframe>
      } @else if (srcDoc()) {
        <iframe
          [srcdoc]="srcDoc()"
          [title]="title()"
          sandbox="allow-scripts allow-forms allow-popups"
          class="size-full border-0 bg-background"
        ></iframe>
      } @else {
        <div class="flex size-full min-h-[240px] items-center justify-center p-6 text-sm text-muted-foreground">
          <ng-content>Enter a valid URL or provide preview markup.</ng-content>
        </div>
      }
      <ng-content select="[lkWebPreviewOverlay]" />
    </div>
  `,
})
export class LkWebPreviewBody {
  protected readonly ctx = inject(LK_WEB_PREVIEW_CONTEXT);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly src = input<string | undefined>(undefined);
  readonly srcDoc = input<string | undefined>(undefined);
  readonly title = input<string>('Web Preview');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('flex flex-1 flex-col overflow-hidden', this.class()));

  protected readonly trustedUrl = computed<SafeResourceUrl | null>(() => {
    const raw = (this.src() ?? this.ctx.url()).trim();
    void this.ctx.reloadNonce();
    if (!raw || !this.isBrowser) return null;
    if (!isSafeUrl(raw)) return null;
    if (
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('/') ||
      raw === 'about:blank'
    ) {
      return this.sanitizer.bypassSecurityTrustResourceUrl(raw);
    }
    return null;
  });
}

@Component({
  selector: 'lk-web-preview-console',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'web-preview-console',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="flex items-center justify-between gap-2 px-3 py-1.5">
      <button
        type="button"
        class="flex flex-1 items-center gap-2 text-left text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        [attr.aria-expanded]="ctx.consoleOpen()"
        (click)="ctx.toggleConsole()"
      >
        <lucide-icon [img]="TerminalIcon" class="size-3.5" aria-hidden="true" />
        <span>Console</span>
        @if (logs().length > 0) {
          <span class="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] text-foreground">
            {{ logs().length }}
          </span>
        }
        <lucide-icon
          [img]="ChevronDownIcon"
          class="ml-auto size-3.5 transition-transform duration-200"
          [class.rotate-180]="ctx.consoleOpen()"
          aria-hidden="true"
        />
      </button>
      @if (logs().length > 0) {
        <button
          type="button"
          class="inline-flex size-6 items-center justify-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Clear console logs"
          (click)="clear.emit()"
        >
          <lucide-icon [img]="Trash2Icon" class="size-3" aria-hidden="true" />
        </button>
      }
    </div>
    @if (ctx.consoleOpen()) {
      <div class="max-h-40 space-y-1 overflow-y-auto border-t border-border bg-muted/20 p-2.5 font-mono text-xs">
        @for (entry of logs(); track $index) {
          <div
            class="flex items-baseline gap-2 rounded-xs px-1.5 py-0.5"
            [class.text-destructive]="entry.level === 'error'"
            [class.bg-destructive/10]="entry.level === 'error'"
            [class.text-amber-600]="entry.level === 'warn'"
            [class.dark:text-amber-400]="entry.level === 'warn'"
            [class.text-muted-foreground]="entry.level === 'log'"
          >
            @if (entry.timestamp) {
              <span class="shrink-0 text-[10px] opacity-70">{{ entry.timestamp }}</span>
            }
            <span class="min-w-0 flex-1 break-words">{{ entry.message }}</span>
          </div>
        } @empty {
          <p class="px-1.5 py-1 text-muted-foreground">No console output.</p>
        }
      </div>
    }
  `,
})
export class LkWebPreviewConsole {
  protected readonly ctx = inject(LK_WEB_PREVIEW_CONTEXT);
  protected readonly TerminalIcon = TerminalIcon;
  protected readonly ChevronDownIcon = ChevronDownIcon;
  protected readonly Trash2Icon = Trash2Icon;

  readonly logs = input<readonly WebPreviewLogEntry[]>([]);
  readonly class = input<string>('');
  readonly clear = output<void>();

  protected readonly hostClass = computed(() =>
    cn('block border-t border-border bg-muted/30', this.class()),
  );
}
