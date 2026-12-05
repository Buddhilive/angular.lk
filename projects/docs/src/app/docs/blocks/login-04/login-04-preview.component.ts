import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-login-04-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="login-04" title="Login 04 — Split Card with Image" height="620px" />
  `,
})
export class Login04PreviewComponent {}
