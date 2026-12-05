import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-09-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-09" title="Sidebar 09 — Collapsible Nested Mail Sidebar" height="640px" />`,
})
export class Sidebar09PreviewComponent {}
