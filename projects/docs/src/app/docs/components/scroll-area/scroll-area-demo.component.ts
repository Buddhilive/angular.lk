import { Component } from '@angular/core';
import { LkScrollArea, LkSeparator } from 'lk';

@Component({
  selector: 'app-scroll-area-demo',
  imports: [LkScrollArea, LkSeparator],
  template: `
    <lk-scroll-area class="h-72 w-48 rounded-md border">
      <div class="p-4">
        <h4 class="mb-4 text-sm leading-none font-medium">Tags</h4>
        @for (tag of tags; track tag) {
          <div class="text-sm">{{ tag }}</div>
          <lk-separator class="my-2" />
        }
      </div>
    </lk-scroll-area>
  `,
})
export class ScrollAreaDemoComponent {
  readonly tags = Array.from({ length: 30 }, (_, i) => `v1.2.0-beta.${30 - i}`);
}
