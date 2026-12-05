import { Component } from '@angular/core';
import { LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-size',
  imports: [LkSpinner],
  template: `
    <div class="flex items-center gap-6">
      <lk-spinner class="size-3" />
      <lk-spinner class="size-4" />
      <lk-spinner class="size-6" />
      <lk-spinner class="size-8" />
    </div>
  `,
})
export class SpinnerSizeComponent {}
