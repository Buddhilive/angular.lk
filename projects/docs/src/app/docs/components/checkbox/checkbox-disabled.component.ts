import { Component } from '@angular/core';
import { LkCheckbox, LkLabel } from 'lk';

@Component({
  selector: 'app-checkbox-disabled',
  imports: [LkCheckbox, LkLabel],
  template: `
    <div class="flex items-center space-x-2">
      <lk-checkbox id="checkbox-disabled-terms" disabled />
      <label lkLabel for="checkbox-disabled-terms">Accept terms and conditions</label>
    </div>
  `,
})
export class CheckboxDisabledComponent {}
