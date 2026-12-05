import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-03-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-03" title="Sidebar 03 — Nested Submenus" height="640px" />`,
})
export class Sidebar03PreviewComponent {}
