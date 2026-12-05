import { Component } from '@angular/core';
import {
  LkButton,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemFooter,
  LkItemMedia,
  LkItemTitle,
  LkProgress,
  LkSpinner,
} from 'lk';

@Component({
  selector: 'app-spinner-item',
  imports: [
    LkButton,
    LkItem,
    LkItemActions,
    LkItemContent,
    LkItemDescription,
    LkItemFooter,
    LkItemMedia,
    LkItemTitle,
    LkProgress,
    LkSpinner,
  ],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4 [--radius:1rem]">
      <lk-item variant="outline">
        <lk-item-media variant="icon">
          <lk-spinner />
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>Downloading...</lk-item-title>
          <lk-item-description>129 MB / 1000 MB</lk-item-description>
        </lk-item-content>
        <lk-item-actions class="hidden sm:flex">
          <button lkButton type="button" variant="outline" size="sm">Cancel</button>
        </lk-item-actions>
        <lk-item-footer>
          <lk-progress [value]="75" />
        </lk-item-footer>
      </lk-item>
    </div>
  `,
})
export class SpinnerItemComponent {}
