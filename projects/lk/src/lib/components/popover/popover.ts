import { Overlay, type OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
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
  type OnDestroy,
  PLATFORM_ID,
  signal,
  type Signal,
  type TemplateRef,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { cn } from '../../utils/cn';
import {
  buildConnectedPositions,
  type OverlayAlign,
  type OverlaySide,
} from '../../utils/overlay-positions';

export interface LkPopoverContext {
  readonly open: Signal<boolean>;
  readonly anchorEl: Signal<HTMLElement | null>;
  readonly triggerEl?: Signal<HTMLElement | null>;
  readonly setOpen: (value: boolean) => void;
  readonly toggle: () => void;
  readonly registerTrigger: (el: HTMLElement | null) => void;
  readonly registerAnchor: (el: HTMLElement | null) => void;
  readonly restoreFocus: () => void;
}

export const LK_POPOVER_CONTEXT = new InjectionToken<LkPopoverContext>('LK_POPOVER_CONTEXT');

/**
 * Root state coordinator for an anchored `LkPopover`.
 */
@Component({
  selector: 'lk-popover',
  template: `<ng-content />`,
  providers: [
    {
      provide: LK_POPOVER_CONTEXT,
      useFactory: () => inject(LkPopover).context,
    },
  ],
  host: {
    'data-slot': 'popover',
  },
})
export class LkPopover {
  readonly open = model<boolean>(false);

  private readonly triggerEl = signal<HTMLElement | null>(null);
  private readonly customAnchorEl = signal<HTMLElement | null>(null);

  readonly context: LkPopoverContext = {
    open: this.open.asReadonly(),
    anchorEl: computed(() => this.customAnchorEl() ?? this.triggerEl()),
    triggerEl: this.triggerEl.asReadonly(),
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
}

/**
 * Trigger directive that toggles the parent `LkPopover`.
 */
@Directive({
  selector: '[lkPopoverTrigger]',
  host: {
    'data-slot': 'popover-trigger',
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': 'ctx.open()',
    '(click)': 'onClick()',
  },
})
export class LkPopoverTrigger {
  protected readonly ctx = inject(LK_POPOVER_CONTEXT);
  private readonly el = inject(ElementRef<HTMLElement>);

  constructor() {
    this.ctx.registerTrigger(this.el.nativeElement);
  }

  protected onClick(): void {
    this.ctx.registerTrigger(this.el.nativeElement);
    this.ctx.toggle();
  }
}

/**
 * Optional anchor element directive for `LkPopover` positioning.
 */
@Directive({
  selector: '[lkPopoverAnchor]',
  host: {
    'data-slot': 'popover-anchor',
  },
})
export class LkPopoverAnchor implements OnDestroy {
  private readonly ctx = inject(LK_POPOVER_CONTEXT);
  private readonly el = inject(ElementRef<HTMLElement>);

  constructor() {
    this.ctx.registerAnchor(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx.registerAnchor(null);
  }
}

/**
 * Floating `@angular/cdk/overlay` content panel for `LkPopover`.
 */
@Component({
  selector: 'lk-popover-content',
  template: `
    <ng-template #portalTpl>
      <div
        role="dialog"
        data-slot="popover-content"
        tabindex="-1"
        [attr.data-state]="ctx.open() ? 'open' : 'closed'"
        [attr.data-side]="side()"
        [class]="contentClasses()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class LkPopoverContent implements OnDestroy {
  protected readonly ctx = inject(LK_POPOVER_CONTEXT);
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly align = input<OverlayAlign>('center');
  readonly side = input<OverlaySide>('bottom');
  readonly sideOffset = input<number>(4);
  readonly class = input<string>('');

  private readonly portalTpl = viewChild.required<TemplateRef<unknown>>('portalTpl');
  private overlayRef: OverlayRef | null = null;

  protected readonly contentClasses = computed(() =>
    cn(
      'z-50 w-72 rounded-md border border-border bg-popover p-4 text-popover-foreground shadow-md outline-hidden animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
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

    this.destroyRef.onDestroy(() => this.disposeOverlay());
  }

  ngOnDestroy(): void {
    this.disposeOverlay();
  }

  private attachOverlay(): void {
    const anchor = this.ctx.anchorEl();
    if (!anchor) return;

    if (!this.overlayRef) {
      const positionStrategy = this.overlay
        .position()
        .flexibleConnectedTo(anchor)
        .withPositions(buildConnectedPositions(this.side(), this.align(), this.sideOffset()));

      this.overlayRef = this.overlay.create({
        positionStrategy,
        scrollStrategy: this.overlay.scrollStrategies.reposition(),
        hasBackdrop: false,
      });

      this.overlayRef.outsidePointerEvents().subscribe((event) => {
        const target = event.target as Node | null;
        const trigger = this.ctx.triggerEl?.();
        if (target && (anchor.contains(target) || trigger?.contains(target))) return;
        this.ctx.setOpen(false);
      });

      this.overlayRef.keydownEvents().subscribe((event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          this.ctx.setOpen(false);
          this.ctx.restoreFocus();
        }
      });
    } else {
      const positionStrategy = this.overlay
        .position()
        .flexibleConnectedTo(anchor)
        .withPositions(buildConnectedPositions(this.side(), this.align(), this.sideOffset()));
      this.overlayRef.updatePositionStrategy(positionStrategy);
    }

    if (!this.overlayRef.hasAttached()) {
      this.overlayRef.attach(new TemplatePortal(this.portalTpl(), this.vcr));
      const pane = this.overlayRef.overlayElement;
      const firstFocusable = pane.querySelector<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      (firstFocusable ?? pane.querySelector<HTMLElement>('[data-slot="popover-content"]'))?.focus();
    }
  }

  private detachOverlay(): void {
    if (this.overlayRef?.hasAttached()) {
      this.overlayRef.detach();
    }
  }

  private disposeOverlay(): void {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }
}

/**
 * Header layout container for `LkPopoverContent`.
 */
@Component({
  selector: 'lk-popover-header',
  template: `<ng-content />`,
  host: {
    'data-slot': 'popover-header',
    '[class]': 'hostClasses()',
  },
})
export class LkPopoverHeader {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('flex flex-col gap-1 text-sm', this.class()),
  );
}

/**
 * Heading element for `LkPopoverHeader`.
 */
@Component({
  selector: 'lk-popover-title',
  template: `<ng-content />`,
  host: {
    'data-slot': 'popover-title',
    '[class]': 'hostClasses()',
  },
})
export class LkPopoverTitle {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() => cn('font-medium', this.class()));
}

/**
 * Supporting description text for `LkPopoverHeader`.
 */
@Component({
  selector: 'lk-popover-description',
  template: `<ng-content />`,
  host: {
    'data-slot': 'popover-description',
    '[class]': 'hostClasses()',
  },
})
export class LkPopoverDescription {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('text-muted-foreground', this.class()),
  );
}
