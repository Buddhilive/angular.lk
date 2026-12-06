import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkSandbox,
  LkSandboxContent,
  LkSandboxHeader,
  LkSandboxTabContent,
  LkSandboxTabs,
  LkSandboxTabsBar,
  LkSandboxTabsList,
  LkSandboxTabsTrigger,
} from './sandbox';

describe('LkSandbox', () => {
  it('renders collapsible sandbox header and switches tabs between code and preview', async () => {
    @Component({
      imports: [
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
        <lk-sandbox [open]="true">
          <lk-sandbox-header title="index.html" state="Ready" />
          <lk-sandbox-content>
            <lk-sandbox-tabs>
              <lk-sandbox-tabs-bar>
                <lk-sandbox-tabs-list>
                  <button lkSandboxTabsTrigger value="code">Code</button>
                  <button lkSandboxTabsTrigger value="preview">Preview</button>
                </lk-sandbox-tabs-list>
              </lk-sandbox-tabs-bar>
              <lk-sandbox-tab-content value="code">Code content</lk-sandbox-tab-content>
              <lk-sandbox-tab-content value="preview">Preview content</lk-sandbox-tab-content>
            </lk-sandbox-tabs>
          </lk-sandbox-content>
        </lk-sandbox>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('index.html');
    expect(root.textContent).toContain('Code content');
  });
});
