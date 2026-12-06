import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  output,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import {
  LucideAngularModule,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  RotateCwIcon,
  Volume2Icon,
  VolumeXIcon,
} from 'lucide-angular';
import { isSafeUrl } from '../../services/ai-markdown.service';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const totalSec = Math.floor(seconds);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export interface LkAudioPlayerContext {
  readonly isPlaying: () => boolean;
  readonly currentTime: () => number;
  readonly duration: () => number;
  readonly volume: () => number;
  readonly muted: () => boolean;
  readonly resolvedSrc: () => string | null;
  readonly registerAudio: (el: HTMLAudioElement | null) => void;
  readonly togglePlay: () => void;
  readonly seekTo: (time: number) => void;
  readonly seekBy: (delta: number) => void;
  readonly setVolume: (vol: number) => void;
  readonly toggleMute: () => void;
  readonly onTimeUpdate: (time: number) => void;
  readonly onLoadedMetadata: (duration: number) => void;
  readonly onPlayStateChange: (playing: boolean) => void;
}

export const LK_AUDIO_PLAYER_CONTEXT = new InjectionToken<LkAudioPlayerContext>(
  'LK_AUDIO_PLAYER_CONTEXT',
);

/**
 * Native `<audio>`-backed AI audio player with playback, seek, scrub, and mute controls.
 */
@Component({
  selector: 'lk-audio-player',
  providers: [
    {
      provide: LK_AUDIO_PLAYER_CONTEXT,
      useFactory: () => inject(LkAudioPlayer).context,
    },
  ],
  host: {
    'data-slot': 'audio-player',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkAudioPlayer {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly src = input<string | undefined>(undefined);
  readonly base64 = input<string | undefined>(undefined);
  readonly mediaType = input<string>('audio/mpeg');
  readonly class = input<string>('');
  readonly timeChange = output<number>();
  readonly ended = output<void>();

  readonly isPlaying = signal(false);
  readonly currentTime = model(0);
  readonly duration = signal(0);
  readonly volume = model(1);
  readonly muted = model(false);

  private audioEl: HTMLAudioElement | null = null;

  protected readonly hostClass = computed(() =>
    cn(
      'flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-2 text-card-foreground',
      this.class(),
    ),
  );

  readonly resolvedSrc = computed(() => {
    const u = this.src()?.trim();
    if (u && isSafeUrl(u)) return u;
    const b64 = this.base64()?.trim();
    if (!b64) return null;
    if (b64.startsWith('data:audio/')) return b64;
    const mime = /^audio\/[a-z0-9.+-]+$/i.test(this.mediaType())
      ? this.mediaType()
      : 'audio/mpeg';
    return `data:${mime};base64,${b64}`;
  });

  readonly context: LkAudioPlayerContext = {
    isPlaying: () => this.isPlaying(),
    currentTime: () => this.currentTime(),
    duration: () => this.duration(),
    volume: () => this.volume(),
    muted: () => this.muted(),
    resolvedSrc: () => this.resolvedSrc(),
    registerAudio: (el) => {
      this.audioEl = el;
      if (el) {
        el.volume = this.volume();
        el.muted = this.muted();
      }
    },
    togglePlay: () => {
      if (!this.isBrowser || !this.audioEl) return;
      if (this.audioEl.paused) {
        void this.audioEl.play()?.catch(() => {
          this.isPlaying.set(false);
        });
      } else {
        this.audioEl.pause();
      }
    },
    seekTo: (time: number) => {
      const dur = this.duration();
      const clamped = Math.max(0, dur > 0 ? Math.min(dur, time) : time);
      this.currentTime.set(clamped);
      this.timeChange.emit(clamped);
      if (this.audioEl) {
        this.audioEl.currentTime = clamped;
      }
    },
    seekBy: (delta: number) => {
      this.context.seekTo(this.currentTime() + delta);
    },
    setVolume: (vol: number) => {
      const clamped = Math.max(0, Math.min(1, vol));
      this.volume.set(clamped);
      if (this.audioEl) {
        this.audioEl.volume = clamped;
        if (clamped > 0 && this.muted()) {
          this.muted.set(false);
          this.audioEl.muted = false;
        }
      }
    },
    toggleMute: () => {
      const next = !this.muted();
      this.muted.set(next);
      if (this.audioEl) {
        this.audioEl.muted = next;
      }
    },
    onTimeUpdate: (time: number) => {
      this.currentTime.set(time);
      this.timeChange.emit(time);
    },
    onLoadedMetadata: (dur: number) => {
      if (Number.isFinite(dur)) {
        this.duration.set(dur);
      }
    },
    onPlayStateChange: (playing: boolean) => {
      this.isPlaying.set(playing);
      if (!playing && this.audioEl && this.audioEl.ended) {
        this.ended.emit();
      }
    },
  };
}

@Component({
  selector: 'lk-audio-player-element',
  host: {
    'data-slot': 'audio-player-element',
    class: 'hidden',
  },
  template: `
    <audio
      #audioEl
      preload="metadata"
      [attr.src]="effectiveSrc()"
      (timeupdate)="ctx.onTimeUpdate(audioEl.currentTime)"
      (loadedmetadata)="ctx.onLoadedMetadata(audioEl.duration)"
      (play)="ctx.onPlayStateChange(true)"
      (pause)="ctx.onPlayStateChange(false)"
      (ended)="ctx.onPlayStateChange(false)"
    ></audio>
  `,
})
export class LkAudioPlayerElement {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  private readonly audioRef = viewChild<ElementRef<HTMLAudioElement>>('audioEl');

  readonly src = input<string | undefined>(undefined);

  protected readonly effectiveSrc = computed(() => {
    const override = this.src()?.trim();
    if (override && isSafeUrl(override)) return override;
    return this.ctx.resolvedSrc();
  });

  constructor() {
    effect(() => {
      this.ctx.registerAudio(this.audioRef()?.nativeElement ?? null);
    });
  }
}

@Directive({
  selector: 'lk-audio-player-control-bar, [lkAudioPlayerControlBar]',
  host: {
    'data-slot': 'audio-player-control-bar',
    '[class]': 'hostClass()',
  },
})
export class LkAudioPlayerControlBar {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex min-w-0 flex-1 items-center gap-1.5', this.class()),
  );
}

@Component({
  selector: 'button[lkAudioPlayerPlayButton], lk-audio-player-play-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'audio-player-play-button',
    type: 'button',
    '[attr.aria-label]': 'ctx.isPlaying() ? "Pause audio" : "Play audio"',
    '[class]': 'hostClass()',
    '(click)': 'ctx.togglePlay()',
  },
  template: `<lucide-icon [img]="ctx.isPlaying() ? PauseIcon : PlayIcon" class="size-4" aria-hidden="true" />`,
})
export class LkAudioPlayerPlayButton {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  protected readonly PlayIcon = PlayIcon;
  protected readonly PauseIcon = PauseIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'shrink-0', this.class()),
  );
}

@Component({
  selector: 'button[lkAudioPlayerSeekBackwardButton], lk-audio-player-seek-backward-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'audio-player-seek-backward-button',
    type: 'button',
    '[attr.aria-label]': '"Seek backward " + seekOffset() + " seconds"',
    '[class]': 'hostClass()',
    '(click)': 'ctx.seekBy(-seekOffset())',
  },
  template: `<lucide-icon [img]="RotateCcwIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkAudioPlayerSeekBackwardButton {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  protected readonly RotateCcwIcon = RotateCcwIcon;
  readonly seekOffset = input<number>(10);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), 'shrink-0', this.class()),
  );
}

@Component({
  selector: 'button[lkAudioPlayerSeekForwardButton], lk-audio-player-seek-forward-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'audio-player-seek-forward-button',
    type: 'button',
    '[attr.aria-label]': '"Seek forward " + seekOffset() + " seconds"',
    '[class]': 'hostClass()',
    '(click)': 'ctx.seekBy(seekOffset())',
  },
  template: `<lucide-icon [img]="RotateCwIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkAudioPlayerSeekForwardButton {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  protected readonly RotateCwIcon = RotateCwIcon;
  readonly seekOffset = input<number>(10);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), 'shrink-0', this.class()),
  );
}

@Component({
  selector: 'lk-audio-player-time-display',
  host: {
    'data-slot': 'audio-player-time-display',
    '[class]': 'hostClass()',
  },
  template: `{{ formatted() }}`,
})
export class LkAudioPlayerTimeDisplay {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  readonly class = input<string>('');
  protected readonly formatted = computed(() => formatAudioTime(this.ctx.currentTime()));
  protected readonly hostClass = computed(() =>
    cn('shrink-0 px-1 font-mono text-xs text-muted-foreground tabular-nums', this.class()),
  );
}

@Component({
  selector: 'lk-audio-player-duration-display',
  host: {
    'data-slot': 'audio-player-duration-display',
    '[class]': 'hostClass()',
  },
  template: `{{ formatted() }}`,
})
export class LkAudioPlayerDurationDisplay {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  readonly class = input<string>('');
  protected readonly formatted = computed(() => formatAudioTime(this.ctx.duration()));
  protected readonly hostClass = computed(() =>
    cn('shrink-0 px-1 font-mono text-xs text-muted-foreground tabular-nums', this.class()),
  );
}

@Component({
  selector: 'lk-audio-player-time-range',
  host: {
    'data-slot': 'audio-player-time-range',
    '[class]': 'hostClass()',
  },
  template: `
    <input
      type="range"
      min="0"
      [max]="ctx.duration() || 100"
      step="0.1"
      [value]="ctx.currentTime()"
      aria-label="Audio timeline"
      class="h-1.5 w-full cursor-pointer accent-primary"
      (input)="onScrub($event)"
    />
  `,
})
export class LkAudioPlayerTimeRange {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex min-w-24 flex-1 items-center px-1', this.class()),
  );

  protected onScrub(event: Event): void {
    const val = Number.parseFloat((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) {
      this.ctx.seekTo(val);
    }
  }
}

@Component({
  selector: 'button[lkAudioPlayerMuteButton], lk-audio-player-mute-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'audio-player-mute-button',
    type: 'button',
    '[attr.aria-label]': 'ctx.muted() ? "Unmute audio" : "Mute audio"',
    '[class]': 'hostClass()',
    '(click)': 'ctx.toggleMute()',
  },
  template: `<lucide-icon [img]="ctx.muted() || ctx.volume() === 0 ? VolumeXIcon : Volume2Icon" class="size-4" aria-hidden="true" />`,
})
export class LkAudioPlayerMuteButton {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  protected readonly Volume2Icon = Volume2Icon;
  protected readonly VolumeXIcon = VolumeXIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), 'shrink-0', this.class()),
  );
}

@Component({
  selector: 'lk-audio-player-volume-range',
  host: {
    'data-slot': 'audio-player-volume-range',
    '[class]': 'hostClass()',
  },
  template: `
    <input
      type="range"
      min="0"
      max="1"
      step="0.05"
      [value]="ctx.muted() ? 0 : ctx.volume()"
      aria-label="Audio volume"
      class="h-1.5 w-16 cursor-pointer accent-primary"
      (input)="onVolume($event)"
    />
  `,
})
export class LkAudioPlayerVolumeRange {
  protected readonly ctx = inject(LK_AUDIO_PLAYER_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('flex items-center px-1', this.class()));

  protected onVolume(event: Event): void {
    const val = Number.parseFloat((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) {
      this.ctx.setVolume(val);
    }
  }
}
