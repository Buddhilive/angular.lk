import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-06-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-06" title="Sidebar 06 — Dropdown Submenus & Newsletter" height="640px" />`,
})
export class Sidebar06PreviewComponent {}
