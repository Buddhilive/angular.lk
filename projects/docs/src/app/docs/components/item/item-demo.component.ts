import { Component } from '@angular/core';
import { LucideBadgeCheck, LucideChevronRight } from '@lucide/angular';
import {
  LkButton,
  LkIcon,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemGroup,
  LkItemMedia,
  LkItemSeparator,
  LkItemTitle,
} from 'lk';

@Component({
  selector: 'app-item-demo',
  imports: [
    LkItemGroup,
    LkItem,
    LkItemSeparator,
    LkItemMedia,
    LkItemContent,
    LkItemTitle,
    LkItemDescription,
    LkItemActions,
    LkButton,
    LkIcon,
  ],
  template: `
    <lk-item-group class="max-w-lg rounded-lg border border-border bg-card">
      <lk-item>
        <lk-item-media variant="icon">
          <lk-icon [icon]="verifiedIcon" size="sm" />
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>Basic Plan</lk-item-title>
          <lk-item-description>Includes core components and theme presets.</lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" variant="outline" size="sm">Manage</button>
        </lk-item-actions>
      </lk-item>

      <lk-item-separator />

      <div role="listitem">
        <a lkItem href="#item-link">
          <lk-item-content>
            <lk-item-title>Your profile has been verified.</lk-item-title>
          </lk-item-content>
          <lk-item-actions>
            <lk-icon [icon]="chevronRightIcon" size="sm" />
          </lk-item-actions>
        </a>
      </div>
    </lk-item-group>
  `,
})
export class ItemDemoComponent {
  protected readonly verifiedIcon = LucideBadgeCheck;
  protected readonly chevronRightIcon = LucideChevronRight;
}
