import { Component, signal } from '@angular/core';
import { LucideArrowLeft, LucideArrowRight } from '@lucide/angular';
import {
  LkWebPreview,
  LkWebPreviewBody,
  LkWebPreviewConsole,
  LkWebPreviewNavigation,
  LkWebPreviewNavigationButton,
  LkWebPreviewUrl,
  type WebPreviewLogEntry,
} from 'lk';

@Component({
  selector: 'app-web-preview-demo',
  imports: [
    LucideArrowLeft,
    LucideArrowRight,
    LkWebPreview,
    LkWebPreviewNavigation,
    LkWebPreviewNavigationButton,
    LkWebPreviewUrl,
    LkWebPreviewBody,
    LkWebPreviewConsole,
  ],
  template: `
    <div class="h-80 w-full max-w-xl">
      <lk-web-preview [(consoleOpen)]="consoleOpen">
        <lk-web-preview-navigation>
          <button lkWebPreviewNavigationButton tooltip="Back">
            <svg lucideArrowLeft class="size-3.5" aria-hidden="true" />
          </button>
          <button lkWebPreviewNavigationButton tooltip="Forward" [disabled]="true">
            <svg lucideArrowRight class="size-3.5" aria-hidden="true" />
          </button>
          <lk-web-preview-url placeholder="sandbox://preview/index.html" />
        </lk-web-preview-navigation>
        <lk-web-preview-body [srcDoc]="previewHtml" title="Sandboxed component preview" />
        <lk-web-preview-console [logs]="logs()" (clear)="logs.set([])" />
      </lk-web-preview>
    </div>
  `,
})
export class WebPreviewDemoComponent {
  readonly consoleOpen = signal(true);
  readonly logs = signal<WebPreviewLogEntry[]>([
    { level: 'log', message: 'Preview mounted in sandboxed iframe', timestamp: '09:20:01' },
    { level: 'warn', message: 'Network requests are isolated', timestamp: '09:20:02' },
  ]);

  readonly previewHtml = `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:20px;margin:0;color:#111;background:#fafafa;"><h3 style="margin:0 0 6px;">Generated Widget Preview</h3><p style="margin:0;color:#555;font-size:13px;">Rendered safely inside a sandboxed iframe via srcdoc.</p></body></html>`;
}
