import { Component } from '@angular/core';
import { LkButton, LkSpinner } from 'lk';

@Component({
  selector: 'app-button-loading',
  imports: [LkButton, LkSpinner],
  template: `
    <button lkButton type="button" size="sm" variant="outline" disabled>
      <lk-spinner />
      Submit
    </button>
  `,
})
export class ButtonLoadingComponent {}
