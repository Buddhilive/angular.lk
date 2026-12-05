import { Component } from '@angular/core';
import {
  LkButton,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemTitle,
} from 'lk';

@Component({
  selector: 'app-item-variant',
  imports: [LkButton, LkItem, LkItemActions, LkItemContent, LkItemDescription, LkItemTitle],
  template: `
    <div class="flex flex-col gap-6">
      <lk-item>
        <lk-item-content>
          <lk-item-title>Default Variant</lk-item-title>
          <lk-item-description>
            Standard styling with subtle background and borders.
          </lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" variant="outline" size="sm">Open</button>
        </lk-item-actions>
      </lk-item>
      <lk-item variant="outline">
        <lk-item-content>
          <lk-item-title>Outline Variant</lk-item-title>
          <lk-item-description>
            Outlined style with clear borders and transparent background.
          </lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" variant="outline" size="sm">Open</button>
        </lk-item-actions>
      </lk-item>
      <lk-item variant="muted">
        <lk-item-content>
          <lk-item-title>Muted Variant</lk-item-title>
          <lk-item-description>
            Subdued appearance with muted colors for secondary content.
          </lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" variant="outline" size="sm">Open</button>
        </lk-item-actions>
      </lk-item>
    </div>
  `,
})
export class ItemVariantComponent {}
