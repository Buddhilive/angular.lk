import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-dashboard-01-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="dashboard-01" title="Dashboard 01 — Full Application Shell" height="760px" />`,
})
export class Dashboard01PreviewComponent {}
