import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-02-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-02" title="Sidebar 02 — Collapsible Sections" height="640px" />`,
})
export class Sidebar02PreviewComponent {}
