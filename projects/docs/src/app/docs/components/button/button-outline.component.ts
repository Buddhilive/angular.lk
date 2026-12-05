import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-outline',
  imports: [LkButton],
  template: `<button lkButton type="button" variant="outline">Outline</button>`,
})
export class ButtonOutlineComponent {}
