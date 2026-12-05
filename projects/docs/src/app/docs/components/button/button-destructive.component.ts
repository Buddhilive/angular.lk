import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-destructive',
  imports: [LkButton],
  template: `<button lkButton type="button" variant="destructive">Destructive</button>`,
})
export class ButtonDestructiveComponent {}
