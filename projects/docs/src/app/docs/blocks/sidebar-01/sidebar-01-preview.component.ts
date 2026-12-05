import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-01-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-01" title="Sidebar 01 — Grouped Docs & Version Switcher" height="640px" />`,
})
export class Sidebar01PreviewComponent {}
