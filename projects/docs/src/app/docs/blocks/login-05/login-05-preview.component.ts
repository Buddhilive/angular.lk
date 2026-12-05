import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-login-05-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="login-05" title="Login 05 — Minimal Email & Socials" height="540px" />
  `,
})
export class Login05PreviewComponent {}
