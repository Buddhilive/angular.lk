import { CdkMenuTrigger } from '@angular/cdk/menu';
import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  Directive,
  inject,
  InjectionToken,
  input,
  PLATFORM_ID,
  type TemplateRef,
} from '@angular/core';
import { ChevronDownIcon, ExternalLinkIcon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button';
import {
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
} from '../dropdown-menu';

export interface OpenInProviderUrls {
  readonly chatgpt: (query: string) => string;
  readonly claude: (query: string) => string;
  readonly gemini: (query: string) => string;
  readonly v0: (query: string) => string;
  readonly cursor: (query: string) => string;
}

export const OPEN_IN_PROVIDERS: OpenInProviderUrls = {
  chatgpt: (q) => `https://chatgpt.com/?q=${encodeURIComponent(q)}`,
  claude: (q) => `https://claude.ai/new?q=${encodeURIComponent(q)}`,
  gemini: (q) => `https://gemini.google.com/app?q=${encodeURIComponent(q)}`,
  v0: (q) => `https://v0.dev/chat?q=${encodeURIComponent(q)}`,
  cursor: (q) => `https://cursor.com/link/prompt?text=${encodeURIComponent(q)}`,
};

export interface LkOpenInContext {
  readonly query: () => string;
}

export const LK_OPEN_IN_CONTEXT = new InjectionToken<LkOpenInContext>('LK_OPEN_IN_CONTEXT');

/**
 * Root coordinator for launching a prompt or snippet in an external AI chat provider.
 */
@Component({
  selector: 'lk-open-in',
  providers: [
    {
      provide: LK_OPEN_IN_CONTEXT,
      useFactory: () => {
        const host = inject(LkOpenIn);
        return { query: () => host.query() } satisfies LkOpenInContext;
      },
    },
  ],
  host: {
    'data-slot': 'open-in',
    class: 'inline-block',
  },
  template: `<ng-content />`,
})
export class LkOpenIn {
  readonly query = input<string>('');
}

/**
 * Trigger button opening the `LkOpenInContent` menu template.
 */
@Component({
  selector: 'button[lkOpenInTrigger], lk-open-in-trigger',
  imports: [LucideAngularModule],
  hostDirectives: [
    {
      directive: CdkMenuTrigger,
      inputs: ['cdkMenuTriggerFor: lkOpenInTrigger'],
    },
  ],
  host: {
    'data-slot': 'open-in-trigger',
    type: 'button',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content>
      <span>Open in chat</span>
      <lucide-icon [img]="ChevronDownIcon" class="size-3.5 opacity-60" aria-hidden="true" />
    </ng-content>
  `,
})
export class LkOpenInTrigger {
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly lkOpenInTrigger = input.required<TemplateRef<unknown>>();
  readonly variant = input<ButtonVariant>('outline');
  readonly size = input<ButtonSize>('sm');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.class()),
  );
}

/**
 * Menu surface listing external AI chat targets.
 */
@Component({
  selector: 'lk-open-in-content',
  imports: [LkDropdownMenuContent],
  template: `
    <lk-dropdown-menu-content [class]="contentClass()">
      <ng-content />
    </lk-dropdown-menu-content>
  `,
})
export class LkOpenInContent {
  readonly class = input<string>('');
  protected readonly contentClass = computed(() => cn('w-56', this.class()));
}

/**
 * Section label inside `LkOpenInContent`.
 */
@Directive({
  selector: 'lk-open-in-label, [lkOpenInLabel]',
  hostDirectives: [LkDropdownMenuLabel],
  host: {
    'data-slot': 'open-in-label',
  },
})
export class LkOpenInLabel {}

/**
 * Separator inside `LkOpenInContent`.
 */
@Directive({
  selector: 'lk-open-in-separator, [lkOpenInSeparator]',
  hostDirectives: [LkDropdownMenuSeparator],
  host: {
    'data-slot': 'open-in-separator',
  },
})
export class LkOpenInSeparator {}

/**
 * Generic menu item opening a safe external URL for the active `LkOpenIn` query.
 */
@Component({
  selector: 'a[lkOpenInItem], button[lkOpenInItem], lk-open-in-item',
  imports: [LucideAngularModule],
  hostDirectives: [LkDropdownMenuItem],
  host: {
    'data-slot': 'open-in-item',
    '[class]': 'hostClass()',
    '(click)': 'openProvider($event)',
  },
  template: `
    <span class="flex flex-1 items-center gap-2"><ng-content /></span>
    <lucide-icon [img]="ExternalLinkIcon" class="size-3.5 text-muted-foreground" aria-hidden="true" />
  `,
})
export class LkOpenInItem {
  protected readonly ctx = inject(LK_OPEN_IN_CONTEXT, { optional: true });
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly ExternalLinkIcon = ExternalLinkIcon;

  readonly href = input<string | undefined>(undefined);
  readonly provider = input<keyof OpenInProviderUrls | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('justify-between', this.class()));

  readonly resolvedUrl = computed(() => {
    const custom = this.href();
    if (custom) return custom;
    const p = this.provider();
    const q = this.ctx?.query() ?? '';
    return p ? OPEN_IN_PROVIDERS[p](q) : '';
  });

  protected openProvider(event: Event): void {
    const url = this.resolvedUrl();
    if (!url || !this.isBrowser) return;
    if (!url.startsWith('https://') && !url.startsWith('http://')) return;
    event.preventDefault();
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  }
}

@Component({
  selector: 'button[lkOpenInChatGPT], lk-open-in-chatgpt',
  imports: [LkOpenInItem],
  template: `<lk-open-in-item provider="chatgpt">Open in ChatGPT</lk-open-in-item>`,
})
export class LkOpenInChatGPT {}

@Component({
  selector: 'button[lkOpenInClaude], lk-open-in-claude',
  imports: [LkOpenInItem],
  template: `<lk-open-in-item provider="claude">Open in Claude</lk-open-in-item>`,
})
export class LkOpenInClaude {}

@Component({
  selector: 'button[lkOpenInGemini], lk-open-in-gemini',
  imports: [LkOpenInItem],
  template: `<lk-open-in-item provider="gemini">Open in Gemini</lk-open-in-item>`,
})
export class LkOpenInGemini {}

@Component({
  selector: 'button[lkOpenInV0], lk-open-in-v0',
  imports: [LkOpenInItem],
  template: `<lk-open-in-item provider="v0">Open in v0</lk-open-in-item>`,
})
export class LkOpenInV0 {}

@Component({
  selector: 'button[lkOpenInCursor], lk-open-in-cursor',
  imports: [LkOpenInItem],
  template: `<lk-open-in-item provider="cursor">Open in Cursor</lk-open-in-item>`,
})
export class LkOpenInCursor {}
