import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  Directive,
  inject,
  InjectionToken,
  input,
  model,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { CheckIcon, ChevronsUpDownIcon, LucideAngularModule, MicIcon } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import {
  createCommandState,
  LK_COMMAND_CONTEXT,
  LkCommandEmpty,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
} from '../command';
import {
  LK_POPOVER_CONTEXT,
  LkPopoverContent,
  type LkPopoverContext,
  LkPopoverTrigger,
} from '../popover';

export interface MicDeviceItem {
  readonly deviceId: string;
  readonly label: string;
}

export interface LkMicSelectorContext {
  readonly value: () => string;
  readonly setValue: (id: string) => void;
  readonly devices: () => readonly MicDeviceItem[];
  readonly selectedDevice: () => MicDeviceItem | undefined;
  readonly close: () => void;
}

export const LK_MIC_SELECTOR_CONTEXT = new InjectionToken<LkMicSelectorContext>(
  'LK_MIC_SELECTOR_CONTEXT',
);

/**
 * Searchable audio input device selector using `navigator.mediaDevices.enumerateDevices()` with custom device fallback.
 */
@Component({
  selector: 'lk-mic-selector',
  providers: [
    {
      provide: LK_MIC_SELECTOR_CONTEXT,
      useFactory: () => inject(LkMicSelector).context,
    },
    {
      provide: LK_POPOVER_CONTEXT,
      useFactory: () => inject(LkMicSelector).popoverContext,
    },
  ],
  host: {
    'data-slot': 'mic-selector',
    class: 'inline-block',
  },
  template: `<ng-content />`,
})
export class LkMicSelector implements OnInit {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  readonly value = model<string>('');
  readonly open = model<boolean>(false);
  readonly devices = input<readonly MicDeviceItem[] | undefined>(undefined);

  private readonly discoveredDevices = signal<readonly MicDeviceItem[]>([]);
  private readonly triggerEl = signal<HTMLElement | null>(null);
  private readonly customAnchorEl = signal<HTMLElement | null>(null);

  readonly resolvedDevices = computed(
    () => this.devices() ?? this.discoveredDevices(),
  );

  readonly selectedDevice = computed(() =>
    this.resolvedDevices().find((d) => d.deviceId === this.value()),
  );

  readonly context: LkMicSelectorContext = {
    value: () => this.value(),
    setValue: (id: string) => {
      this.value.set(id);
      this.open.set(false);
    },
    devices: () => this.resolvedDevices(),
    selectedDevice: () => this.selectedDevice(),
    close: () => this.open.set(false),
  };

  readonly popoverContext: LkPopoverContext = {
    open: this.open.asReadonly(),
    anchorEl: computed(() => this.customAnchorEl() ?? this.triggerEl()),
    setOpen: (value: boolean) => this.open.set(value),
    toggle: () => this.open.update((v) => !v),
    registerTrigger: (el: HTMLElement | null) => this.triggerEl.set(el),
    registerAnchor: (el: HTMLElement | null) => this.customAnchorEl.set(el),
    restoreFocus: () => {
      const el = this.triggerEl();
      if (el && typeof el.focus === 'function' && el.isConnected) {
        el.focus();
      }
    },
  };

  ngOnInit(): void {
    if (!this.isBrowser || this.devices() !== undefined) return;
    void this.refreshDevices();

    const mediaDevices = navigator.mediaDevices;
    if (mediaDevices?.addEventListener) {
      const listener = () => void this.refreshDevices();
      mediaDevices.addEventListener('devicechange', listener);
      this.destroyRef.onDestroy(() =>
        mediaDevices.removeEventListener('devicechange', listener),
      );
    }
  }

  private async refreshDevices(): Promise<void> {
    try {
      const list = await navigator.mediaDevices?.enumerateDevices?.();
      if (!list) return;
      const mics = list
        .filter((d) => d.kind === 'audioinput')
        .map((d, idx) => ({
          deviceId: d.deviceId || `mic-${idx + 1}`,
          label: d.label || `Microphone ${idx + 1}`,
        }));
      this.discoveredDevices.set(mics);
      if (!this.value() && mics.length > 0) {
        this.value.set(mics[0].deviceId);
      }
    } catch {
      // Ignore permission or API errors in sandboxed iframes
    }
  }
}

@Component({
  selector: 'button[lkMicSelectorTrigger], lk-mic-selector-trigger',
  imports: [LucideAngularModule],
  hostDirectives: [LkPopoverTrigger],
  host: {
    'data-slot': 'mic-selector-trigger',
    type: 'button',
    '[class]': 'hostClass()',
  },
  template: `
    <lucide-icon [img]="MicIcon" class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
    <span class="min-w-0 flex-1 truncate text-left">
      <ng-content>
        {{ ctx.selectedDevice()?.label ?? 'Select microphone...' }}
      </ng-content>
    </span>
    <lucide-icon [img]="ChevronsUpDownIcon" class="size-3.5 shrink-0 opacity-50" aria-hidden="true" />
  `,
})
export class LkMicSelectorTrigger {
  protected readonly ctx = inject(LK_MIC_SELECTOR_CONTEXT);
  protected readonly MicIcon = MicIcon;
  protected readonly ChevronsUpDownIcon = ChevronsUpDownIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: 'outline', size: 'sm' }),
      'justify-between gap-2 font-normal',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-mic-selector-value',
  host: {
    'data-slot': 'mic-selector-value',
    '[class]': 'hostClass()',
  },
  template: `{{ ctx.selectedDevice()?.label || placeholder() }}`,
})
export class LkMicSelectorValue {
  protected readonly ctx = inject(LK_MIC_SELECTOR_CONTEXT);
  readonly placeholder = input<string>('Select microphone...');
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('truncate', this.class()));
}

@Component({
  selector: 'lk-mic-selector-content',
  imports: [LkPopoverContent],
  providers: [
    {
      provide: LK_COMMAND_CONTEXT,
      useFactory: () => inject(LkMicSelectorContent).commandContext,
    },
  ],
  template: `
    <lk-popover-content [class]="contentClass()" align="start">
      <div
        data-slot="command"
        class="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground"
      >
        <ng-content />
      </div>
    </lk-popover-content>
  `,
})
export class LkMicSelectorContent {
  readonly class = input<string>('');
  readonly commandContext = createCommandState('lk-mic-cmd');
  protected readonly contentClass = computed(() => cn('w-72 p-0', this.class()));
}

@Component({
  selector: 'lk-mic-selector-input',
  imports: [LkCommandInput],
  template: `<lk-command-input [placeholder]="placeholder()" ariaLabel="Search microphones" />`,
})
export class LkMicSelectorInput {
  readonly placeholder = input<string>('Search microphones...');
}

@Component({
  selector: 'lk-mic-selector-list',
  imports: [LkCommandList],
  template: `
    <lk-command-list>
      <ng-content />
    </lk-command-list>
  `,
})
export class LkMicSelectorList {}

@Component({
  selector: 'lk-mic-selector-empty',
  imports: [LkCommandEmpty],
  template: `<lk-command-empty><ng-content>No microphones found.</ng-content></lk-command-empty>`,
})
export class LkMicSelectorEmpty {}

@Component({
  selector: 'lk-mic-selector-item',
  imports: [LkCommandItem, LucideAngularModule],
  template: `
    <lk-command-item [value]="value()" (select)="onSelect()">
      <span class="min-w-0 flex-1 truncate">
        <ng-content />
      </span>
      @if (isSelected()) {
        <lucide-icon [img]="CheckIcon" class="ml-auto size-4 shrink-0" aria-hidden="true" />
      }
    </lk-command-item>
  `,
})
export class LkMicSelectorItem {
  protected readonly ctx = inject(LK_MIC_SELECTOR_CONTEXT);
  private readonly popoverCtx = inject(LK_POPOVER_CONTEXT, { optional: true });
  protected readonly CheckIcon = CheckIcon;

  readonly value = input.required<string>();
  protected readonly isSelected = computed(() => this.ctx.value() === this.value());

  protected onSelect(): void {
    this.ctx.setValue(this.value());
    this.popoverCtx?.setOpen(false);
  }
}

@Directive({
  selector: 'lk-mic-selector-label, [lkMicSelectorLabel]',
  host: {
    'data-slot': 'mic-selector-label',
    '[class]': 'hostClass()',
  },
})
export class LkMicSelectorLabel {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('truncate text-sm', this.class()));
}
