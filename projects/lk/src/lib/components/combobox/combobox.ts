import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  Component,
  computed,
  contentChildren,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  signal,
  TemplateRef,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { Check, ChevronDown, LucideAngularModule, X } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LK_FIELD_CONTEXT } from '../../utils/field-context';
import { createCvaAdapter, nextLkId, provideValueAccessor } from '../../utils/form-control';
import { buildConnectedPositions } from '../../utils/overlay-positions';

export type ComboboxValue = string | string[] | null;

export interface LkComboboxContext {
  id: string;
  listboxId: string;
  open: ReturnType<typeof model<boolean>>;
  multiple: () => boolean;
  value: ReturnType<typeof model<ComboboxValue>>;
  query: ReturnType<typeof signal<string>>;
  isFiltering: ReturnType<typeof signal<boolean>>;
  activeValue: ReturnType<typeof signal<string | null>>;
  activeId: ReturnType<typeof signal<string | null>>;
  isDisabled: () => boolean;
  visibleCount: () => number;
  openOverlay: () => void;
  closeOverlay: (restoreFocus?: boolean) => void;
  toggleItem: (val: string) => void;
  clear: () => void;
  isSelected: (val: string) => boolean;
  registerInputEl: (el: HTMLInputElement) => void;
  moveActive: (delta: 1 | -1) => void;
  selectActive: () => void;
}

export const LK_COMBOBOX_CONTEXT = new InjectionToken<LkComboboxContext>('LK_COMBOBOX_CONTEXT');

@Component({
  selector: 'lk-combobox-item',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'combobox-item',
    '[id]': 'itemId',
    role: 'option',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-disabled]': "disabled() ? 'true' : null",
    '[attr.data-selected]': "isSelected() ? 'true' : null",
    '[attr.data-highlighted]': "isActive() ? 'true' : null",
    '[attr.data-disabled]': "disabled() ? 'true' : null",
    '[hidden]': '!matchesQuery()',
    '[class]': 'hostClass()',
    '(click)': 'onSelect()',
    '(mouseenter)': 'onHover()',
  },
  template: `
    <span class="flex-1 truncate"><ng-content /></span>
    @if (isSelected()) {
      <lucide-icon [img]="checkIcon" class="ml-auto size-4 shrink-0" aria-hidden="true" />
    }
  `,
})
export class LkComboboxItem {
  protected readonly ctx = inject(LK_COMBOBOX_CONTEXT);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly value = input.required<string>();
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  readonly itemId = nextLkId('lk-cb-item');
  protected readonly checkIcon = Check;

  readonly textLabel = computed(
    () => this.label() ?? this.el.nativeElement.textContent?.trim() ?? this.value(),
  );

  readonly matchesQuery = computed(() => {
    if (!this.ctx.isFiltering()) return true;
    const q = this.ctx.query().trim().toLowerCase();
    if (!q) return true;
    return (
      this.textLabel().toLowerCase().includes(q) || this.value().toLowerCase().includes(q)
    );
  });

  protected readonly isSelected = computed(() => this.ctx.isSelected(this.value()));
  protected readonly isActive = computed(() => this.ctx.activeValue() === this.value());

  protected readonly hostClass = computed(() =>
    cn(
      'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none',
      'hover:bg-accent hover:text-accent-foreground',
      'data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      this.class(),
    ),
  );

  protected onSelect(): void {
    if (this.disabled()) return;
    this.ctx.toggleItem(this.value());
  }

  protected onHover(): void {
    if (this.disabled()) return;
    this.ctx.activeValue.set(this.value());
    this.ctx.activeId.set(this.itemId);
  }
}

@Component({
  selector: 'lk-combobox-group',
  host: {
    'data-slot': 'combobox-group',
    role: 'group',
    '[hidden]': '!hasVisibleItems()',
    '[class]': 'hostClass()',
  },
  template: `
    @if (label()) {
      <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{{ label() }}</div>
    }
    <ng-content />
  `,
})
export class LkComboboxGroup {
  readonly label = input<string>('');
  readonly class = input<string>('');
  private readonly items = contentChildren(LkComboboxItem, { descendants: true });

  protected readonly hasVisibleItems = computed(() =>
    this.items().some((item) => item.matchesQuery()),
  );

  protected readonly hostClass = computed(() => cn('block p-1', this.class()));
}

@Component({
  selector: 'lk-combobox-empty',
  host: {
    'data-slot': 'combobox-empty',
    '[hidden]': 'ctx.visibleCount() > 0',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>No results found.</ng-content>`,
})
export class LkComboboxEmpty {
  protected readonly ctx = inject(LK_COMBOBOX_CONTEXT);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('block py-6 text-center text-sm text-muted-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-combobox-list',
  host: {
    'data-slot': 'combobox-list',
    role: 'listbox',
    '[id]': 'ctx.listboxId',
    '[attr.aria-multiselectable]': "ctx.multiple() ? 'true' : null",
    '[class]': 'hostClass()',
  },
})
export class LkComboboxList {
  protected readonly ctx = inject(LK_COMBOBOX_CONTEXT);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('max-h-72 overflow-y-auto p-1', this.class()),
  );
}

@Component({
  selector: 'lk-combobox-content',
  template: `
    <ng-template #portalContent>
      <div
        data-slot="combobox-content"
        [class]="contentClass()"
        (mousedown)="$event.preventDefault()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class LkComboboxContent {
  readonly class = input<string>('');
  readonly portalTemplate = viewChild.required<TemplateRef<unknown>>('portalContent');

  protected readonly contentClass = computed(() =>
    cn(
      'z-50 min-w-[var(--lk-cb-width,12rem)] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-combobox-input',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'combobox-input-wrapper',
    '[class]': 'wrapperClass()',
  },
  template: `
    <input
      #inputEl
      type="text"
      data-slot="combobox-input"
      role="combobox"
      autocomplete="off"
      [id]="inputId()"
      [placeholder]="placeholder()"
      [value]="ctx.query()"
      [disabled]="ctx.isDisabled()"
      [attr.aria-expanded]="ctx.open() ? 'true' : 'false'"
      [attr.aria-controls]="ctx.listboxId"
      [attr.aria-activedescendant]="ctx.open() ? ctx.activeId() : null"
      [attr.aria-describedby]="fieldCtx?.describedBy() ?? null"
      [attr.aria-invalid]="fieldCtx?.invalid() ? 'true' : null"
      class="flex h-9 w-full bg-transparent px-3 py-1 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      (focus)="onFocus()"
      (input)="onInput($event)"
      (keydown)="onKeydown($event)"
    />
    @if (showClear() && hasSelection()) {
      <button
        type="button"
        data-slot="combobox-clear"
        aria-label="Clear selection"
        [disabled]="ctx.isDisabled()"
        class="inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        (click)="onClear($event)"
      >
        <lucide-icon [img]="xIcon" class="size-3.5" aria-hidden="true" />
      </button>
    }
    @if (showTrigger()) {
      <button
        type="button"
        data-slot="combobox-trigger"
        tabindex="-1"
        aria-label="Toggle options"
        [disabled]="ctx.isDisabled()"
        class="inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
        (click)="onToggle($event)"
      >
        <lucide-icon [img]="chevronIcon" class="size-4" aria-hidden="true" />
      </button>
    }
  `,
})
export class LkComboboxInput {
  protected readonly ctx = inject(LK_COMBOBOX_CONTEXT);
  protected readonly fieldCtx = inject(LK_FIELD_CONTEXT, { optional: true });
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('inputEl');

  readonly placeholder = input<string>('Select...');
  readonly showTrigger = input<boolean>(true);
  readonly showClear = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly xIcon = X;
  protected readonly chevronIcon = ChevronDown;

  protected readonly inputId = computed(() => this.fieldCtx?.controlId() ?? this.ctx.id);

  protected readonly hasSelection = computed(() => {
    const v = this.ctx.value();
    return Array.isArray(v) ? v.length > 0 : v !== null && v !== '';
  });

  protected readonly wrapperClass = computed(() =>
    cn(
      'flex w-full items-center rounded-md border border-input bg-transparent pr-1 shadow-xs transition-colors focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50',
      this.class(),
    ),
  );

  constructor() {
    effect(() => {
      const el = this.inputEl().nativeElement;
      this.ctx.registerInputEl(el);
    });
  }

  protected onFocus(): void {
    if (!this.ctx.isDisabled() && !this.ctx.open()) {
      this.ctx.openOverlay();
    }
  }

  protected onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.ctx.query.set(val);
    this.ctx.isFiltering.set(true);
    if (!this.ctx.open()) {
      this.ctx.openOverlay();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.ctx.open()) {
          this.ctx.openOverlay();
        } else {
          this.ctx.moveActive(1);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!this.ctx.open()) {
          this.ctx.openOverlay();
        } else {
          this.ctx.moveActive(-1);
        }
        break;
      case 'Enter':
        if (this.ctx.open()) {
          event.preventDefault();
          this.ctx.selectActive();
        }
        break;
      case 'Escape':
        if (this.ctx.open()) {
          event.preventDefault();
          event.stopPropagation();
          this.ctx.closeOverlay(true);
        }
        break;
    }
  }

  protected onClear(event: Event): void {
    event.stopPropagation();
    this.ctx.clear();
  }

  protected onToggle(event: Event): void {
    event.stopPropagation();
    if (this.ctx.open()) {
      this.ctx.closeOverlay(true);
    } else {
      this.ctx.openOverlay();
      this.inputEl().nativeElement.focus();
    }
  }
}

@Component({
  selector: 'lk-combobox',
  imports: [OverlayModule],
  providers: [
    provideValueAccessor(LkCombobox),
    {
      provide: LK_COMBOBOX_CONTEXT,
      useFactory: () => inject(LkCombobox).context,
    },
  ],
  host: {
    'data-slot': 'combobox',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
      @if (open()) {
        {{ visibleCount() === 0 ? 'No results found.' : visibleCount() + ' results available.' }}
      }
    </div>
    <ng-content />
  `,
})
export class LkCombobox implements ControlValueAccessor, FormValueControl<ComboboxValue> {
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cva = createCvaAdapter<ComboboxValue>();

  readonly multiple = input<boolean>(false);
  readonly value = model<ComboboxValue>(null);
  readonly open = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly class = input<string>('');

  readonly query = signal<string>('');
  readonly isFiltering = signal<boolean>(false);
  readonly activeValue = signal<string | null>(null);
  readonly activeId = signal<string | null>(null);

  private readonly content = contentChildren(LkComboboxContent, { descendants: true });
  private readonly items = contentChildren(LkComboboxItem, { descendants: true });
  private inputEl: HTMLInputElement | null = null;
  private overlayRef: OverlayRef | null = null;
  private skipNextFocusOpen = false;

  readonly isDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());
  readonly visibleItems = computed(() => this.items().filter((i) => i.matchesQuery()));
  readonly visibleCount = computed(() => this.visibleItems().length);

  protected readonly hostClass = computed(() => cn('relative inline-block w-full', this.class()));

  readonly context: LkComboboxContext = {
    id: nextLkId('lk-combobox'),
    listboxId: nextLkId('lk-combobox-list'),
    open: this.open,
    multiple: this.multiple,
    value: this.value,
    query: this.query,
    isFiltering: this.isFiltering,
    activeValue: this.activeValue,
    activeId: this.activeId,
    isDisabled: () => this.isDisabled(),
    visibleCount: () => this.visibleCount(),
    openOverlay: () => this.openOverlay(),
    closeOverlay: (restoreFocus = false) => this.closeOverlay(restoreFocus),
    toggleItem: (val: string) => this.toggleItem(val),
    clear: () => this.clear(),
    isSelected: (val: string) => this.isSelected(val),
    registerInputEl: (el: HTMLInputElement) => {
      this.inputEl = el;
    },
    moveActive: (delta: 1 | -1) => this.moveActive(delta),
    selectActive: () => this.selectActive(),
  };

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.overlayRef?.dispose();
    });
  }

  writeValue(val: ComboboxValue): void {
    this.value.set(val ?? null);
  }

  registerOnChange(fn: (value: ComboboxValue) => void): void {
    this.cva.registerOnChange(fn);
  }

  registerOnTouched(fn: () => void): void {
    this.cva.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.cva.setDisabledState(isDisabled);
  }

  openOverlay(): void {
    if (this.skipNextFocusOpen) {
      this.skipNextFocusOpen = false;
      return;
    }
    if (this.isDisabled() || this.open()) return;
    const contentComp = this.content()[0];
    if (!contentComp) return;

    const anchor = this.el.nativeElement;
    const width = anchor.getBoundingClientRect().width;
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(anchor)
      .withPositions(buildConnectedPositions('bottom', 'start', 4));

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      minWidth: width || undefined,
    });

    if (width > 0) {
      this.overlayRef.overlayElement.style.setProperty('--lk-cb-width', `${width}px`);
    }

    this.overlayRef.backdropClick().subscribe(() => this.closeOverlay(false));
    this.overlayRef.attach(new TemplatePortal(contentComp.portalTemplate(), this.vcr));
    this.open.set(true);

    const firstEnabled = this.visibleItems().find((i) => !i.disabled());
    this.activeValue.set(firstEnabled?.value() ?? null);
    this.activeId.set(firstEnabled?.itemId ?? null);
  }

  closeOverlay(restoreFocus = false): void {
    if (!this.open()) return;
    this.overlayRef?.dispose();
    this.overlayRef = null;
    this.open.set(false);
    this.isFiltering.set(false);
    this.cva.onTouched();
    if (restoreFocus) {
      this.skipNextFocusOpen = true;
      this.inputEl?.focus();
    }
  }

  isSelected(val: string): boolean {
    const current = this.value();
    if (Array.isArray(current)) return current.includes(val);
    return current === val;
  }

  toggleItem(val: string): void {
    let next: ComboboxValue;
    if (this.multiple()) {
      const current = Array.isArray(this.value()) ? [...(this.value() as string[])] : [];
      const idx = current.indexOf(val);
      if (idx >= 0) {
        current.splice(idx, 1);
      } else {
        current.push(val);
      }
      next = current;
      this.query.set('');
      this.isFiltering.set(false);
    } else {
      next = val;
      const matched = this.items().find((i) => i.value() === val);
      this.query.set(matched?.textLabel() ?? val);
      this.isFiltering.set(false);
      this.closeOverlay(true);
    }

    this.value.set(next);
    this.cva.onChange(next);
    this.cva.onTouched();
  }

  clear(): void {
    const next: ComboboxValue = this.multiple() ? [] : null;
    this.value.set(next);
    this.query.set('');
    this.isFiltering.set(false);
    this.cva.onChange(next);
    this.cva.onTouched();
    this.inputEl?.focus();
  }

  moveActive(delta: 1 | -1): void {
    const enabled = this.visibleItems().filter((i) => !i.disabled());
    if (!enabled.length) {
      this.activeValue.set(null);
      this.activeId.set(null);
      return;
    }
    const idx = enabled.findIndex((i) => i.value() === this.activeValue());
    const nextIdx =
      idx === -1
        ? delta === 1
          ? 0
          : enabled.length - 1
        : (idx + delta + enabled.length) % enabled.length;
    this.activeValue.set(enabled[nextIdx].value());
    this.activeId.set(enabled[nextIdx].itemId);
  }

  selectActive(): void {
    const val = this.activeValue();
    if (!val) return;
    const item = this.visibleItems().find((i) => i.value() === val && !i.disabled());
    if (item) {
      this.toggleItem(item.value());
    }
  }
}
