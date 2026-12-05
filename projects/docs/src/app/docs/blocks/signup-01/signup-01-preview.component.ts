import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-signup-01-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="signup-01" title="Signup 01 — Simple Centered Card" height="720px" />
  `,
})
export class Signup01PreviewComponent {}
