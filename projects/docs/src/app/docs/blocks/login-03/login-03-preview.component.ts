import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-login-03-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="login-03" title="Login 03 — Muted Card with Socials" height="660px" />
  `,
})
export class Login03PreviewComponent {}
