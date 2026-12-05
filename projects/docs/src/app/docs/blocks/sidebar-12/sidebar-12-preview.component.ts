import { Component } from '@angular/core';
import { BlockPreviewComponent } from '../shared/block-preview.component';

@Component({
  selector: 'app-sidebar-12-preview',
  imports: [BlockPreviewComponent],
  template: `<app-block-preview blockName="sidebar-12" title="Sidebar 12 — Calendar & Date Picker" height="680px" />`,
})
export class Sidebar12PreviewComponent {}
