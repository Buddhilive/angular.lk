import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-signup-05-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="signup-05" title="Signup 05 — Minimal Email & Socials" height="540px" />
  `,
})
export class Signup05PreviewComponent {}
