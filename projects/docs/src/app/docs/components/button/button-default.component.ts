import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-default',
  imports: [LkButton],
  template: `<button lkButton type="button">Button</button>`,
})
export class ButtonDefaultComponent {}
