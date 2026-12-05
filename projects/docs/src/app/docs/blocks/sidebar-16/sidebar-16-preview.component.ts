import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-16-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-16" title="Sidebar 16 — Sticky Top Header" height="640px" />`,
})
export class Sidebar16PreviewComponent {}
