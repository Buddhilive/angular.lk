import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-15-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-15" title="Sidebar 15 — Left & Right Dual Sidebars" height="680px" />`,
})
export class Sidebar15PreviewComponent {}
