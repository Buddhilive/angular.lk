import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkTool, LkToolContent, LkToolHeader, LkToolInput, LkToolOutput, type ToolState } from './tool';

describe('LkTool', () => {
  it('renders tool header state, JSON input, and output/error slots', async () => {
    @Component({
      imports: [LkTool, LkToolHeader, LkToolContent, LkToolInput, LkToolOutput],
      template: `
        <lk-tool [(open)]="open">
          <lk-tool-header title="read_file" [state]="state()" />
          <lk-tool-content>
            <lk-tool-input [input]="{ path: 'package.json' }" />
            <lk-tool-output [output]="{ ok: true }" [errorText]="errorText()" />
          </lk-tool-content>
        </lk-tool>
      `,
    })
    class Host {
      readonly open = signal(true);
      readonly state = signal<ToolState>('output-available');
      readonly errorText = signal<string | undefined>(undefined);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('read_file');
    expect(root.textContent).toContain('Completed');
    expect(root.textContent).toContain('package.json');

    fixture.componentInstance.state.set('output-error');
    fixture.componentInstance.errorText.set('Permission denied');
    await fixture.whenStable();

    expect(root.textContent).toContain('Error');
    expect(root.textContent).toContain('Permission denied');
  });
});
