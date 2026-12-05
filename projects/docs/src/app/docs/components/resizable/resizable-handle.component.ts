import { Component } from '@angular/core';
import { LkResizableHandle, LkResizablePanel, LkResizablePanelGroup } from 'lk';

@Component({
  selector: 'app-resizable-handle',
  imports: [LkResizablePanelGroup, LkResizablePanel, LkResizableHandle],
  template: `
    <lk-resizable-panel-group
      direction="horizontal"
      class="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]"
    >
      <lk-resizable-panel [defaultSize]="25">
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-semibold">Sidebar</span>
        </div>
      </lk-resizable-panel>
      <lk-resizable-handle [withHandle]="true" />
      <lk-resizable-panel [defaultSize]="75">
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-semibold">Content</span>
        </div>
      </lk-resizable-panel>
    </lk-resizable-panel-group>
  `,
})
export class ResizableHandleComponent {}
