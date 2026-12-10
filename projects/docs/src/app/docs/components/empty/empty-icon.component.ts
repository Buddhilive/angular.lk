import { Component } from '@angular/core';
import {
  LucideBookmark,
  LucideHeart,
  LucideInbox,
  LucideStar,
} from '@lucide/angular';
import {
  LkEmpty,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyMedia,
  LkEmptyTitle,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-empty-icon',
  imports: [
    LkEmpty,
    LkEmptyDescription,
    LkEmptyHeader,
    LkEmptyMedia,
    LkEmptyTitle,
    LkIcon,
  ],
  template: `
    <div class="grid gap-8 md:grid-cols-2">
      <lk-empty>
        <lk-empty-header>
          <lk-empty-media variant="icon">
            <lk-icon [icon]="inboxIcon" size="md" />
          </lk-empty-media>
          <lk-empty-title>No messages</lk-empty-title>
          <lk-empty-description>
            Your inbox is empty. New messages will appear here.
          </lk-empty-description>
        </lk-empty-header>
      </lk-empty>

      <lk-empty>
        <lk-empty-header>
          <lk-empty-media variant="icon">
            <lk-icon [icon]="starIcon" size="md" />
          </lk-empty-media>
          <lk-empty-title>No favorites</lk-empty-title>
          <lk-empty-description>
            Items you mark as favorites will appear here.
          </lk-empty-description>
        </lk-empty-header>
      </lk-empty>

      <lk-empty>
        <lk-empty-header>
          <lk-empty-media variant="icon">
            <lk-icon [icon]="heartIcon" size="md" />
          </lk-empty-media>
          <lk-empty-title>No likes yet</lk-empty-title>
          <lk-empty-description>
            Content you like will be saved here for easy access.
          </lk-empty-description>
        </lk-empty-header>
      </lk-empty>

      <lk-empty>
        <lk-empty-header>
          <lk-empty-media variant="icon">
            <lk-icon [icon]="bookmarkIcon" size="md" />
          </lk-empty-media>
          <lk-empty-title>No bookmarks</lk-empty-title>
          <lk-empty-description>
            Save interesting content by bookmarking it.
          </lk-empty-description>
        </lk-empty-header>
      </lk-empty>
    </div>
  `,
})
export class EmptyIconComponent {
  protected readonly inboxIcon = LucideInbox;
  protected readonly starIcon = LucideStar;
  protected readonly heartIcon = LucideHeart;
  protected readonly bookmarkIcon = LucideBookmark;
}
