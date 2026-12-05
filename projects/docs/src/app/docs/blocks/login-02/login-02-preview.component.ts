import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-login-02-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="login-02" title="Login 02 — Two-Column Split" height="620px" />
  `,
})
export class Login02PreviewComponent {}
