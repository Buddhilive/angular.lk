import { Component } from '@angular/core';
import { LkInput, LkLabel } from 'lk';

@Component({
  selector: 'app-input-with-label',
  imports: [LkInput, LkLabel],
  template: `
    <div class="grid w-full max-w-sm items-center gap-3">
      <label lkLabel for="input-label-email">Email</label>
      <input lkInput type="email" id="input-label-email" placeholder="Email" />
    </div>
  `,
})
export class InputWithLabelComponent {}
