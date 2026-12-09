import { Component, signal } from '@angular/core';
import {
  LucideCheck,
  LucideClock,
  LucideFileCode,
  LucideFileExclamationPoint,
  LucideFileText,
  LucideLoaderCircle,
  LucideRefreshCw,
  LucideX,
} from '@lucide/angular';
import {
  LkAttachment,
  LkAttachmentAction,
  LkAttachmentActions,
  LkAttachmentContent,
  LkAttachmentDescription,
  LkAttachmentGroup,
  LkAttachmentMedia,
  LkAttachmentTitle,
  LkAttachmentTrigger,
} from 'lk';

@Component({
  selector: 'app-attachment-demo',
  imports: [
    LucideCheck,
    LucideClock,
    LucideFileCode,
    LucideFileExclamationPoint,
    LucideFileText,
    LucideLoaderCircle,
    LucideRefreshCw,
    LucideX,
    LkAttachmentGroup,
    LkAttachment,
    LkAttachmentMedia,
    LkAttachmentContent,
    LkAttachmentTitle,
    LkAttachmentDescription,
    LkAttachmentActions,
    LkAttachmentAction,
    LkAttachmentTrigger,
  ],
  template: `
    <div class="mx-auto flex w-full max-w-md flex-col gap-6">
      <div class="space-y-2">
        <p class="text-xs font-medium text-muted-foreground">Image group (vertical) &amp; active cards</p>
        <lk-attachment-group>
          @for (img of images; track img.name) {
            <lk-attachment orientation="vertical">
              <lk-attachment-media variant="image">
                <img [src]="img.src" [alt]="img.alt" />
              </lk-attachment-media>
              <lk-attachment-content>
                <span lkAttachmentTitle>{{ img.name }}</span>
                <span lkAttachmentDescription>{{ img.meta }}</span>
              </lk-attachment-content>
              <lk-attachment-actions>
                <button lkAttachmentAction [attr.aria-label]="'Remove ' + img.name">
                  <svg lucideX class="size-3.5" />
                </button>
              </lk-attachment-actions>
            </lk-attachment>
          }
        </lk-attachment-group>
      </div>

      <div class="space-y-2">
        <p class="text-xs font-medium text-muted-foreground">States (idle, uploading, processing, error, done)</p>
        <div class="flex flex-col gap-2">
          <lk-attachment state="idle" class="w-full">
            <lk-attachment-media>
              <svg lucideClock class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>selected-file.pdf</span>
              <span lkAttachmentDescription>Ready to upload</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Remove selected-file.pdf">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>

          <lk-attachment state="uploading" class="w-full">
            <lk-attachment-media>
              <svg lucideLoaderCircle class="size-4 animate-spin" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>design-system.zip</span>
              <span lkAttachmentDescription>Uploading · 64%</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Cancel upload">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>

          <lk-attachment state="processing" class="w-full">
            <lk-attachment-media>
              <svg lucideFileText class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>market-research.pdf</span>
              <span lkAttachmentDescription>Processing document</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Remove market-research.pdf">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>

          <lk-attachment state="error" class="w-full">
            <lk-attachment-media>
              <svg lucideFileExclamationPoint class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>financial-model.xlsx</span>
              <span lkAttachmentDescription>Upload failed. Try again.</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Retry upload">
                <svg lucideRefreshCw class="size-3.5" />
              </button>
              <button lkAttachmentAction aria-label="Remove financial-model.xlsx">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>

          <lk-attachment state="done" class="w-full">
            <lk-attachment-media>
              <svg lucideCheck class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>uploaded-report.pdf</span>
              <span lkAttachmentDescription>Uploaded · 1.8 MB</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Remove uploaded-report.pdf">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>
        </div>
      </div>

      <div class="space-y-2">
        <p class="text-xs font-medium text-muted-foreground">Sizes (default, sm, xs) &amp; full-card trigger</p>
        <div class="flex flex-wrap items-center gap-2">
          <lk-attachment size="default">
            <button lkAttachmentTrigger aria-label="Preview message-renderer.tsx" (click)="selected.set('default')"></button>
            <lk-attachment-media>
              <svg lucideFileCode class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>message-renderer.tsx</span>
              <span lkAttachmentDescription>TypeScript · 12 KB</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction aria-label="Remove message-renderer.tsx" (click)="selected.set('removed')">
                <svg lucideX class="size-3.5" />
              </button>
            </lk-attachment-actions>
          </lk-attachment>

          <lk-attachment size="sm">
            <lk-attachment-media>
              <svg lucideFileText class="size-4" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>notes.md</span>
              <span lkAttachmentDescription>4 KB</span>
            </lk-attachment-content>
          </lk-attachment>

          <lk-attachment size="xs">
            <lk-attachment-media>
              <svg lucideFileText class="size-3.5" />
            </lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>spec.txt</span>
            </lk-attachment-content>
          </lk-attachment>
        </div>
      </div>
    </div>
  `,
})
export class AttachmentDemoComponent {
  readonly selected = signal<string | null>(null);

  protected readonly images = [
    {
      name: 'workspace.png',
      meta: 'PNG · 820 KB',
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80',
      alt: 'Workspace',
    },
    {
      name: 'desk-reference.jpg',
      meta: 'JPG · 1.1 MB',
      src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80',
      alt: 'Desk',
    },
    {
      name: 'office-reference.jpg',
      meta: 'JPG · 940 KB',
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80',
      alt: 'Office',
    },
  ];
}
