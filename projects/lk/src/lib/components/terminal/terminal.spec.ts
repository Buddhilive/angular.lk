import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkTerminal,
  LkTerminalActions,
  LkTerminalClearButton,
  LkTerminalContent,
  LkTerminalCopyButton,
  LkTerminalHeader,
  LkTerminalStatus,
  LkTerminalTitle,
} from './terminal';

describe('LkTerminal', () => {
  it('renders ANSI terminal output, streaming status, and clear action', async () => {
    @Component({
      imports: [
        LkTerminal,
        LkTerminalHeader,
        LkTerminalTitle,
        LkTerminalStatus,
        LkTerminalActions,
        LkTerminalCopyButton,
        LkTerminalClearButton,
        LkTerminalContent,
      ],
      template: `
        <lk-terminal [output]="output()" [isStreaming]="true" (cleared)="output.set('')">
          <lk-terminal-header>
            <lk-terminal-title>vitest</lk-terminal-title>
            <lk-terminal-status />
            <lk-terminal-actions>
              <button lkTerminalCopyButton></button>
              <button lkTerminalClearButton></button>
            </lk-terminal-actions>
          </lk-terminal-header>
          <lk-terminal-content />
        </lk-terminal>
      `,
    })
    class Host {
      readonly output = signal('\u001b[32mPASS\u001b[0m button.spec.ts');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('PASS button.spec.ts');
    expect(root.querySelector('[data-slot="terminal-status"]')).toBeTruthy();

    const clearBtn = root.querySelector('[data-slot="terminal-clear-button"]') as HTMLButtonElement;
    clearBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.output()).toBe('');
  });
});
