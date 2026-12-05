import { Component } from '@angular/core';
import { LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-color',
  imports: [LkSpinner],
  template: `
    <div class="flex items-center gap-6">
      <lk-spinner class="size-6 text-red-500" />
      <lk-spinner class="size-6 text-green-500" />
      <lk-spinner class="size-6 text-blue-500" />
      <lk-spinner class="size-6 text-yellow-500" />
      <lk-spinner class="size-6 text-purple-500" />
    </div>
  `,
})
export class SpinnerColorComponent {}
