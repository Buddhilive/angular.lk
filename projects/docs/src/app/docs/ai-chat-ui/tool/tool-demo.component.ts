import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkTool,
  LkToolContent,
  LkToolHeader,
  LkToolInput,
  LkToolOutput,
  type ToolState,
} from 'lk';

@Component({
  selector: 'app-tool-demo',
  imports: [LkButton, LkTool, LkToolHeader, LkToolContent, LkToolInput, LkToolOutput],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button lkButton size="xs" variant="outline" (click)="setState('input-available')">
          Running
        </button>
        <button lkButton size="xs" variant="outline" (click)="setState('output-available')">
          Completed
        </button>
        <button lkButton size="xs" variant="outline" (click)="setState('output-error')">
          Error
        </button>
      </div>
      <lk-tool [(open)]="open">
        <lk-tool-header title="fetch_weather" [state]="state()" />
        <lk-tool-content>
          <lk-tool-input [input]="{ location: 'San Francisco, CA', unit: 'celsius' }" />
          @if (state() === 'output-available') {
            <lk-tool-output [output]="{ temperature: 18, condition: 'Clear sky' }" />
          } @else if (state() === 'output-error') {
            <lk-tool-output errorText="Upstream weather API rate limit exceeded (429)." />
          }
        </lk-tool-content>
      </lk-tool>
    </div>
  `,
})
export class ToolDemoComponent {
  readonly open = signal(true);
  readonly state = signal<ToolState>('output-available');

  protected setState(next: ToolState): void {
    this.state.set(next);
    this.open.set(true);
  }
}
