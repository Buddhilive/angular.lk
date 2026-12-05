import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-login-01-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="login-01" title="Login 01 — Simple Centered Card" height="540px" />
  `,
})
export class Login01PreviewComponent {}
