import { Component } from '@angular/core';
import { LucideLoader } from '@lucide/angular';
import { LkIcon } from 'lk';

@Component({
  selector: 'app-spinner-custom',
  imports: [LkIcon],
  template: `
    <div class="flex items-center gap-4">
      <lk-icon [icon]="loaderIcon" role="status" aria-label="Loading" class="size-4 animate-spin" />
    </div>
  `,
})
export class SpinnerCustomComponent {
  protected readonly loaderIcon = LucideLoader;
}
