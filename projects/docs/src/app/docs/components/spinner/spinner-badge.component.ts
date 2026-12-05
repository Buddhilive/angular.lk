import { Component } from '@angular/core';
import { LkBadge, LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-badge',
  imports: [LkBadge, LkSpinner],
  template: `
    <div class="flex items-center gap-4 [--radius:1.2rem]">
      <lk-badge>
        <lk-spinner />
        Syncing
      </lk-badge>
      <lk-badge variant="secondary">
        <lk-spinner />
        Updating
      </lk-badge>
      <lk-badge variant="outline">
        <lk-spinner />
        Processing
      </lk-badge>
    </div>
  `,
})
export class SpinnerBadgeComponent {}
