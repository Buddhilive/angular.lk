import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-secondary',
  imports: [LkButton],
  template: `<button lkButton type="button" variant="secondary">Secondary</button>`,
})
export class ButtonSecondaryComponent {}
