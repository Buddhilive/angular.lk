import { Component } from '@angular/core';
import { LucideBell, LucideRefreshCcw } from '@lucide/angular';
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
  selector: 'app-empty-background',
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
    <lk-empty class="h-full bg-gradient-to-b from-muted/50 from-30% to-background">
      <lk-empty-header>
        <lk-empty-media variant="icon">
          <lk-icon [icon]="bellIcon" size="md" />
        </lk-empty-media>
        <lk-empty-title>No Notifications</lk-empty-title>
        <lk-empty-description>
          You're all caught up. New notifications will appear here.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button" variant="outline" size="sm">
          <lk-icon [icon]="refreshIcon" size="sm" />
          Refresh
        </button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyBackgroundComponent {
  protected readonly bellIcon = LucideBell;
  protected readonly refreshIcon = LucideRefreshCcw;
}
