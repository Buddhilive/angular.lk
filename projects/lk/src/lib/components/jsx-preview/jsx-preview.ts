import {
  booleanAttribute,
  Component,
  computed,
  effect,
  inject,
  InjectionToken,
  input,
  output,
  signal,
} from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { AlertCircleIcon, LucideAngularModule } from 'lucide-angular';
import { AiMarkdownService } from '../../services/ai-markdown.service';
import { cn } from '../../utils/cn';

const SELF_CLOSING_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

/**
 * Normalizes simple JSX syntax (`className=` -> `class=`, strips JSX expression braces around text)
 * and closes incomplete trailing tags while streaming AI-generated UI markup.
 */
export function healStreamingMarkup(raw: string, isStreaming = false): string {
  if (!raw) return '';
  let text = raw.replace(/\bclassName=/g, 'class=');

  if (isStreaming) {
    // Trim dangling incomplete opening tag at the tail of the stream
    text = text.replace(/<[^>]*$/, '');

    const stack: string[] = [];
    const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*\/?>/g;
    let match: RegExpExecArray | null;
    while ((match = tagRegex.exec(text)) !== null) {
      const full = match[0];
      const tagName = match[1].toLowerCase();
      if (full.startsWith('</')) {
        const lastIdx = stack.lastIndexOf(tagName);
        if (lastIdx >= 0) {
          stack.splice(lastIdx, 1);
        }
      } else if (!full.endsWith('/>') && !SELF_CLOSING_TAGS.has(tagName)) {
        stack.push(tagName);
      }
    }

    for (let i = stack.length - 1; i >= 0; i--) {
      text += `</${stack[i]}>`;
    }
  }

  return text;
}

export interface LkJsxPreviewContext {
  readonly jsx: () => string;
  readonly isStreaming: () => boolean;
  readonly sanitizedHtml: () => string;
  readonly error: () => Error | null;
}

export const LK_JSX_PREVIEW_CONTEXT = new InjectionToken<LkJsxPreviewContext>(
  'LK_JSX_PREVIEW_CONTEXT',
);

/**
 * Streaming-aware sanitized JSX/HTML preview surface with error boundary state.
 */
@Component({
  selector: 'lk-jsx-preview',
  providers: [
    {
      provide: LK_JSX_PREVIEW_CONTEXT,
      useFactory: () => inject(LkJsxPreview).context,
    },
  ],
  host: {
    'data-slot': 'jsx-preview',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkJsxPreview {
  private readonly markdownService = inject(AiMarkdownService);

  readonly jsx = input<string>('');
  readonly isStreaming = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');
  readonly renderError = output<Error>();

  private readonly errorState = signal<Error | null>(null);

  protected readonly hostClass = computed(() =>
    cn(
      'block rounded-lg border border-border bg-background p-4 text-sm text-foreground',
      this.class(),
    ),
  );

  readonly sanitizedHtml = computed(() => {
    const raw = this.jsx();
    if (!raw.trim()) return '';
    try {
      const healed = healStreamingMarkup(raw, this.isStreaming());
      const cleaned = this.markdownService.sanitizeHtml(healed);
      if (!this.isStreaming() && /<script\b/i.test(raw)) {
        throw new Error('Disallowed <script> tag detected in preview markup.');
      }
      return cleaned;
    } catch (err) {
      return '';
    }
  });

  constructor() {
    effect(() => {
      const raw = this.jsx();
      if (!this.isStreaming() && /<script\b/i.test(raw)) {
        const err = new Error('Disallowed <script> tag was stripped for safety.');
        this.errorState.set(err);
        this.renderError.emit(err);
      } else {
        this.errorState.set(null);
      }
    });
  }

  readonly context: LkJsxPreviewContext = {
    jsx: () => this.jsx(),
    isStreaming: () => this.isStreaming(),
    sanitizedHtml: () => this.sanitizedHtml(),
    error: () => this.errorState(),
  };
}

@Component({
  selector: 'lk-jsx-preview-content',
  host: {
    'data-slot': 'jsx-preview-content',
    '[class]': 'hostClass()',
  },
  template: `
    @if (!ctx.error()) {
      <div class="lk-jsx-preview-surface" [innerHTML]="trustedHtml()"></div>
    }
  `,
})
export class LkJsxPreviewContent {
  protected readonly ctx = inject(LK_JSX_PREVIEW_CONTEXT);
  private readonly sanitizer = inject(DomSanitizer);

  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block', this.class()));

  protected readonly trustedHtml = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(this.ctx.sanitizedHtml()),
  );
}

@Component({
  selector: 'lk-jsx-preview-error',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'jsx-preview-error',
    '[class]': 'hostClass()',
  },
  template: `
    @if (ctx.error(); as err) {
      <div
        role="alert"
        class="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
      >
        <lucide-icon [img]="AlertCircleIcon" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <ng-content>{{ err.message }}</ng-content>
        </div>
      </div>
    }
  `,
})
export class LkJsxPreviewError {
  protected readonly ctx = inject(LK_JSX_PREVIEW_CONTEXT);
  protected readonly AlertCircleIcon = AlertCircleIcon;

  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block', this.class()));
}
