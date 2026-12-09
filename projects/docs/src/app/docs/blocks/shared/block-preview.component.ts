import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  LucideCheck,
  LucideCopy,
  LucideExternalLink,
  LucideMonitor,
  LucideSmartphone,
  LucideTablet,
  LucideTerminal,
} from '@lucide/angular';
import { LkButton, LkIcon, cn } from 'lk';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

@Component({
  selector: 'app-block-preview',
  imports: [LkButton, LkIcon],
  template: `
    <div class="my-4 overflow-hidden rounded-lg border border-border bg-background">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <div class="flex items-center gap-2">
          <span class="text-xs font-medium text-foreground">{{ title() || blockName() }}</span>
        </div>
        <div class="flex items-center gap-1" role="group" aria-label="Preview viewport size">
          <button
            lkButton
            type="button"
            size="icon-sm"
            [variant]="viewport() === 'desktop' ? 'secondary' : 'ghost'"
            aria-label="Desktop viewport"
            [attr.aria-pressed]="viewport() === 'desktop'"
            (click)="viewport.set('desktop')"
          >
            <lk-icon [icon]="MonitorIcon" class="size-3.5" />
          </button>
          <button
            lkButton
            type="button"
            size="icon-sm"
            [variant]="viewport() === 'tablet' ? 'secondary' : 'ghost'"
            aria-label="Tablet viewport"
            [attr.aria-pressed]="viewport() === 'tablet'"
            (click)="viewport.set('tablet')"
          >
            <lk-icon [icon]="TabletIcon" class="size-3.5" />
          </button>
          <button
            lkButton
            type="button"
            size="icon-sm"
            [variant]="viewport() === 'mobile' ? 'secondary' : 'ghost'"
            aria-label="Mobile viewport"
            [attr.aria-pressed]="viewport() === 'mobile'"
            (click)="viewport.set('mobile')"
          >
            <lk-icon [icon]="SmartphoneIcon" class="size-3.5" />
          </button>
          <a
            lkButton
            variant="ghost"
            size="sm"
            [href]="rawUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="ml-1 gap-1.5 text-xs"
          >
            <span>Open Fullscreen</span>
            <lk-icon [icon]="ExternalLinkIcon" class="size-3.5" />
          </a>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 border-b border-border bg-background px-3 py-2">
        <div class="flex min-w-0 items-center gap-2">
          <lk-icon [icon]="TerminalIcon" class="size-3.5 shrink-0 text-muted-foreground" />
          <code class="truncate font-mono text-xs text-foreground select-all">{{ cliCommand() }}</code>
        </div>
        <button
          lkButton
          type="button"
          variant="ghost"
          size="sm"
          class="shrink-0 gap-1.5 text-xs"
          [attr.aria-label]="copied() ? 'Copied CLI command' : 'Copy CLI command'"
          (click)="copyCliCommand()"
        >
          <lk-icon [icon]="copied() ? CheckIcon : CopyIcon" class="size-3.5" />
          <span>{{ copied() ? 'Copied' : 'Copy' }}</span>
        </button>
      </div>

      <div class="flex justify-center bg-muted/20 p-2 sm:p-4">
        @if (isBrowser && safeUrl(); as url) {
          <iframe
            [src]="url"
            [title]="(title() || blockName()) + ' preview'"
            [class]="frameClass()"
            [style.height]="height()"
            loading="lazy"
          ></iframe>
        } @else {
          <div
            class="flex w-full items-center justify-center rounded-md border border-border bg-background text-sm text-muted-foreground"
            [style.height]="height()"
          >
            Loading preview...
          </div>
        }
      </div>
    </div>
  `,
})
export class BlockPreviewComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly platformId = inject(PLATFORM_ID);

  readonly blockName = input.required<string>();
  readonly title = input<string>('');
  readonly height = input<string>('640px');

  protected readonly viewport = signal<ViewportSize>('desktop');
  protected readonly copied = signal(false);
  protected readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly MonitorIcon = LucideMonitor;
  protected readonly TabletIcon = LucideTablet;
  protected readonly SmartphoneIcon = LucideSmartphone;
  protected readonly ExternalLinkIcon = LucideExternalLink;
  protected readonly TerminalIcon = LucideTerminal;
  protected readonly CopyIcon = LucideCopy;
  protected readonly CheckIcon = LucideCheck;

  protected readonly cliCommand = computed(() => `npx @buddhilive/cli add ${this.blockName()}`);
  protected readonly rawUrl = computed(() => `/blocks/preview/${this.blockName()}`);

  protected readonly safeUrl = computed<SafeResourceUrl | null>(() => {
    if (!this.isBrowser) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl());
  });

  protected readonly frameClass = computed(() => {
    const vp = this.viewport();
    return cn(
      'rounded-md border border-border bg-background transition-all duration-200',
      vp === 'desktop' && 'w-full',
      vp === 'tablet' && 'w-[768px] max-w-full',
      vp === 'mobile' && 'w-[390px] max-w-full',
    );
  });

  protected async copyCliCommand(): Promise<void> {
    if (!this.isBrowser) return;
    try {
      await globalThis.navigator?.clipboard?.writeText(this.cliCommand());
      this.copied.set(true);
      globalThis.setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Clipboard access may be denied in non-secure contexts
    }
  }
}
