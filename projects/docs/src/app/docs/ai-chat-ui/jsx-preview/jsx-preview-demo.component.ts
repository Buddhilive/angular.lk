import { Component, signal } from '@angular/core';
import { LkButton, LkJsxPreview, LkJsxPreviewContent, LkJsxPreviewError } from 'lk';

@Component({
  selector: 'app-jsx-preview-demo',
  imports: [LkButton, LkJsxPreview, LkJsxPreviewContent, LkJsxPreviewError],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button lkButton size="xs" variant="outline" (click)="setSafe()">Valid markup</button>
        <button lkButton size="xs" variant="outline" (click)="setStreaming()">Streaming unclosed</button>
        <button lkButton size="xs" variant="outline" (click)="setUnsafe()">Unsafe script</button>
      </div>
      <lk-jsx-preview [jsx]="jsx()" [isStreaming]="streaming()">
        <lk-jsx-preview-content />
        <lk-jsx-preview-error />
      </lk-jsx-preview>
    </div>
  `,
})
export class JsxPreviewDemoComponent {
  readonly jsx = signal(
    '<div className="rounded-lg border border-border p-4"><h4 className="font-semibold">Status Banner</h4><p className="text-sm text-muted-foreground">All deployments healthy.</p></div>',
  );
  readonly streaming = signal(false);

  protected setSafe(): void {
    this.streaming.set(false);
    this.jsx.set(
      '<div className="rounded-lg border border-border p-4"><h4 className="font-semibold">Status Banner</h4><p className="text-sm text-muted-foreground">All deployments healthy.</p></div>',
    );
  }

  protected setStreaming(): void {
    this.streaming.set(true);
    this.jsx.set('<div className="rounded-lg border border-border p-4"><span className="font-medium">Streaming partial markup...');
  }

  protected setUnsafe(): void {
    this.streaming.set(false);
    this.jsx.set('<div>Preview</div><script>alert("blocked")</script>');
  }
}
