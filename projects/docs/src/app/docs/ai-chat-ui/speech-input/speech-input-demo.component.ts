import { Component, signal } from '@angular/core';
import { LkSpeechInput } from 'lk';

@Component({
  selector: 'app-speech-input-demo',
  imports: [LkSpeechInput],
  template: `
    <div class="flex w-full max-w-md items-center gap-3 rounded-lg border border-border bg-card p-4">
      <lk-speech-input
        lang="en-US"
        (listeningChange)="listening.set($event)"
        (transcriptionChange)="transcript.set($event)"
      />
      <div class="min-w-0 flex-1 text-sm">
        <p class="font-medium text-foreground">
          {{ listening() ? 'Listening...' : 'Click microphone to dictate' }}
        </p>
        <p class="truncate text-xs text-muted-foreground">
          {{ transcript() || 'Recognized transcript appears here when browser speech APIs are enabled.' }}
        </p>
      </div>
    </div>
  `,
})
export class SpeechInputDemoComponent {
  readonly listening = signal(false);
  readonly transcript = signal('');
}
