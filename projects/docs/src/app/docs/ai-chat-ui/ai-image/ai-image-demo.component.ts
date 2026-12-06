import { Component } from '@angular/core';
import { DownloadIcon, LucideAngularModule } from 'lucide-angular';
import { LkAiImage, LkAiImageActions, LkAiImageCaption, LkButton } from 'lk';

const SAMPLE_SVG_B64 = btoa(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200"><rect width="360" height="200" fill="#18181b"/><circle cx="118" cy="96" r="48" fill="#3f3f46"/><rect x="186" y="54" width="96" height="84" rx="14" fill="#27272a" stroke="#71717a" stroke-width="2"/><text x="24" y="176" fill="#a1a1aa" font-family="monospace" font-size="11">Generated 16:9 Architectural Composition</text></svg>',
);

@Component({
  selector: 'app-ai-image-demo',
  imports: [LucideAngularModule, LkButton, LkAiImage, LkAiImageActions, LkAiImageCaption],
  template: `
    <lk-ai-image
      [base64]="sampleBase64"
      mediaType="image/svg+xml"
      alt="Generated geometric composition"
      class="max-w-sm"
    >
      <div lkAiImageActions>
        <button lkButton size="icon-xs" variant="secondary" aria-label="Download image">
          <lucide-icon [img]="DownloadIcon" class="size-3.5" aria-hidden="true" />
        </button>
      </div>
      <span lkAiImageCaption>1024 × 576 · Prompt: minimalist monochrome geometry</span>
    </lk-ai-image>
  `,
})
export class AiImageDemoComponent {
  protected readonly DownloadIcon = DownloadIcon;
  readonly sampleBase64 = SAMPLE_SVG_B64;
}
