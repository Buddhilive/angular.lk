import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkTerminal,
  LkTerminalActions,
  LkTerminalClearButton,
  LkTerminalContent,
  LkTerminalCopyButton,
  LkTerminalHeader,
  LkTerminalStatus,
  LkTerminalTitle,
} from 'lk';

const SAMPLE_OUTPUT = [
  '\u001b[36m>\u001b[0m ng test lk --watch=false',
  '\u001b[32mPASS\u001b[0m projects/lk/src/lib/components/code-block/code-block.spec.ts',
  '\u001b[32mPASS\u001b[0m projects/lk/src/lib/components/terminal/terminal.spec.ts',
  '\u001b[33mINFO\u001b[0m 106 test files passed in 4.18s',
].join('\n');

@Component({
  selector: 'app-terminal-demo',
  imports: [
    LkButton,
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
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-2">
        <button lkButton size="xs" variant="outline" (click)="streaming.set(!streaming())">
          {{ streaming() ? 'Stop stream' : 'Simulate stream' }}
        </button>
        <button lkButton size="xs" variant="ghost" (click)="restore()">Restore sample</button>
      </div>
      <lk-terminal [output]="output()" [isStreaming]="streaming()" (cleared)="output.set('')">
        <lk-terminal-header>
          <lk-terminal-title>vitest — angular.lk</lk-terminal-title>
          <lk-terminal-status />
          <lk-terminal-actions>
            <button lkTerminalCopyButton></button>
            <button lkTerminalClearButton></button>
          </lk-terminal-actions>
        </lk-terminal-header>
        <lk-terminal-content />
      </lk-terminal>
    </div>
  `,
})
export class TerminalDemoComponent {
  readonly output = signal(SAMPLE_OUTPUT);
  readonly streaming = signal(true);

  protected restore(): void {
    this.output.set(SAMPLE_OUTPUT);
  }
}
