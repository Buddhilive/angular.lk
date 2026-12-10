import { isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { LucideDynamicIcon, LucideMic, LucideSquare } from '@lucide/angular';
import { cn } from '../../utils/cn';
import { type ButtonSize, type ButtonVariant, buttonVariants } from '../button';

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: ((event: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  start(): void;
  stop(): void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

/**
 * Voice-to-text microphone input button supporting Web Speech API with `MediaRecorder` fallback.
 */
@Component({
  selector: 'lk-speech-input',
  imports: [LucideDynamicIcon],
  host: {
    'data-slot': 'speech-input',
    class: 'relative inline-flex items-center justify-center',
  },
  template: `
    @if (isListening()) {
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 animate-ping rounded-full bg-primary/25 motion-reduce:hidden"
      ></span>
    }
    <button
      type="button"
      [class]="buttonClass()"
      [disabled]="disabled() || !isSupported()"
      [attr.aria-pressed]="isListening()"
      [attr.aria-label]="isListening() ? 'Stop voice recording' : 'Start voice input'"
      [title]="isSupported() ? (isListening() ? 'Stop recording' : 'Voice input') : 'Speech input not supported in this browser'"
      (click)="toggleListening()"
    >
      <svg [lucideIcon]="isListening() ? SquareIcon : MicIcon" class="size-4" aria-hidden="true" />
      <ng-content />
    </button>
  `,
})
export class LkSpeechInput {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly MicIcon = LucideMic;
  protected readonly SquareIcon = LucideSquare;

  readonly lang = input<string>('en-US');
  readonly variant = input<ButtonVariant>('outline');
  readonly size = input<ButtonSize>('icon-sm');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly transcriptionChange = output<string>();
  readonly audioRecorded = output<Blob>();
  readonly listeningChange = output<boolean>();

  readonly isListening = signal(false);

  readonly isSupported = computed(() => {
    if (!this.isBrowser) return false;
    const win = globalThis as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
      MediaRecorder?: typeof MediaRecorder;
    };
    return Boolean(
      win.SpeechRecognition ||
        win.webkitSpeechRecognition ||
        (win.MediaRecorder && navigator.mediaDevices?.getUserMedia),
    );
  });

  protected readonly buttonClass = computed(() =>
    cn(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      'relative z-10 rounded-full',
      this.isListening() && 'border-destructive text-destructive',
      this.class(),
    ),
  );

  private recognition: SpeechRecognitionLike | null = null;
  private mediaRecorder: MediaRecorder | null = null;
  private mediaStream: MediaStream | null = null;
  private audioChunks: Blob[] = [];

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.stopAll(false);
    });
  }

  protected toggleListening(): void {
    if (!this.isBrowser || this.disabled() || !this.isSupported()) return;
    if (this.isListening()) {
      this.stopAll();
      return;
    }

    const win = globalThis as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition;

    if (SpeechCtor) {
      this.startSpeechRecognition(SpeechCtor);
    } else {
      void this.startMediaRecorderFallback();
    }
  }

  private startSpeechRecognition(Ctor: SpeechRecognitionCtor): void {
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = this.lang();

    rec.onstart = () => {
      this.isListening.set(true);
      this.listeningChange.emit(true);
    };
    rec.onend = () => {
      this.isListening.set(false);
      this.listeningChange.emit(false);
    };
    rec.onerror = () => {
      this.isListening.set(false);
      this.listeningChange.emit(false);
    };
    rec.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          transcript += res[0].transcript;
        }
      }
      if (transcript.trim()) {
        this.transcriptionChange.emit(transcript.trim());
      }
    };

    this.recognition = rec;
    try {
      rec.start();
    } catch {
      this.isListening.set(false);
    }
  }

  private async startMediaRecorderFallback(): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaStream = stream;
      this.audioChunks = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) this.audioChunks.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(this.audioChunks, { type: recorder.mimeType || 'audio/webm' });
        this.audioRecorded.emit(blob);
        this.cleanupStream();
        this.isListening.set(false);
        this.listeningChange.emit(false);
      };
      this.mediaRecorder = recorder;
      recorder.start();
      this.isListening.set(true);
      this.listeningChange.emit(true);
    } catch {
      this.cleanupStream();
      this.isListening.set(false);
      this.listeningChange.emit(false);
    }
  }

  private stopAll(emitEvent = true): void {
    try {
      this.recognition?.stop();
    } catch {
      // ignore
    }
    this.recognition = null;

    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch {
        this.cleanupStream();
      }
    } else {
      this.cleanupStream();
    }
    this.mediaRecorder = null;
    this.isListening.set(false);
    if (emitEvent) {
      this.listeningChange.emit(false);
    }
  }

  private cleanupStream(): void {
    this.mediaStream?.getTracks().forEach((t) => t.stop());
    this.mediaStream = null;
  }
}
