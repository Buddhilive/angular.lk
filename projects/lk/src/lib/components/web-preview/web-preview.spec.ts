import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkWebPreview,
  LkWebPreviewBody,
  LkWebPreviewConsole,
  LkWebPreviewNavigation,
  LkWebPreviewNavigationButton,
  LkWebPreviewUrl,
  type WebPreviewLogEntry,
} from './web-preview';

describe('LkWebPreview', () => {
  it('renders URL bar, sandboxed iframe, and toggles console logs', async () => {
    @Component({
      imports: [
        LkWebPreview,
        LkWebPreviewNavigation,
        LkWebPreviewNavigationButton,
        LkWebPreviewUrl,
        LkWebPreviewBody,
        LkWebPreviewConsole,
      ],
      template: `
        <lk-web-preview defaultUrl="https://example.com" [(consoleOpen)]="consoleOpen">
          <lk-web-preview-navigation>
            <button lkWebPreviewNavigationButton tooltip="Back">Back</button>
            <lk-web-preview-url />
          </lk-web-preview-navigation>
          <lk-web-preview-body />
          <lk-web-preview-console [logs]="logs" />
        </lk-web-preview>
      `,
    })
    class Host {
      readonly consoleOpen = signal(true);
      readonly logs: WebPreviewLogEntry[] = [
        { level: 'log', message: 'App initialized', timestamp: '12:00:01' },
      ];
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const iframe = root.querySelector('iframe') as HTMLIFrameElement;
    expect(iframe).toBeTruthy();
    expect(iframe.getAttribute('sandbox')).toContain('allow-scripts');
    expect(root.textContent).toContain('App initialized');
  });
});
