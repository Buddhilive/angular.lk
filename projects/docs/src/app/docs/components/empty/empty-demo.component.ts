import { Component } from '@angular/core';
import { LucideFolderOpen } from '@lucide/angular';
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
  selector: 'app-empty-demo',
  imports: [
    LkEmpty,
    LkEmptyHeader,
    LkEmptyMedia,
    LkEmptyTitle,
    LkEmptyDescription,
    LkEmptyContent,
    LkButton,
    LkIcon,
  ],
  template: `
    <lk-empty class="border border-border">
      <lk-empty-header>
        <lk-empty-media variant="icon">
          <lk-icon [icon]="folderIcon" size="md" />
        </lk-empty-media>
        <lk-empty-title>No Projects Yet</lk-empty-title>
        <lk-empty-description>
          You haven't created any projects yet. Get started by creating your first project.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button">Create Project</button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyDemoComponent {
  protected readonly folderIcon = LucideFolderOpen;
}
