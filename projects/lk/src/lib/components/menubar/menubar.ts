import {
  CdkMenu,
  CdkMenuBar,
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

export const LK_MENUBAR_RADIO_GROUP = new InjectionToken<LkMenubarRadioGroup>(
  'LK_MENUBAR_RADIO_GROUP',
);

/**
 * Horizontal desktop menu bar (`role="menubar"`) powered by `@angular/cdk/menu`.
 */
@Component({
  selector: 'lk-menubar',
  hostDirectives: [CdkMenuBar],
  template: `<ng-content />`,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'menubar',
  },
})
export class LkMenubar {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs', this.class()),
  );
}

/**
 * Logical menu item wrapper inside a `LkMenubar`.
 */
@Directive({
  selector: 'lk-menubar-menu, [lkMenubarMenu]',
  host: {
    'data-slot': 'menubar-menu',
  },
})
export class LkMenubarMenu {}

/**
 * Top-level menubar trigger opening a `LkMenubarContent` template.
 */
@Directive({
  selector: 'button[lkMenubarTrigger], [lkMenubarTrigger]',
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
    },
    {
      directive: CdkMenuTrigger,
      inputs: ['cdkMenuTriggerFor: lkMenubarTrigger'],
    },
  ],
  host: {
    'data-slot': 'menubar-trigger',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarTrigger {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none',
      this.class(),
    ),
  );
}

/**
 * Menubar dropdown panel (`role="menu"`).
 */
@Component({
  selector: 'lk-menubar-content',
  hostDirectives: [CdkMenu],
  template: `<ng-content />`,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'menubar-content',
  },
})
export class LkMenubarContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(menuContentVariants(), 'min-w-[12rem]', this.class()),
  );
}

/**
 * Semantic group inside a menubar menu.
 */
@Directive({
  selector: 'lk-menubar-group, [lkMenubarGroup]',
  hostDirectives: [CdkMenuGroup],
  host: {
    'data-slot': 'menubar-group',
  },
})
export class LkMenubarGroup {}

/**
 * Section label inside a menubar menu.
 */
@Directive({
  selector: 'lk-menubar-label, [lkMenubarLabel]',
  host: {
    'data-slot': 'menubar-label',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarLabel {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(menuLabelVariants({ inset: this.inset() }), 'block', this.class()),
  );
}

/**
 * Actionable menubar item (`role="menuitem"`).
 */
@Directive({
  selector: 'button[lkMenubarItem], a[lkMenubarItem], [lkMenubarItem]',
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: {
    'data-slot': 'menubar-item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarItem {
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
 * Checkable menubar item (`role="menuitemcheckbox"`).
 */
@Component({
  selector: 'button[lkMenubarCheckboxItem], [lkMenubarCheckboxItem]',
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
    'data-slot': 'menubar-checkbox-item',
    '[attr.data-state]': 'checked() ? "checked" : "unchecked"',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarCheckboxItem {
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
 * Radio group inside a menubar menu.
 */
@Directive({
  selector: 'lk-menubar-radio-group, [lkMenubarRadioGroup]',
  hostDirectives: [CdkMenuGroup],
  providers: [{ provide: LK_MENUBAR_RADIO_GROUP, useExisting: LkMenubarRadioGroup }],
  host: {
    'data-slot': 'menubar-radio-group',
  },
})
export class LkMenubarRadioGroup {
  readonly value = model<string | undefined>(undefined);
}

/**
 * Radio item inside a `LkMenubarRadioGroup`.
 */
@Component({
  selector: 'button[lkMenubarRadioItem], [lkMenubarRadioItem]',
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
    'data-slot': 'menubar-radio-item',
    '[attr.data-state]': 'isChecked() ? "checked" : "unchecked"',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarRadioItem {
  private readonly cdkRadio = inject(CdkMenuItemRadio, { self: true });
  private readonly group = inject(LK_MENUBAR_RADIO_GROUP);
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
 * Submenu trigger inside a menubar menu.
 */
@Component({
  selector: 'button[lkMenubarSubTrigger], [lkMenubarSubTrigger]',
  imports: [LucideAngularModule],
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
    },
    {
      directive: CdkMenuTrigger,
      inputs: ['cdkMenuTriggerFor: lkMenubarSubTrigger'],
    },
  ],
  template: `
    <ng-content />
    <lucide-icon [img]="ChevronRight" aria-hidden="true" class="ml-auto size-4" />
  `,
  host: {
    'data-slot': 'menubar-sub-trigger',
    '[attr.data-inset]': 'inset() ? "" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarSubTrigger {
  protected readonly ChevronRight = ChevronRight;
  readonly inset = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(menuSubTriggerVariants({ inset: this.inset() }), 'w-full text-left', this.class()),
  );
}

/**
 * Submenu overlay panel for `LkMenubar`.
 */
@Component({
  selector: 'lk-menubar-sub-content',
  hostDirectives: [CdkMenu],
  template: `<ng-content />`,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'menubar-sub-content',
  },
})
export class LkMenubarSubContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(menuContentVariants(), 'shadow-lg', this.class()),
  );
}

/**
 * Horizontal divider inside a menubar menu.
 */
@Directive({
  selector: 'lk-menubar-separator, [lkMenubarSeparator]',
  host: {
    role: 'separator',
    'data-slot': 'menubar-separator',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarSeparator {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn(MENU_SEPARATOR_CLASSES, 'block', this.class()));
}

/**
 * Keyboard shortcut hint inside a menubar item.
 */
@Directive({
  selector: 'span[lkMenubarShortcut], lk-menubar-shortcut',
  host: {
    'data-slot': 'menubar-shortcut',
    '[class]': 'hostClasses()',
  },
})
export class LkMenubarShortcut {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn(MENU_SHORTCUT_CLASSES, this.class()));
}
