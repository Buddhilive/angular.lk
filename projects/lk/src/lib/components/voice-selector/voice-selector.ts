import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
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
} from '@angular/core';
import {
  AudioLinesIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  LucideAngularModule,
  PauseIcon,
  PlayIcon,
} from 'lucide-angular';
import { isSafeUrl } from '../../services/ai-markdown.service';
import { cn } from '../../utils/cn';
import { type LkModalContext } from '../../utils/dialog-controller';
import { buttonVariants } from '../button';
import {
  createCommandState,
  LK_COMMAND_CONTEXT,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
} from '../command';
import {
  LK_DIALOG_CONTEXT,
  LkDialogContent,
  LkDialogDescription,
  LkDialogHeader,
  LkDialogTitle,
} from '../dialog';

let nextVoiceDialogId = 0;

export interface VoiceSelectorOption {
  readonly id: string;
  readonly name: string;
  readonly attributes?: string;
  readonly previewUrl?: string;
}

export interface LkVoiceSelectorContext {
  readonly value: () => string;
  readonly setValue: (id: string) => void;
  readonly open: () => boolean;
  readonly setOpen: (open: boolean) => void;
}

export const LK_VOICE_SELECTOR_CONTEXT = new InjectionToken<LkVoiceSelectorContext>(
  'LK_VOICE_SELECTOR_CONTEXT',
);

/**
 * Searchable dialog command palette for selecting AI TTS voices with inline audio previews.
 */
@Component({
  selector: 'lk-voice-selector',
  providers: [
    {
      provide: LK_VOICE_SELECTOR_CONTEXT,
      useFactory: () => inject(LkVoiceSelector).context,
    },
    {
      provide: LK_DIALOG_CONTEXT,
      useFactory: () => inject(LkVoiceSelector).dialogContext,
    },
  ],
  host: {
    'data-slot': 'voice-selector',
    class: 'inline-block',
  },
  template: `<ng-content />`,
})
export class LkVoiceSelector {
  readonly value = model<string>('');
  readonly open = model<boolean>(false);

  private readonly uid = ++nextVoiceDialogId;
  private readonly triggerEl = signal<HTMLElement | null>(null);
  private readonly _hasTitle = signal(false);
  private readonly _hasDescription = signal(false);

  readonly context: LkVoiceSelectorContext = {
    value: () => this.value(),
    setValue: (id: string) => {
      this.value.set(id);
      this.open.set(false);
    },
    open: () => this.open(),
    setOpen: (v: boolean) => this.open.set(v),
  };

  readonly dialogContext: LkModalContext = {
    open: this.open.asReadonly(),
    titleId: computed(() => `lk-voice-selector-title-${this.uid}`),
    descriptionId: computed(() => `lk-voice-selector-desc-${this.uid}`),
    hasTitle: this._hasTitle.asReadonly(),
    hasDescription: this._hasDescription.asReadonly(),
    setOpen: (value: boolean) => this.open.set(value),
    registerTrigger: (el: HTMLElement | null) => this.triggerEl.set(el),
    registerTitle: (present: boolean) => this._hasTitle.set(present),
    registerDescription: (present: boolean) => this._hasDescription.set(present),
    restoreFocus: () => {
      const el = this.triggerEl();
      if (el && typeof el.focus === 'function' && el.isConnected) {
        el.focus();
      }
    },
  };
}

@Component({
  selector: 'button[lkVoiceSelectorTrigger], lk-voice-selector-trigger',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'voice-selector-trigger',
    type: 'button',
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': 'ctx.open()',
    '[class]': 'hostClass()',
    '(click)': 'ctx.setOpen(!ctx.open())',
  },
  template: `
    <lucide-icon [img]="AudioLinesIcon" class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
    <span class="min-w-0 flex-1 truncate text-left">
      <ng-content />
    </span>
    <lucide-icon [img]="ChevronsUpDownIcon" class="size-3.5 shrink-0 opacity-50" aria-hidden="true" />
  `,
})
export class LkVoiceSelectorTrigger {
  protected readonly ctx = inject(LK_VOICE_SELECTOR_CONTEXT);
  private readonly dialogCtx = inject(LK_DIALOG_CONTEXT, { optional: true });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly AudioLinesIcon = AudioLinesIcon;
  protected readonly ChevronsUpDownIcon = ChevronsUpDownIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: 'outline', size: 'sm' }),
      'justify-between gap-2 font-normal',
      this.class(),
    ),
  );

  constructor() {
    this.dialogCtx?.registerTrigger(this.el.nativeElement);
  }
}

@Component({
  selector: 'lk-voice-selector-value',
  host: {
    'data-slot': 'voice-selector-value',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx.value() || placeholder() }}</ng-content>`,
})
export class LkVoiceSelectorValue {
  protected readonly ctx = inject(LK_VOICE_SELECTOR_CONTEXT);
  readonly placeholder = input<string>('Select a voice...');
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('truncate', this.class()));
}

@Component({
  selector: 'lk-voice-selector-content',
  imports: [
    LkDialogContent,
    LkDialogHeader,
    LkDialogTitle,
    LkDialogDescription,
  ],
  providers: [
    {
      provide: LK_COMMAND_CONTEXT,
      useFactory: () => inject(LkVoiceSelectorContent).commandContext,
    },
  ],
  template: `
    <lk-dialog-content [class]="contentClass()">
      <lk-dialog-header class="sr-only">
        <lk-dialog-title>{{ title() }}</lk-dialog-title>
        <lk-dialog-description>{{ description() }}</lk-dialog-description>
      </lk-dialog-header>
      <div
        data-slot="command"
        class="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground"
      >
        <ng-content />
      </div>
    </lk-dialog-content>
  `,
})
export class LkVoiceSelectorContent {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dialogCtx = inject(LK_DIALOG_CONTEXT, { optional: true });
  readonly title = input<string>('Select Voice');
  readonly description = input<string>('Choose an AI voice profile');
  readonly class = input<string>('');
  readonly commandContext = createCommandState('lk-voice-cmd');
  protected readonly contentClass = computed(() => cn('overflow-hidden p-0', this.class()));

  constructor() {
    effect(() => {
      if (this.dialogCtx?.open()) {
        queueMicrotask(() => {
          const input = this.el.nativeElement.querySelector<HTMLInputElement>(
            'input[data-slot="command-input"]',
          );
          input?.focus();
        });
      }
    });
  }
}

@Component({
  selector: 'lk-voice-selector-input',
  imports: [LkCommandInput],
  template: `<lk-command-input [placeholder]="placeholder()" ariaLabel="Search voices" />`,
})
export class LkVoiceSelectorInput {
  readonly placeholder = input<string>('Search voices...');
}

@Component({
  selector: 'lk-voice-selector-list',
  imports: [LkCommandList],
  template: `
    <lk-command-list>
      <ng-content />
    </lk-command-list>
  `,
})
export class LkVoiceSelectorList {}

@Component({
  selector: 'lk-voice-selector-empty',
  imports: [LkCommandEmpty],
  template: `<lk-command-empty><ng-content>No voices found.</ng-content></lk-command-empty>`,
})
export class LkVoiceSelectorEmpty {}

@Component({
  selector: 'lk-voice-selector-group',
  imports: [LkCommandGroup],
  template: `
    <lk-command-group [heading]="heading()">
      <ng-content />
    </lk-command-group>
  `,
})
export class LkVoiceSelectorGroup {
  readonly heading = input<string>('');
}

@Component({
  selector: 'lk-voice-selector-item',
  imports: [LkCommandItem, LucideAngularModule],
  template: `
    <lk-command-item [value]="value()" [keywords]="keywords()" (select)="onSelect()">
      <div class="flex min-w-0 flex-1 items-center gap-2">
        <ng-content />
      </div>
      @if (isSelected()) {
        <lucide-icon [img]="CheckIcon" class="ml-auto size-4 shrink-0" aria-hidden="true" />
      }
    </lk-command-item>
  `,
})
export class LkVoiceSelectorItem {
  protected readonly ctx = inject(LK_VOICE_SELECTOR_CONTEXT);
  private readonly dialogCtx = inject(LK_DIALOG_CONTEXT, { optional: true });
  protected readonly CheckIcon = CheckIcon;

  readonly value = input.required<string>();
  readonly keywords = input<string[]>([]);
  readonly select = output<string>();

  protected readonly isSelected = computed(() => this.ctx.value() === this.value());

  protected onSelect(): void {
    this.ctx.setValue(this.value());
    this.select.emit(this.value());
    this.dialogCtx?.setOpen(false);
  }
}

@Directive({
  selector: 'lk-voice-selector-name, [lkVoiceSelectorName]',
  host: {
    'data-slot': 'voice-selector-name',
    '[class]': 'hostClass()',
  },
})
export class LkVoiceSelectorName {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('truncate font-medium text-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-voice-selector-attributes, [lkVoiceSelectorAttributes]',
  host: {
    'data-slot': 'voice-selector-attributes',
    '[class]': 'hostClass()',
  },
})
export class LkVoiceSelectorAttributes {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('text-xs text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'button[lkVoiceSelectorPreview], lk-voice-selector-preview',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'voice-selector-preview',
    type: 'button',
    '[attr.aria-label]': 'playing() ? "Stop voice preview" : "Play voice preview"',
    '[class]': 'hostClass()',
    '(click)': 'toggle($event)',
  },
  template: `<lucide-icon [img]="playing() ? PauseIcon : PlayIcon" class="size-3" aria-hidden="true" />`,
})
export class LkVoiceSelectorPreview {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly PlayIcon = PlayIcon;
  protected readonly PauseIcon = PauseIcon;

  readonly src = input<string | undefined>(undefined);
  readonly class = input<string>('');
  readonly previewClick = output<boolean>();

  readonly playing = signal(false);
  private audio: HTMLAudioElement | null = null;

  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), 'shrink-0', this.class()),
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.audio?.pause();
      this.audio = null;
    });
  }

  protected toggle(event: Event): void {
    event.stopPropagation();
    const next = !this.playing();
    this.playing.set(next);
    this.previewClick.emit(next);

    if (!this.isBrowser) return;
    const url = this.src()?.trim();
    if (!url || !isSafeUrl(url) || typeof Audio === 'undefined') return;

    if (next) {
      this.audio?.pause();
      this.audio = new Audio(url);
      this.audio.onended = () => this.playing.set(false);
      void this.audio.play()?.catch(() => this.playing.set(false));
    } else {
      this.audio?.pause();
    }
  }
}
