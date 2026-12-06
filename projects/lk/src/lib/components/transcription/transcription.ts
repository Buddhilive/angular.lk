import { Component, computed, forwardRef, inject, InjectionToken, input, output } from '@angular/core';
import { cn } from '../../utils/cn';

export interface TranscriptionSegmentData {
  readonly text: string;
  readonly startSecond: number;
  readonly endSecond: number;
}

export interface LkTranscriptionContext {
  readonly currentTime: () => number;
  readonly emitSeek: (time: number) => void;
}

export const LK_TRANSCRIPTION_CONTEXT = new InjectionToken<LkTranscriptionContext>(
  'LK_TRANSCRIPTION_CONTEXT',
);

/**
 * Synchronized interactive speech transcript container highlighting active spoken segments.
 */
@Component({
  selector: 'lk-transcription',
  imports: [forwardRef(() => LkTranscriptionSegment)],
  providers: [
    {
      provide: LK_TRANSCRIPTION_CONTEXT,
      useFactory: () => inject(LkTranscription).context,
    },
  ],
  host: {
    'data-slot': 'transcription',
    '[class]': 'hostClass()',
  },
  template: `
    @if (segments().length > 0) {
      @for (seg of segments(); track $index) {
        <lk-transcription-segment
          [segment]="seg"
          [index]="$index"
        />{{ ' ' }}
      }
    }
    <ng-content />
  `,
})
export class LkTranscription {
  readonly segments = input<readonly TranscriptionSegmentData[]>([]);
  readonly currentTime = input<number>(0);
  readonly class = input<string>('');
  readonly seek = output<number>();

  protected readonly hostClass = computed(() =>
    cn('flex flex-wrap items-baseline gap-1 text-sm leading-relaxed', this.class()),
  );

  readonly context: LkTranscriptionContext = {
    currentTime: () => this.currentTime(),
    emitSeek: (time: number) => this.seek.emit(time),
  };
}

@Component({
  selector: 'lk-transcription-segment',
  host: {
    'data-slot': 'transcription-segment',
    class: 'inline',
  },
  template: `
    <button
      type="button"
      [attr.data-active]="isActive() ? 'true' : null"
      [attr.data-index]="index()"
      [class]="buttonClass()"
      (click)="ctx.emitSeek(segment().startSecond)"
    >
      {{ segment().text }}
    </button>
  `,
})
export class LkTranscriptionSegment {
  protected readonly ctx = inject(LK_TRANSCRIPTION_CONTEXT);

  readonly segment = input.required<TranscriptionSegmentData>();
  readonly index = input<number>(0);
  readonly class = input<string>('');

  protected readonly isActive = computed(() => {
    const t = this.ctx.currentTime();
    const s = this.segment();
    return t >= s.startSecond && t < s.endSecond;
  });

  protected readonly isPast = computed(() => {
    const t = this.ctx.currentTime();
    return t >= this.segment().endSecond;
  });

  protected readonly buttonClass = computed(() =>
    cn(
      'cursor-pointer rounded-xs px-0.5 text-left transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring',
      this.isActive() && 'bg-primary/15 font-medium text-primary',
      !this.isActive() && this.isPast() && 'text-muted-foreground',
      !this.isActive() && !this.isPast() && 'text-foreground/85',
      this.class(),
    ),
  );
}
