import { Component, signal } from '@angular/core';
import { CopyIcon, DownloadIcon, LucideAngularModule } from 'lucide-angular';
import {
  LkArtifact,
  LkArtifactAction,
  LkArtifactActions,
  LkArtifactClose,
  LkArtifactContent,
  LkArtifactDescription,
  LkArtifactHeader,
  LkArtifactTitle,
  LkButton,
  LkCodeBlock,
} from 'lk';

@Component({
  selector: 'app-artifact-demo',
  imports: [
    LucideAngularModule,
    LkButton,
    LkArtifact,
    LkArtifactHeader,
    LkArtifactTitle,
    LkArtifactDescription,
    LkArtifactActions,
    LkArtifactAction,
    LkArtifactClose,
    LkArtifactContent,
    LkCodeBlock,
  ],
  template: `
    <div class="w-full max-w-xl">
      @if (open()) {
        <lk-artifact>
          <lk-artifact-header>
            <div>
              <lk-artifact-title>Signal Store Artifact</lk-artifact-title>
              <lk-artifact-description>Generated TypeScript service · 18 lines</lk-artifact-description>
            </div>
            <lk-artifact-actions>
              <button lkArtifactAction tooltip="Copy artifact" (click)="copy()">
                <lucide-icon [img]="CopyIcon" class="size-3.5" aria-hidden="true" />
              </button>
              <button lkArtifactAction tooltip="Download file">
                <lucide-icon [img]="DownloadIcon" class="size-3.5" aria-hidden="true" />
              </button>
              <button lkArtifactClose (closed)="open.set(false)"></button>
            </lk-artifact-actions>
          </lk-artifact-header>
          <lk-artifact-content>
            <lk-code-block [code]="snippet" language="typescript" />
          </lk-artifact-content>
        </lk-artifact>
      } @else {
        <button lkButton size="sm" variant="outline" (click)="open.set(true)">
          Reopen artifact
        </button>
      }
    </div>
  `,
})
export class ArtifactDemoComponent {
  protected readonly CopyIcon = CopyIcon;
  protected readonly DownloadIcon = DownloadIcon;
  readonly open = signal(true);

  readonly snippet = `export const createBudgetStore = (limit = 128_000) => {\n  const used = signal(0);\n  return { used, remaining: computed(() => limit - used()) };\n};`;

  protected copy(): void {
    void navigator.clipboard?.writeText(this.snippet);
  }
}
