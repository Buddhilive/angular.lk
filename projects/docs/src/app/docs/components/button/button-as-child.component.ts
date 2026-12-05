import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-as-child',
  imports: [LkButton],
  template: `<a lkButton href="#login">Login</a>`,
})
export class ButtonAsChildComponent {}
