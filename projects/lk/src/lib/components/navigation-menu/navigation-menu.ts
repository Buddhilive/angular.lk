import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  contentChildren,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  signal,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { cn, cva } from '../../utils/cn';
import { buildConnectedPositions } from '../../utils/overlay-positions';

export const navigationMenuTriggerStyle = cva(
  'group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1',
);

let nextNavItemId = 0;

export const LK_NAVIGATION_MENU = new InjectionToken<LkNavigationMenu>('LK_NAVIGATION_MENU');
export const LK_NAVIGATION_MENU_ITEM = new InjectionToken<LkNavigationMenuItem>(
  'LK_NAVIGATION_MENU_ITEM',
);

/**
 * Top-level navigation menu container supporting animated shared viewport (`viewport=true`)
 * or anchored CDK overlay popovers (`viewport=false`).
 */
@Component({
  selector: 'lk-navigation-menu',
  imports: [NgTemplateOutlet],
  template: `
    <nav
      [attr.aria-label]="ariaLabel()"
      data-slot="navigation-menu"
      [attr.data-viewport]="viewport()"
      [class]="navClasses()"
      (keydown)="onKeydown($event)"
    >
      <ng-content />
      @if (viewport() && activeTemplate(); as tpl) {
        <div
          class="absolute top-full left-0 isolate z-50 flex justify-center"
          data-slot="navigation-menu-viewport-wrapper"
        >
          <div
            data-slot="navigation-menu-viewport"
            [attr.data-state]="activeValue() ? 'open' : 'closed'"
            class="origin-top-center bg-popover text-popover-foreground relative mt-1.5 w-full overflow-hidden rounded-md border shadow md:w-auto animate-in zoom-in-90 fade-in-0"
            (mouseenter)="cancelClose()"
            (mouseleave)="scheduleClose()"
          >
            <ng-container [ngTemplateOutlet]="tpl" />
          </div>
        </div>
      }
    </nav>
  `,
  providers: [{ provide: LK_NAVIGATION_MENU, useExisting: LkNavigationMenu }],
  host: {
    class: 'block',
  },
})
export class LkNavigationMenu {
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly ariaLabel = input<string>('Main');
  readonly viewport = input(true, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly activeValue = signal<string | null>(null);
  private readonly templates = signal<Record<string, TemplateRef<unknown>>>({});
  private readonly triggerElements = new Map<string, HTMLElement>();
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  readonly activeTemplate = computed(() => {
    const val = this.activeValue();
    return val ? (this.templates()[val] ?? null) : null;
  });

  protected readonly navClasses = computed(() =>
    cn(
      'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
      this.class(),
    ),
  );

  constructor() {
    this.destroyRef.onDestroy(() => this.cancelClose());
  }

  registerTemplate(value: string, template: TemplateRef<unknown>): void {
    this.templates.update((map) => ({ ...map, [value]: template }));
  }

  unregisterTemplate(value: string): void {
    this.templates.update((map) => {
      const next = { ...map };
      delete next[value];
      return next;
    });
  }

  registerTrigger(value: string, el: HTMLElement): void {
    this.triggerElements.set(value, el);
  }

  open(value: string): void {
    this.cancelClose();
    this.activeValue.set(value);
  }

  toggle(value: string): void {
    this.cancelClose();
    this.activeValue.update((curr) => (curr === value ? null : value));
  }

  close(): void {
    this.cancelClose();
    this.activeValue.set(null);
  }

  scheduleClose(delayMs = 150): void {
    this.cancelClose();
    this.closeTimer = setTimeout(() => {
      this.activeValue.set(null);
      this.closeTimer = null;
    }, delayMs);
  }

  cancelClose(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.activeValue() !== null) {
      event.preventDefault();
      const active = this.activeValue();
      this.close();
      if (active) {
        this.triggerElements.get(active)?.focus();
      }
      return;
    }

    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }

    const focusables = Array.from(
      this.elementRef.nativeElement.querySelectorAll<HTMLElement>(
        '[data-slot="navigation-menu-trigger"], [data-slot="navigation-menu-list"] > li > [data-slot="navigation-menu-link"]',
      ),
    ).filter((el) => !el.hasAttribute('disabled'));

    if (focusables.length === 0) return;
    const idx = focusables.indexOf(document.activeElement as HTMLElement);
    if (idx === -1) return;

    event.preventDefault();
    if (event.key === 'Home') {
      focusables[0].focus();
    } else if (event.key === 'End') {
      focusables[focusables.length - 1].focus();
    } else if (event.key === 'ArrowRight') {
      focusables[(idx + 1) % focusables.length].focus();
    } else {
      focusables[(idx - 1 + focusables.length) % focusables.length].focus();
    }
  }
}

/**
 * Unordered list (`<ul>`) of top-level navigation menu items.
 */
@Directive({
  selector: 'ul[lkNavigationMenuList], lk-navigation-menu-list',
  host: {
    'data-slot': 'navigation-menu-list',
    '[class]': 'hostClasses()',
  },
})
export class LkNavigationMenuList {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('group flex flex-1 list-none items-center justify-center gap-1', this.class()),
  );
}

/**
 * Navigation menu item (`<li>`) pairing a trigger with optional `ng-template[lkNavigationMenuContent]`.
 */
@Component({
  selector: 'li[lkNavigationMenuItem], lk-navigation-menu-item',
  template: `<ng-content />`,
  providers: [{ provide: LK_NAVIGATION_MENU_ITEM, useExisting: LkNavigationMenuItem }],
  host: {
    'data-slot': 'navigation-menu-item',
    '[class]': 'hostClasses()',
    '(mouseleave)': 'nav.scheduleClose()',
  },
})
export class LkNavigationMenuItem {
  protected readonly nav = inject(LkNavigationMenu);
  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly value = input<string>(`nav-item-${++nextNavItemId}`);
  readonly class = input<string>('');

  readonly isOpen = computed(() => this.nav.activeValue() === this.value());
  protected readonly hostClasses = computed(() => cn('relative', this.class()));

  readonly triggerEl = signal<HTMLElement | null>(null);
  private readonly contentTpl = contentChild(TemplateRef);
  private overlayRef: OverlayRef | null = null;

  constructor() {
    effect((onCleanup) => {
      const tpl = this.contentTpl();
      const val = this.value();
      if (tpl) {
        this.nav.registerTemplate(val, tpl);
        onCleanup(() => this.nav.unregisterTemplate(val));
      }
    });

    // Inline overlay fallback when viewport="false"
    effect(() => {
      const open = this.isOpen();
      const useViewport = this.nav.viewport();
      const tpl = this.contentTpl();
      const origin = this.triggerEl();

      if (!useViewport && open && tpl && origin) {
        this.attachOverlay(origin, tpl);
      } else {
        this.detachOverlay();
      }
    });

    this.destroyRef.onDestroy(() => this.detachOverlay());
  }

  private attachOverlay(origin: HTMLElement, tpl: TemplateRef<unknown>): void {
    if (this.overlayRef?.hasAttached()) return;

    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(origin)
      .withPositions(buildConnectedPositions('bottom', 'start', 6));

    this.overlayRef = this.overlay.create({
      positionStrategy,
      hasBackdrop: false,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });

    const portal = new TemplatePortal(tpl, this.viewContainerRef);
    const viewRef = this.overlayRef.attach(portal);
    const pane = this.overlayRef.overlayElement;
    pane.addEventListener('mouseenter', () => this.nav.cancelClose());
    pane.addEventListener('mouseleave', () => this.nav.scheduleClose());
    this.overlayRef.keydownEvents().subscribe((event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.nav.close();
        origin.focus();
      }
    });
    viewRef.detectChanges();
  }

  private detachOverlay(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }
}

/**
 * Trigger button opening a navigation menu item's content.
 */
@Component({
  selector: 'button[lkNavigationMenuTrigger]',
  imports: [LucideAngularModule],
  template: `
    <ng-content />
    <lucide-icon
      [img]="ChevronDown"
      aria-hidden="true"
      class="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
    />
  `,
  host: {
    type: 'button',
    'data-slot': 'navigation-menu-trigger',
    '[attr.aria-expanded]': 'item.isOpen()',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
    '[class]': 'hostClasses()',
    '(click)': 'nav.toggle(item.value())',
    '(mouseenter)': 'nav.open(item.value())',
  },
})
export class LkNavigationMenuTrigger {
  protected readonly nav = inject(LkNavigationMenu);
  protected readonly item = inject(LK_NAVIGATION_MENU_ITEM);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly ChevronDown = ChevronDown;

  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(navigationMenuTriggerStyle(), 'group', this.class()),
  );

  constructor() {
    this.item.triggerEl.set(this.elementRef.nativeElement);
    effect(() => {
      this.nav.registerTrigger(this.item.value(), this.elementRef.nativeElement);
    });
  }
}

/**
 * Container for mega-menu panel content inside `ng-template`.
 */
@Directive({
  selector: 'lk-navigation-menu-content, [lkNavigationMenuContent]',
  host: {
    'data-slot': 'navigation-menu-content',
    '[class]': 'hostClasses()',
  },
})
export class LkNavigationMenuContent {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'block p-2 pr-2.5 md:w-auto group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow',
      this.class(),
    ),
  );
}

/**
 * Navigation link directive supporting active-state styling (`[active]`).
 */
@Directive({
  selector: 'a[lkNavigationMenuLink], [lkNavigationMenuLink]',
  host: {
    'data-slot': 'navigation-menu-link',
    '[attr.data-active]': 'active() ? "true" : null',
    '[attr.aria-current]': 'active() ? "page" : null',
    '[class]': 'hostClasses()',
  },
})
export class LkNavigationMenuLink {
  readonly active = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      "data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
      this.class(),
    ),
  );
}
