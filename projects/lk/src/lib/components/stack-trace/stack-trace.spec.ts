import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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
  parseStackTrace,
} from './stack-trace';

describe('LkStackTrace', () => {
  const sampleTrace = [
    'TypeError: Cannot read properties of undefined',
    '    at renderChart (src/chart.ts:12:4)',
    '    at flushSync (node_modules/@angular/core/index.mjs:100:2)',
  ].join('\n');

  it('parses error header and distinguishes internal frames', () => {
    const parsed = parseStackTrace(sampleTrace);
    expect(parsed.errorType).toBe('TypeError');
    expect(parsed.errorMessage).toBe('Cannot read properties of undefined');
    expect(parsed.frames).toHaveLength(2);
    expect(parsed.frames[0].isInternal).toBe(false);
    expect(parsed.frames[1].isInternal).toBe(true);
  });

  it('renders frames, toggles internal frames, and emits fileClick', async () => {
    @Component({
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
        <lk-stack-trace [trace]="trace" (fileClick)="clicked = $event.filePath">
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
      `,
    })
    class Host {
      readonly trace = sampleTrace;
      clicked = '';
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('TypeError');
    expect(root.textContent).toContain('renderChart');
    expect(root.textContent).toContain('Show 1 internal frames');

    const fileBtn = Array.from(root.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('src/chart.ts:12:4'),
    );
    fileBtn?.click();
    expect(fixture.componentInstance.clicked).toBe('src/chart.ts');
  });
});
