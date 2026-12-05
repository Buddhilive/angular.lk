import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-05-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-05" title="Sidebar 05 — Collapsible Submenus" height="640px" />`,
})
export class Sidebar05PreviewComponent {}
