import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-signup-04-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="signup-04" title="Signup 04 — Split Card with Image" height="680px" />
  `,
})
export class Signup04PreviewComponent {}
