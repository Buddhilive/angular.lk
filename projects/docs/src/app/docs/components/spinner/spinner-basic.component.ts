import { Component } from '@angular/core';
import { LkSpinner } from 'lk';

@Component({
  selector: 'app-spinner-basic',
  imports: [LkSpinner],
  template: `
    <div class="flex flex-col items-center justify-center gap-8">
      <lk-spinner />
    </div>
  `,
})
export class SpinnerBasicComponent {}
