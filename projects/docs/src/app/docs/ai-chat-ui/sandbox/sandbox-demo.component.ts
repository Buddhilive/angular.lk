import { Component } from '@angular/core';
import {
  LkCodeBlock,
  LkSandbox,
  LkSandboxContent,
  LkSandboxHeader,
  LkSandboxTabContent,
  LkSandboxTabs,
  LkSandboxTabsBar,
  LkSandboxTabsList,
  LkSandboxTabsTrigger,
} from 'lk';

@Component({
  selector: 'app-sandbox-demo',
  imports: [
    LkCodeBlock,
    LkSandbox,
    LkSandboxHeader,
    LkSandboxContent,
    LkSandboxTabs,
    LkSandboxTabsBar,
    LkSandboxTabsList,
    LkSandboxTabsTrigger,
    LkSandboxTabContent,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-sandbox [open]="true">
        <lk-sandbox-header title="sparkline.component.ts" state="output-available" />
        <lk-sandbox-content>
          <lk-sandbox-tabs>
            <lk-sandbox-tabs-bar>
              <lk-sandbox-tabs-list>
                <button lkSandboxTabsTrigger value="code">Code</button>
                <button lkSandboxTabsTrigger value="preview">Output</button>
              </lk-sandbox-tabs-list>
            </lk-sandbox-tabs-bar>
            <lk-sandbox-tab-content value="code">
              <lk-code-block
                code="export const points = [14, 28, 22, 40, 36, 54];"
                language="typescript"
              />
            </lk-sandbox-tab-content>
            <lk-sandbox-tab-content value="preview">
              <div class="rounded-md border border-border bg-muted/30 p-4 text-sm">
                Rendered 6 data points (min: 14, max: 54).
              </div>
            </lk-sandbox-tab-content>
          </lk-sandbox-tabs>
        </lk-sandbox-content>
      </lk-sandbox>
    </div>
  `,
})
export class SandboxDemoComponent {}
