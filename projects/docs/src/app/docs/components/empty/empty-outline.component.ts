import { Component } from '@angular/core';
import { LucideCloud } from '@lucide/angular';
import {
  LkButton,
  LkEmpty,
  LkEmptyContent,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyMedia,
  LkEmptyTitle,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-empty-outline',
  imports: [
    LkButton,
    LkEmpty,
    LkEmptyContent,
    LkEmptyDescription,
    LkEmptyHeader,
    LkEmptyMedia,
    LkEmptyTitle,
    LkIcon,
  ],
  template: `
    <lk-empty class="border border-dashed">
      <lk-empty-header>
        <lk-empty-media variant="icon">
          <lk-icon [icon]="cloudIcon" size="md" />
        </lk-empty-media>
        <lk-empty-title>Cloud Storage Empty</lk-empty-title>
        <lk-empty-description>
          Upload files to your cloud storage to access them anywhere.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button" variant="outline" size="sm">Upload Files</button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyOutlineComponent {
  protected readonly cloudIcon = LucideCloud;
}
