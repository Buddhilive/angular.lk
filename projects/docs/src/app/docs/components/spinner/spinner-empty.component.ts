import { Component } from '@angular/core';
import {
  LkButton,
  LkEmpty,
  LkEmptyContent,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyMedia,
  LkEmptyTitle,
  LkSpinner,
} from 'lk';

@Component({
  selector: 'app-spinner-empty',
  imports: [
    LkButton,
    LkEmpty,
    LkEmptyContent,
    LkEmptyDescription,
    LkEmptyHeader,
    LkEmptyMedia,
    LkEmptyTitle,
    LkSpinner,
  ],
  template: `
    <lk-empty class="w-full">
      <lk-empty-header>
        <lk-empty-media variant="icon">
          <lk-spinner />
        </lk-empty-media>
        <lk-empty-title>Processing your request</lk-empty-title>
        <lk-empty-description>
          Please wait while we process your request. Do not refresh the page.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button" variant="outline" size="sm">Cancel</button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class SpinnerEmptyComponent {}
