import { Component } from '@angular/core';
import { LkButton, LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-button',
  imports: [LkButton, LkSpinner],
  template: `
    <div class="flex flex-col items-center gap-4">
      <button lkButton type="button" disabled size="sm">
        <lk-spinner />
        Loading...
      </button>
      <button lkButton type="button" variant="outline" disabled size="sm">
        <lk-spinner />
        Please wait
      </button>
      <button lkButton type="button" variant="secondary" disabled size="sm">
        <lk-spinner />
        Processing
      </button>
    </div>
  `,
})
export class SpinnerButtonComponent {}
