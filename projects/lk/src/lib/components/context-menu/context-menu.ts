import {
  CdkContextMenuTrigger,
  CdkMenu,
  CdkMenuGroup,
  CdkMenuItem,
  CdkMenuItemCheckbox,
  CdkMenuItemRadio,
  CdkMenuTrigger,
} from '@angular/cdk/menu';
import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  effect,
  inject,
  InjectionToken,
  input,
  model,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Check, ChevronRight, Circle, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import {
  MENU_INDICATOR_ITEM_CLASSES,
  MENU_SEPARATOR_CLASSES,
  MENU_SHORTCUT_CLASSES,
  menuContentVariants,
  menuItemVariants,
  menuLabelVariants,
  menuSubTriggerVariants,
  type MenuItemVariant,
} from '../menu/menu-variants';

export const LK_CONTEXT_MENU_RADIO_GROUP = new InjectionToken<LkContextMenuRadioGroup>(
  'LK_CONTEXT_MENU_RADIO_GROUP',
);

/**
 * Right-click (`contextmenu`) trigger directive opening a `LkContextMenuContent` template.
 */
@Directive({
  selector: '[lkContextMenuTrigger]',
  hostDirectives: [
    {
      directive: CdkContextMenuTrigger,
      inputs: ['cdkContextMenuTriggerFor: lkContextMenuTrigger'],
    },
  ],
  host: {
    'data-slot': 'context-menu-trigger',
  },
})
export class LkContextMenuTrigger {}

/**
 * Context menu overlay panel (`role="menu"`).
 */
@Component({
  selector: 'lk-context-menu-content',
  hostDirectives: [CdkMenu],
  template: `<ng-content />`,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'context-menu-content',
  },
})
export class LkContextMenuContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn(menuContentVariants(), this.class()));
}

/**
 * Semantic group container inside a context menu.
 */
@Directive({
  selector: 'lk-context-menu-group, [lkContextMenuGroup]',
  hostDirectives: [CdkMenuGroup],
  host: {
    'data-slot': 'context-menu-group',
  },
})
export class LkContextMenuGroup {}

/**
 * Section label inside a context menu.
 */
@Directive({
  selector: 'lk-context-menu-label, [lkContextMenuLabel]',
  host: {
    'data-slot': 'context-menu-label',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuLabel {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(menuLabelVariants({ inset: this.inset() }), 'block', this.class()),
  );
}

/**
 * Actionable context menu item (`role="menuitem"`).
 */
@Directive({
  selector: 'button[lkContextMenuItem], a[lkContextMenuItem], [lkContextMenuItem]',
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: {
    'data-slot': 'context-menu-item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuItem {
  readonly variant = input<MenuItemVariant>('default');
  readonly inset = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      menuItemVariants({ variant: this.variant(), inset: this.inset() }),
      'w-full text-left',
      this.class(),
    ),
  );
}

/**
 * Checkable context menu item (`role="menuitemcheckbox"`).
 */
@Component({
  selector: 'button[lkContextMenuCheckboxItem], [lkContextMenuCheckboxItem]',
  imports: [LucideAngularModule],
  hostDirectives: [
    {
      directive: CdkMenuItemCheckbox,
      inputs: ['cdkMenuItemDisabled: disabled'],
    },
  ],
  template: `
    <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
      @if (checked()) {
        <lucide-icon [img]="Check" aria-hidden="true" class="size-4" />
      }
    </span>
    <ng-content />
  `,
  host: {
    'data-slot': 'context-menu-checkbox-item',
    '[attr.data-state]': 'checked() ? "checked" : "unchecked"',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuCheckboxItem {
  private readonly cdkCheckbox = inject(CdkMenuItemCheckbox, { self: true });
  protected readonly Check = Check;

  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(MENU_INDICATOR_ITEM_CLASSES, 'w-full text-left', this.class()),
  );

  constructor() {
    effect(() => {
      this.cdkCheckbox.checked = this.checked();
    });
    this.cdkCheckbox.triggered
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.checked.update((prev) => !prev));
  }
}

/**
 * Radio group inside a context menu.
 */
@Directive({
  selector: 'lk-context-menu-radio-group, [lkContextMenuRadioGroup]',
  hostDirectives: [CdkMenuGroup],
  providers: [{ provide: LK_CONTEXT_MENU_RADIO_GROUP, useExisting: LkContextMenuRadioGroup }],
  host: {
    'data-slot': 'context-menu-radio-group',
  },
})
export class LkContextMenuRadioGroup {
  readonly value = model<string | undefined>(undefined);
}

/**
 * Radio item inside a `LkContextMenuRadioGroup`.
 */
@Component({
  selector: 'button[lkContextMenuRadioItem], [lkContextMenuRadioItem]',
  imports: [LucideAngularModule],
  hostDirectives: [
    {
      directive: CdkMenuItemRadio,
      inputs: ['cdkMenuItemDisabled: disabled'],
    },
  ],
  template: `
    <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
      @if (isChecked()) {
        <lucide-icon [img]="Circle" aria-hidden="true" class="size-2 fill-current" />
      }
    </span>
    <ng-content />
  `,
  host: {
    'data-slot': 'context-menu-radio-item',
    '[attr.data-state]': 'isChecked() ? "checked" : "unchecked"',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuRadioItem {
  private readonly cdkRadio = inject(CdkMenuItemRadio, { self: true });
  private readonly group = inject(LK_CONTEXT_MENU_RADIO_GROUP);
  protected readonly Circle = Circle;

  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly isChecked = computed(() => this.group.value() === this.value());
  protected readonly hostClasses = computed(() =>
    cn(MENU_INDICATOR_ITEM_CLASSES, 'w-full text-left', this.class()),
  );

  constructor() {
    effect(() => {
      this.cdkRadio.checked = this.isChecked();
    });
    this.cdkRadio.triggered
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.group.value.set(this.value()));
  }
}

/**
 * Submenu trigger inside a context menu.
 */
@Component({
  selector: 'button[lkContextMenuSubTrigger], [lkContextMenuSubTrigger]',
  imports: [LucideAngularModule],
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
    },
    {
      directive: CdkMenuTrigger,
      inputs: ['cdkMenuTriggerFor: lkContextMenuSubTrigger'],
    },
  ],
  template: `
    <ng-content />
    <lucide-icon [img]="ChevronRight" aria-hidden="true" class="ml-auto size-4" />
  `,
  host: {
    'data-slot': 'context-menu-sub-trigger',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuSubTrigger {
  protected readonly ChevronRight = ChevronRight;
  readonly inset = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(menuSubTriggerVariants({ inset: this.inset() }), 'w-full text-left', this.class()),
  );
}

/**
 * Submenu overlay panel for `LkContextMenu`.
 */
@Component({
  selector: 'lk-context-menu-sub-content',
  hostDirectives: [CdkMenu],
  template: `<ng-content />`,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'context-menu-sub-content',
  },
})
export class LkContextMenuSubContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(menuContentVariants(), 'shadow-lg', this.class()),
  );
}

/**
 * Horizontal separator inside a context menu.
 */
@Directive({
  selector: 'lk-context-menu-separator, [lkContextMenuSeparator]',
  host: {
    role: 'separator',
    'data-slot': 'context-menu-separator',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuSeparator {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn(MENU_SEPARATOR_CLASSES, 'block', this.class()));
}

/**
 * Keyboard shortcut hint inside a context menu item.
 */
@Directive({
  selector: 'span[lkContextMenuShortcut], lk-context-menu-shortcut',
  host: {
    'data-slot': 'context-menu-shortcut',
    '[class]': 'hostClasses()',
  },
})
export class LkContextMenuShortcut {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn(MENU_SHORTCUT_CLASSES, this.class()));
}
