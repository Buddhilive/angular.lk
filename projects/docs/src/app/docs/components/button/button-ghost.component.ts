import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-ghost',
  imports: [LkButton],
  template: `<button lkButton type="button" variant="ghost">Ghost</button>`,
})
export class ButtonGhostComponent {}
