import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-signup-02-preview',
  imports: [BlockPreviewComponent],
  template: `
    <app-block-preview blockName="signup-02" title="Signup 02 — Two-Column Split" height="760px" />
  `,
})
export class Signup02PreviewComponent {}
