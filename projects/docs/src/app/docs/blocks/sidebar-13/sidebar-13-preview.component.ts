import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-13-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-13" title="Sidebar 13 — Sidebar in Dialog" height="580px" />`,
})
export class Sidebar13PreviewComponent {}
