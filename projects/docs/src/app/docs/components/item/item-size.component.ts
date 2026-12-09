import { Component } from '@angular/core';
import { LucideBadgeCheck, LucideChevronRight } from '@lucide/angular';
import {
  LkButton,
  LkIcon,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemMedia,
  LkItemTitle,
} from 'lk';

@Component({
  selector: 'app-item-size',
  imports: [
    LkButton,
    LkIcon,
    LkItem,
    LkItemActions,
    LkItemContent,
    LkItemDescription,
    LkItemMedia,
    LkItemTitle,
  ],
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <lk-item variant="outline">
        <lk-item-content>
          <lk-item-title>Basic Item</lk-item-title>
          <lk-item-description>A simple item with title and description.</lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" variant="outline" size="sm">Action</button>
        </lk-item-actions>
      </lk-item>
      <a lkItem variant="outline" size="sm" href="#verified">
        <lk-item-media>
          <lk-icon [icon]="badgeCheckIcon" size="md" />
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>Your profile has been verified.</lk-item-title>
        </lk-item-content>
        <lk-item-actions>
          <lk-icon [icon]="chevronRightIcon" size="sm" />
        </lk-item-actions>
      </a>
    </div>
  `,
})
export class ItemSizeComponent {
  protected readonly badgeCheckIcon = LucideBadgeCheck;
  protected readonly chevronRightIcon = LucideChevronRight;
}
