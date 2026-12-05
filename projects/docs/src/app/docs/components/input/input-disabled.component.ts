import { Component } from '@angular/core';
import { LkInput } from 'lk';

@Component({
  selector: 'app-input-disabled',
  imports: [LkInput],
  template: `<input lkInput disabled type="email" placeholder="Email" aria-label="Disabled email" />`,
})
export class InputDisabledComponent {}
