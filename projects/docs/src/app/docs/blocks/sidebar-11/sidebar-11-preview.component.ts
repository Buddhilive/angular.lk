import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-11-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-11" title="Sidebar 11 — Collapsible File Tree" height="640px" />`,
})
export class Sidebar11PreviewComponent {}
