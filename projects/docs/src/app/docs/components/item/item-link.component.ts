import { Component } from '@angular/core';
import { LucideChevronRight, LucideExternalLink } from '@lucide/angular';
import {
  LkIcon,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemTitle,
} from 'lk';

@Component({
  selector: 'app-item-link',
  imports: [LkIcon, LkItem, LkItemActions, LkItemContent, LkItemDescription, LkItemTitle],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4">
      <a lkItem href="#docs">
        <lk-item-content>
          <lk-item-title>Visit our documentation</lk-item-title>
          <lk-item-description>
            Learn how to get started with our components.
          </lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <lk-icon [icon]="chevronRightIcon" size="sm" />
        </lk-item-actions>
      </a>
      <a lkItem variant="outline" href="#external" target="_blank" rel="noopener noreferrer">
        <lk-item-content>
          <lk-item-title>External resource</lk-item-title>
          <lk-item-description>Opens in a new tab with security attributes.</lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <lk-icon [icon]="externalLinkIcon" size="sm" />
        </lk-item-actions>
      </a>
    </div>
  `,
})
export class ItemLinkComponent {
  protected readonly chevronRightIcon = LucideChevronRight;
  protected readonly externalLinkIcon = LucideExternalLink;
}
