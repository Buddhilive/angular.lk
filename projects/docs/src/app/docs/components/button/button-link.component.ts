import { Component } from '@angular/core';
import { LkButton } from 'lk';

@Component({
  selector: 'app-button-link',
  imports: [LkButton],
  template: `<button lkButton type="button" variant="link">Link</button>`,
})
export class ButtonLinkComponent {}
