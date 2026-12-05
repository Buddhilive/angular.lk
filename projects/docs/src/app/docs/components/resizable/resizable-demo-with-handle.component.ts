import { Component } from '@angular/core';
import { LkResizableHandle, LkResizablePanel, LkResizablePanelGroup } from 'lk';

@Component({
  selector: 'app-resizable-demo-with-handle',
  imports: [LkResizablePanelGroup, LkResizablePanel, LkResizableHandle],
  template: `
    <lk-resizable-panel-group
      direction="horizontal"
      class="max-w-md rounded-lg border md:min-w-[450px]"
    >
      <lk-resizable-panel [defaultSize]="50">
        <div class="flex h-[200px] items-center justify-center p-6">
          <span class="font-semibold">One</span>
        </div>
      </lk-resizable-panel>
      <lk-resizable-handle [withHandle]="true" />
      <lk-resizable-panel [defaultSize]="50">
        <lk-resizable-panel-group direction="vertical">
          <lk-resizable-panel [defaultSize]="25">
            <div class="flex h-full items-center justify-center p-6">
              <span class="font-semibold">Two</span>
            </div>
          </lk-resizable-panel>
          <lk-resizable-handle [withHandle]="true" />
          <lk-resizable-panel [defaultSize]="75">
            <div class="flex h-full items-center justify-center p-6">
              <span class="font-semibold">Three</span>
            </div>
          </lk-resizable-panel>
        </lk-resizable-panel-group>
      </lk-resizable-panel>
    </lk-resizable-panel-group>
  `,
})
export class ResizableDemoWithHandleComponent {}
