import { Component } from '@angular/core';
import { LucideShieldExclamationPoint } from '@lucide/angular';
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
  selector: 'app-item-icon',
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
    <div class="flex w-full max-w-lg flex-col gap-6">
      <lk-item variant="outline">
        <lk-item-media variant="icon">
          <lk-icon [icon]="shieldAlertIcon" size="sm" />
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>Security Alert</lk-item-title>
          <lk-item-description>New login detected from unknown device.</lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" size="sm" variant="outline">Review</button>
        </lk-item-actions>
      </lk-item>
    </div>
  `,
})
export class ItemIconComponent {
  protected readonly shieldAlertIcon = LucideShieldExclamationPoint;
}
