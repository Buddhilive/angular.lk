import { Component } from '@angular/core';
import { LkBadge, LkButton, LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-demo',
  imports: [LkSpinner, LkButton, LkBadge],
  template: `
    <div class="flex flex-wrap items-center gap-6 rounded-lg border border-border bg-card p-6">
      <lk-spinner />
      <lk-spinner class="size-6 text-primary" ariaLabel="Loading data" />
      <button lkButton type="button" disabled>
        <lk-spinner />
        Saving...
      </button>
      <lk-badge variant="secondary">
        <lk-spinner class="size-3" />
        Syncing
      </lk-badge>
    </div>
  `,
})
export class SpinnerDemoComponent {}
