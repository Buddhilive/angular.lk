import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  signal,
  type Signal,
} from '@angular/core';
import { type ControlValueAccessor } from '@angular/forms';
import { type FormValueControl } from '@angular/forms/signals';
import { cn } from '../../utils/cn';
import { createCvaAdapter, provideValueAccessor } from '../../utils/form-control';
import { toggleVariants, type ToggleSize, type ToggleVariant } from '../toggle/toggle';

export type ToggleGroupType = 'single' | 'multiple';
export type ToggleGroupOrientation = 'horizontal' | 'vertical';
export type ToggleGroupValue = string | string[] | null;

export interface LkToggleGroupContext {
  readonly variant: Signal<ToggleVariant>;
  readonly size: Signal<ToggleSize>;
  readonly spacing: Signal<number>;
  readonly groupDisabled: Signal<boolean>;
  readonly isPressed: (val: string) => boolean;
  readonly isActiveTabStop: (item: LkToggleGroupItem) => boolean;
  readonly toggleItem: (val: string) => void;
  readonly markTouched: () => void;
  readonly onKeyDown: (event: KeyboardEvent, item: LkToggleGroupItem) => void;
}

export const LK_TOGGLE_GROUP = new InjectionToken<LkToggleGroupContext>('LK_TOGGLE_GROUP');

/**
 * Toggle group with single/multiple selection and roving tabindex keyboard navigation.
 */
@Component({
  selector: 'lk-toggle-group',
  providers: [
    provideValueAccessor(LkToggleGroup),
    { provide: LK_TOGGLE_GROUP, useExisting: LkToggleGroup },
  ],
  host: {
    role: 'group',
    'data-slot': 'toggle-group',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[attr.data-spacing]': 'spacing()',
    '[attr.data-orientation]': 'orientation()',
    '[style.--gap]': 'spacing()',
    '[class]': 'hostClasses()',
  },
  template: `<ng-content />`,
})
export class LkToggleGroup
  implements FormValueControl<ToggleGroupValue>, ControlValueAccessor, LkToggleGroupContext
{
  private readonly cva = createCvaAdapter<ToggleGroupValue>();
  private readonly items = contentChildren(LkToggleGroupItem, { descendants: true });
  private readonly focusedIndex = signal(0);

  readonly value = model<ToggleGroupValue>(null);
  readonly type = input<ToggleGroupType>('single');
  readonly variant = input<ToggleVariant>('default');
  readonly size = input<ToggleSize>('default');
  readonly spacing = input<number>(0);
  readonly orientation = input<ToggleGroupOrientation>('horizontal');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly groupDisabled = computed(() => this.disabled() || this.cva.cvaDisabled());

  protected readonly hostClasses = computed(() =>
    cn(
      'group/toggle-group flex w-fit items-center gap-[calc(var(--gap,0)*0.25rem)] rounded-md data-[orientation=vertical]:flex-col data-[spacing=0]:data-[variant=outline]:shadow-xs',
      this.class(),
    ),
  );

  isPressed(val: string): boolean {
    const current = this.value();
    if (Array.isArray(current)) {
      return current.includes(val);
    }
    return current === val;
  }

  isActiveTabStop(item: LkToggleGroupItem): boolean {
    const enabled = this.items().filter((i) => !i.isDisabled());
    if (enabled.length === 0) return false;
    const active = enabled[Math.min(this.focusedIndex(), enabled.length - 1)];
    return active === item;
  }

  toggleItem(val: string): void {
    if (this.groupDisabled()) return;

    let next: ToggleGroupValue;
    if (this.type() === 'multiple') {
      const valNow = this.value();
      const current: string[] = Array.isArray(valNow) ? valNow : [];
      next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    } else {
      next = this.value() === val ? null : val;
    }

    this.value.set(next);
    this.cva.onChange(next);
    this.cva.onTouched();
  }

  markTouched(): void {
    this.cva.onTouched();
  }

  onKeyDown(event: KeyboardEvent, item: LkToggleGroupItem): void {
    const enabled = this.items().filter((i) => !i.isDisabled());
    const idx = enabled.indexOf(item);
    if (idx === -1 || enabled.length === 0) return;

    const isHorizontal = this.orientation() === 'horizontal';
    const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
    const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

    let targetIdx = -1;
    if (event.key === nextKey) {
      targetIdx = (idx + 1) % enabled.length;
    } else if (event.key === prevKey) {
      targetIdx = (idx - 1 + enabled.length) % enabled.length;
    } else if (event.key === 'Home') {
      targetIdx = 0;
    } else if (event.key === 'End') {
      targetIdx = enabled.length - 1;
    }

    if (targetIdx !== -1) {
      event.preventDefault();
      this.focusedIndex.set(targetIdx);
      enabled[targetIdx].focus();
    }
  }

  writeValue(value: ToggleGroupValue): void {
    this.value.set(value ?? null);
  }

  registerOnChange(fn: (value: ToggleGroupValue) => void): void {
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
  selector: 'button[lkToggleGroupItem]',
  host: {
    type: 'button',
    'data-slot': 'toggle-group-item',
    '[attr.data-variant]': 'resolvedVariant()',
    '[attr.data-size]': 'resolvedSize()',
    '[attr.data-spacing]': 'group.spacing()',
    '[attr.data-state]': 'pressed() ? "on" : "off"',
    '[attr.aria-pressed]': 'pressed()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.tabindex]': 'isDisabled() ? -1 : group.isActiveTabStop(this) ? 0 : -1',
    '[class]': 'hostClasses()',
    '(click)': 'onClick()',
    '(keydown)': 'group.onKeyDown($event, this)',
    '(blur)': 'group.markTouched()',
  },
  template: `<ng-content />`,
})
export class LkToggleGroupItem {
  protected readonly group = inject(LK_TOGGLE_GROUP);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly value = input.required<string>();
  readonly variant = input<ToggleVariant | undefined>(undefined);
  readonly size = input<ToggleSize | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly isDisabled = computed(() => this.disabled() || this.group.groupDisabled());
  protected readonly pressed = computed(() => this.group.isPressed(this.value()));
  protected readonly resolvedVariant = computed(() => this.variant() ?? this.group.variant());
  protected readonly resolvedSize = computed(() => this.size() ?? this.group.size());

  protected readonly hostClasses = computed(() =>
    cn(
      toggleVariants({ variant: this.resolvedVariant(), size: this.resolvedSize() }),
      'w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10',
      'data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:first:rounded-l-md data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l',
      this.class(),
    ),
  );

  focus(): void {
    this.el.nativeElement.focus();
  }

  protected onClick(): void {
    if (!this.isDisabled()) {
      this.group.toggleItem(this.value());
    }
  }
}
