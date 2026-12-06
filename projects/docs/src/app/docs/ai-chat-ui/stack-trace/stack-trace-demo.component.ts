import { Component, signal } from '@angular/core';
import {
  LkStackTrace,
  LkStackTraceActions,
  LkStackTraceContent,
  LkStackTraceCopyButton,
  LkStackTraceError,
  LkStackTraceErrorMessage,
  LkStackTraceErrorType,
  LkStackTraceExpandButton,
  LkStackTraceFrames,
  LkStackTraceHeader,
} from 'lk';

@Component({
  selector: 'app-stack-trace-demo',
  imports: [
    LkStackTrace,
    LkStackTraceHeader,
    LkStackTraceError,
    LkStackTraceErrorType,
    LkStackTraceErrorMessage,
    LkStackTraceActions,
    LkStackTraceCopyButton,
    LkStackTraceExpandButton,
    LkStackTraceContent,
    LkStackTraceFrames,
  ],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-stack-trace [trace]="sampleTrace" (fileClick)="lastFile.set($event.filePath + ':' + $event.lineNumber)">
        <lk-stack-trace-header>
          <lk-stack-trace-error>
            <lk-stack-trace-error-type />
            <lk-stack-trace-error-message />
          </lk-stack-trace-error>
          <lk-stack-trace-actions>
            <button lkStackTraceCopyButton></button>
            <button lkStackTraceExpandButton></button>
          </lk-stack-trace-actions>
        </lk-stack-trace-header>
        <lk-stack-trace-content>
          <lk-stack-trace-frames />
        </lk-stack-trace-content>
      </lk-stack-trace>
      @if (lastFile()) {
        <p class="text-xs text-muted-foreground">
          Selected frame: <span class="font-mono text-foreground">{{ lastFile() }}</span>
        </p>
      }
    </div>
  `,
})
export class StackTraceDemoComponent {
  readonly lastFile = signal('');
  readonly sampleTrace = [
    'TypeError: Cannot read properties of undefined (reading "tokens")',
    '    at computeUsage (src/app/chat/context-panel.ts:48:19)',
    '    at submitPrompt (src/app/chat/prompt-store.ts:112:9)',
    '    at executeEffect (node_modules/@angular/core/fesm2022/signals.mjs:410:12)',
    '    at flushEffects (node_modules/@angular/core/fesm2022/core.mjs:1842:5)',
  ].join('\n');
}
