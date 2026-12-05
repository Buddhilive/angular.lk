import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-signup-03-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="signup-03" title="Signup 03 — Muted Card" height="640px" />
  `,
})
export class Signup03PreviewComponent {}
