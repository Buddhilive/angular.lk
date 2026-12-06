import { Component, signal } from '@angular/core';
import { LkButton, LkTranscription, type TranscriptionSegmentData } from 'lk';

@Component({
  selector: 'app-transcription-demo',
  imports: [LkButton, LkTranscription],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center justify-between gap-2">
        <span class="font-mono text-xs text-muted-foreground tabular-nums">
          Playhead: {{ currentTime().toFixed(1) }}s
        </span>
        <button lkButton size="xs" variant="outline" (click)="advance()">Step forward</button>
      </div>
      <div class="rounded-lg border border-border bg-card p-4">
        <lk-transcription
          [segments]="segments"
          [currentTime]="currentTime()"
          (seek)="currentTime.set($event)"
        />
      </div>
    </div>
  `,
})
export class TranscriptionDemoComponent {
  readonly currentTime = signal(2.4);

  readonly segments: TranscriptionSegmentData[] = [
    { text: 'Welcome to angular.lk.', startSecond: 0, endSecond: 2 },
    { text: 'Click any phrase in this transcript', startSecond: 2, endSecond: 5 },
    { text: 'to jump the audio playhead', startSecond: 5, endSecond: 8 },
    { text: 'directly to its timestamp.', startSecond: 8, endSecond: 11 },
  ];

  protected advance(): void {
    this.currentTime.update((t) => (t + 2.5) % 10.5);
  }
}
