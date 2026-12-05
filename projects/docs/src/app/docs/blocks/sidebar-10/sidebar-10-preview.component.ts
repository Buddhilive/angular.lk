import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-10-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-10" title="Sidebar 10 — Workspace & Header Popover" height="640px" />`,
})
export class Sidebar10PreviewComponent {}
