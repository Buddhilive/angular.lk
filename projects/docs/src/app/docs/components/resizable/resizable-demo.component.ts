import { Component } from '@angular/core';
import { LkResizableHandle, LkResizablePanel, LkResizablePanelGroup } from 'lk';

@Component({
  selector: 'app-resizable-demo',
  imports: [LkResizablePanelGroup, LkResizablePanel, LkResizableHandle],
  template: `
    <lk-resizable-panel-group
      direction="horizontal"
      class="min-h-[200px] max-w-md rounded-lg border"
    >
      <lk-resizable-panel [defaultSize]="50" [minSize]="25">
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-semibold">One</span>
        </div>
      </lk-resizable-panel>
      <lk-resizable-handle [withHandle]="true" />
      <lk-resizable-panel [defaultSize]="50" [minSize]="25">
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-semibold">Two</span>
        </div>
      </lk-resizable-panel>
    </lk-resizable-panel-group>
  `,
})
export class ResizableDemoComponent {}
