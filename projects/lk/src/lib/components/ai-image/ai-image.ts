import { Component, computed, Directive, input } from '@angular/core';
import { isSafeUrl } from '../../services/ai-markdown.service';
import { cn } from '../../utils/cn';

/**
 * Generated AI image display frame supporting base64 payloads, URLs, and hover action overlays.
 */
@Component({
  selector: 'lk-ai-image',
  host: {
    'data-slot': 'ai-image',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="relative overflow-hidden rounded-lg border border-border bg-muted/30">
      @if (resolvedSrc(); as imgSrc) {
        <img
          [src]="imgSrc"
          [alt]="alt()"
          class="block h-auto max-w-full object-cover"
          loading="lazy"
        />
      }
      <ng-content select="[lkAiImageActions], lk-ai-image-actions" />
    </div>
    <ng-content select="[lkAiImageCaption], lk-ai-image-caption" />
    <ng-content />
  `,
})
export class LkAiImage {
  readonly base64 = input<string | undefined>(undefined);
  readonly mediaType = input<string>('image/png');
  readonly src = input<string | undefined>(undefined);
  readonly alt = input<string>('Generated image');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('group inline-flex max-w-full flex-col gap-1.5', this.class()),
  );

  protected readonly resolvedSrc = computed(() => {
    const rawUrl = this.src()?.trim();
    if (rawUrl && isSafeUrl(rawUrl)) return rawUrl;
    const b64 = this.base64()?.trim();
    if (!b64) return null;
    if (b64.startsWith('data:image/')) return b64;
    const mime = /^image\/[a-z0-9.+-]+$/i.test(this.mediaType())
      ? this.mediaType()
      : 'image/png';
    return `data:${mime};base64,${b64}`;
  });
}

@Directive({
  selector: 'lk-ai-image-actions, [lkAiImageActions]',
  host: {
    'data-slot': 'ai-image-actions',
    '[class]': 'hostClass()',
  },
})
export class LkAiImageActions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'absolute right-2 bottom-2 flex items-center gap-1 rounded-md bg-background/85 p-1 backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 focus-within:opacity-100',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-ai-image-caption, [lkAiImageCaption]',
  host: {
    'data-slot': 'ai-image-caption',
    '[class]': 'hostClass()',
  },
})
export class LkAiImageCaption {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('text-xs text-muted-foreground', this.class()),
  );
}
