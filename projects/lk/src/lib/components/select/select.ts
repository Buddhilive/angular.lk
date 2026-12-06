import {
  type ConnectedPosition,
  Overlay,
  type OverlayRef,
} from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  booleanAttribute,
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
  PLATFORM_ID,
  signal,
  type TemplateRef,
  viewChild,
  ViewContainerRef,
  type Signal,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { Check, ChevronDown, ChevronUp, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, nextLkId, provideValueAccessor } from '../../utils/form-control';

export type SelectSize = 'sm' | 'default';

export interface LkSelectOptionEntry {
  readonly value: string;
  readonly label: string;
  readonly disabled: Signal<boolean>;
  readonly focus: () => void;
}

export interface LkSelectContext {
  readonly value: Signal<string | null>;
  readonly open: Signal<boolean>;
  readonly isDisabled: Signal<boolean>;
  readonly invalid: Signal<boolean>;
  readonly listboxId: string;
  readonly triggerEl: Signal<HTMLElement | null>;
  readonly selectedLabel: Signal<string | null>;
  readonly options: Signal<readonly LkSelectOptionEntry[]>;
  readonly setTriggerEl: (el: HTMLElement) => void;
  readonly registerOption: (entry: LkSelectOptionEntry) => () => void;
  readonly setOpen: (open: boolean) => void;
  readonly toggle: () => void;
  readonly selectValue: (val: string) => void;
  readonly focusTrigger: () => void;
  readonly markTouched: () => void;
}

export const LK_SELECT_CONTEXT = new InjectionToken<LkSelectContext>('LK_SELECT_CONTEXT');

const SELECT_POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
];

/**
 * Custom single-select dropdown powered by `@angular/cdk/overlay` with ARIA `listbox`
 * semantics, keyboard navigation, and typeahead.
 * Supports Signal Forms (`FormValueControl`) and Reactive Forms (`ControlValueAccessor`).
 */
@Component({
  selector: 'lk-select',
  providers: [
    provideValueAccessor(LkSelect),
    { provide: LK_SELECT_CONTEXT, useExisting: LkSelect },
  ],
  host: {
    'data-slot': 'select',
    class: 'inline-block',
  },
  template: `<ng-content />`,
})
export class LkSelect
  implements FormValueControl<string | null>, ControlValueAccessor, LkSelectContext
{
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly cva = createCvaAdapter<string | null>();

  readonly value = model<string | null>(null);
  readonly open = model<boolean>(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });

  readonly listboxId = nextLkId('lk-select-listbox');
  readonly triggerEl = signal<HTMLElement | null>(null);
  readonly options = signal<readonly LkSelectOptionEntry[]>([]);
  private readonly optionLabels = signal<Record<string, string>>({});

  readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());
  readonly resolvedInvalid = computed(
    () => this.invalid() || (this.fieldCtx?.invalid() ?? false),
  );
  readonly selectedLabel = computed(() => {
    const v = this.value();
    if (v === null || v === '') return null;
    return this.options().find((o) => o.value === v)?.label ?? this.optionLabels()[v] ?? v;
  });

  setTriggerEl(el: HTMLElement): void {
    this.triggerEl.set(el);
  }

  registerOption(entry: LkSelectOptionEntry): () => void {
    this.options.update((list) => [...list, entry]);
    this.optionLabels.update((map) =>
      map[entry.value] === entry.label ? map : { ...map, [entry.value]: entry.label },
    );
    return () => {
      this.options.update((list) => list.filter((item) => item !== entry));
    };
  }

  setOpen(next: boolean): void {
    if (next && this.isDisabled()) return;
    this.open.set(next);
  }

  toggle(): void {
    this.setOpen(!this.open());
  }

  selectValue(val: string): void {
    if (this.isDisabled()) return;
    this.value.set(val);
    this.cva.onChange(val);
    this.cva.onTouched();
    this.setOpen(false);
    this.focusTrigger();
  }

  focusTrigger(): void {
    this.triggerEl()?.focus();
  }

  markTouched(): void {
    this.cva.onTouched();
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? null);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }
}

@Component({
  selector: 'button[lkSelectTrigger]',
  imports: [LucideAngularModule],
  host: {
    type: 'button',
    role: 'combobox',
    'data-slot': 'select-trigger',
    '[attr.data-size]': 'size()',
    '[attr.data-placeholder]': 'ctx.value() ? null : ""',
    '[attr.aria-expanded]': 'ctx.open()',
    'aria-haspopup': 'listbox',
    '[attr.aria-controls]': 'ctx.open() ? ctx.listboxId : null',
    '[attr.id]': 'resolvedId()',
    '[attr.aria-describedby]': 'resolvedDescribedBy()',
    '[attr.aria-invalid]': 'resolvedInvalid() ? "true" : null',
    '[attr.disabled]': 'ctx.isDisabled() ? "" : null',
    '[class]': 'hostClasses()',
    '(click)': 'ctx.toggle()',
    '(keydown)': 'onKeyDown($event)',
    '(blur)': 'ctx.markTouched()',
  },
  template: `
    <ng-content />
    <lucide-icon [img]="chevronDownIcon" [size]="16" class="opacity-50" aria-hidden="true" />
  `,
})
export class LkSelectTrigger {
  protected readonly ctx = inject(LK_SELECT_CONTEXT);
  private readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly chevronDownIcon = ChevronDown;

  readonly size = input<SelectSize>('default');
  readonly id = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedId = computed(() => this.id() ?? this.fieldCtx?.controlId() ?? null);
  protected readonly resolvedDescribedBy = computed(() => this.fieldCtx?.describedBy() ?? null);
  protected readonly resolvedInvalid = computed(
    () => this.ctx.invalid() || (this.fieldCtx?.invalid() ?? false),
  );

  protected readonly hostClasses = computed(() =>
    cn(
      "flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
      this.class(),
    ),
  );

  constructor() {
    this.ctx.setTriggerEl(this.el.nativeElement);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (this.ctx.isDisabled()) return;
    if (
      event.key === 'ArrowDown' ||
      event.key === 'ArrowUp' ||
      event.key === 'Enter' ||
      event.key === ' '
    ) {
      if (!this.ctx.open()) {
        event.preventDefault();
        this.ctx.setOpen(true);
      }
    } else if (event.key === 'Escape' && this.ctx.open()) {
      event.preventDefault();
      this.ctx.setOpen(false);
    }
  }
}

@Component({
  selector: 'lk-select-value, [lkSelectValue]',
  host: {
    'data-slot': 'select-value',
    '[class]': 'hostClasses()',
  },
  template: `{{ ctx.selectedLabel() ?? placeholder() }}`,
})
export class LkSelectValue {
  protected readonly ctx = inject(LK_SELECT_CONTEXT);
  readonly placeholder = input<string>('Select...');
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('truncate', this.class()));
}

@Component({
  selector: 'lk-select-content',
  imports: [LucideAngularModule],
  template: `
    <ng-template #panelTpl>
      <div
        data-slot="select-content"
        [attr.data-state]="ctx.open() ? 'open' : 'closed'"
        [class]="panelClasses()"
        (keydown)="onListboxKeyDown($event)"
      >
        @if (canScrollUp()) {
          <button
            type="button"
            tabindex="-1"
            data-slot="select-scroll-up-button"
            class="flex w-full cursor-default items-center justify-center py-1 text-muted-foreground hover:text-foreground"
            aria-label="Scroll up"
            (click)="scrollListbox(-120)"
          >
            <lucide-icon [img]="chevronUpIcon" [size]="14" />
          </button>
        }
        <div
          #listboxEl
          role="listbox"
          tabindex="-1"
          [id]="ctx.listboxId"
          class="max-h-72 overflow-x-hidden overflow-y-auto p-1 outline-none"
          (scroll)="updateScrollIndicators()"
        >
          <ng-content />
        </div>
        @if (canScrollDown()) {
          <button
            type="button"
            tabindex="-1"
            data-slot="select-scroll-down-button"
            class="flex w-full cursor-default items-center justify-center py-1 text-muted-foreground hover:text-foreground"
            aria-label="Scroll down"
            (click)="scrollListbox(120)"
          >
            <lucide-icon [img]="chevronDownIcon" [size]="14" />
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class LkSelectContent {
  protected readonly ctx = inject(LK_SELECT_CONTEXT);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly chevronUpIcon = ChevronUp;
  protected readonly chevronDownIcon = ChevronDown;

  private readonly panelTpl = viewChild.required<TemplateRef<unknown>>('panelTpl');
  private readonly listboxEl = viewChild<ElementRef<HTMLElement>>('listboxEl');
  private overlayRef: OverlayRef | null = null;
  private activeIndex = 0;

  protected readonly canScrollUp = signal(false);
  protected readonly canScrollDown = signal(false);

  readonly class = input<string>('');

  protected readonly panelClasses = computed(() =>
    cn(
      'relative z-50 flex min-w-[8rem] flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95',
      this.class(),
    ),
  );

  constructor() {
    effect(() => {
      const isOpen = this.ctx.open();
      if (!isPlatformBrowser(this.platformId)) return;
      if (isOpen) {
        this.attachOverlay();
      } else {
        this.detachOverlay();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.overlayRef?.dispose();
      this.overlayRef = null;
    });
  }

  protected updateScrollIndicators(): void {
    const el = this.listboxEl()?.nativeElement;
    if (!el) {
      this.canScrollUp.set(false);
      this.canScrollDown.set(false);
      return;
    }
    this.canScrollUp.set(el.scrollTop > 1);
    this.canScrollDown.set(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
  }

  protected scrollListbox(deltaY: number): void {
    const el = this.listboxEl()?.nativeElement;
    if (!el) return;
    el.scrollBy({ top: deltaY, behavior: 'smooth' });
  }

  protected onListboxKeyDown(event: KeyboardEvent): void {
    const enabled = this.ctx.options().filter((o) => !o.disabled());
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.ctx.setOpen(false);
      this.ctx.focusTrigger();
      return;
    }
    if (enabled.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex + 1) % enabled.length;
      enabled[this.activeIndex].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex - 1 + enabled.length) % enabled.length;
      enabled[this.activeIndex].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.activeIndex = 0;
      enabled[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      this.activeIndex = enabled.length - 1;
      enabled[this.activeIndex].focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const target = enabled[this.activeIndex];
      if (target) this.ctx.selectValue(target.value);
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      const ch = event.key.toLowerCase();
      const matchIdx = enabled.findIndex((o) => o.label.toLowerCase().startsWith(ch));
      if (matchIdx !== -1) {
        this.activeIndex = matchIdx;
        enabled[matchIdx].focus();
      }
    }
  }

  private attachOverlay(): void {
    const trigger = this.ctx.triggerEl();
    if (!trigger) return;

    if (!this.overlayRef) {
      const positionStrategy = this.overlay
        .position()
        .flexibleConnectedTo(trigger)
        .withPositions(SELECT_POSITIONS)
        .withPush(true);

      this.overlayRef = this.overlay.create({
        positionStrategy,
        scrollStrategy: this.overlay.scrollStrategies.reposition(),
        hasBackdrop: true,
        backdropClass: 'cdk-overlay-transparent-backdrop',
        minWidth: trigger.getBoundingClientRect().width || 128,
      });

      this.overlayRef.backdropClick().subscribe(() => {
        this.ctx.setOpen(false);
        this.ctx.focusTrigger();
      });

      this.overlayRef.keydownEvents().subscribe((e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.ctx.setOpen(false);
          this.ctx.focusTrigger();
        }
      });
    }

    const triggerWidth = trigger.getBoundingClientRect().width || 128;
    this.overlayRef.updateSize({ minWidth: triggerWidth });

    if (!this.overlayRef.hasAttached()) {
      const portal = new TemplatePortal(this.panelTpl(), this.vcr);
      this.overlayRef.attach(portal);
      queueMicrotask(() => {
        const enabled = this.ctx.options().filter((o) => !o.disabled());
        const selectedIdx = enabled.findIndex((o) => o.value === this.ctx.value());
        this.activeIndex = selectedIdx >= 0 ? selectedIdx : 0;
        if (enabled[this.activeIndex]) {
          enabled[this.activeIndex].focus();
        } else {
          this.listboxEl()?.nativeElement.focus();
        }
        this.updateScrollIndicators();
      });
    }
  }

  private detachOverlay(): void {
    this.canScrollUp.set(false);
    this.canScrollDown.set(false);
    if (this.overlayRef?.hasAttached()) {
      this.overlayRef.detach();
    }
  }
}

@Directive({
  selector: 'lk-select-group, [lkSelectGroup]',
  host: {
    role: 'group',
    'data-slot': 'select-group',
    '[class]': 'hostClasses()',
  },
})
export class LkSelectGroup {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('block', this.class()));
}

@Directive({
  selector: 'lk-select-label, [lkSelectLabel]',
  host: {
    'data-slot': 'select-label',
    '[class]': 'hostClasses()',
  },
})
export class LkSelectLabel {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('block px-2 py-1.5 text-xs text-muted-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-select-separator, [lkSelectSeparator]',
  host: {
    role: 'separator',
    'data-slot': 'select-separator',
    '[class]': 'hostClasses()',
  },
})
export class LkSelectSeparator {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('pointer-events-none -mx-1 my-1 block h-px bg-border', this.class()),
  );
}

@Component({
  selector: 'lk-select-item',
  imports: [LucideAngularModule],
  host: {
    role: 'option',
    'data-slot': 'select-item',
    '[attr.tabindex]': 'disabled() ? null : -1',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-selected]': 'isSelected() ? "" : null',
    '[class]': 'hostClasses()',
    '(click)': 'onSelect()',
  },
  template: `
    <span
      data-slot="select-item-indicator"
      class="absolute right-2 flex size-3.5 items-center justify-center"
      aria-hidden="true"
    >
      @if (isSelected()) {
        <lucide-icon [img]="checkIcon" [size]="16" />
      }
    </span>
    <span class="flex items-center gap-2"><ng-content /></span>
  `,
})
export class LkSelectItem {
  private readonly ctx = inject(LK_SELECT_CONTEXT);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly checkIcon = Check;

  readonly value = input.required<string>();
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly isSelected = computed(() => this.ctx.value() === this.value());
  protected readonly hostClasses = computed(() =>
    cn(
      "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
      this.class(),
    ),
  );

  constructor() {
    afterNextRender(() => {
      const text = this.label() ?? this.el.nativeElement.textContent?.trim() ?? this.value();
      const unregister = this.ctx.registerOption({
        value: this.value(),
        label: text,
        disabled: this.disabled,
        focus: () => this.el.nativeElement.focus(),
      });
      this.destroyRef.onDestroy(unregister);
    });
  }

  protected onSelect(): void {
    if (!this.disabled()) {
      this.ctx.selectValue(this.value());
    }
  }
}
