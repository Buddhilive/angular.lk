import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-07-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-07" title="Sidebar 07 — Collapsible Icon Rail" height="640px" />`,
})
export class Sidebar07PreviewComponent {}
