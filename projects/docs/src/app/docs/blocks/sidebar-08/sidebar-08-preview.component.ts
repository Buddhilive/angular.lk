import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-08-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-08" title="Sidebar 08 — Inset Sidebar" height="640px" />`,
})
export class Sidebar08PreviewComponent {}
