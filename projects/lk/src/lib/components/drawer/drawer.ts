import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  effect,
  type ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  type OnDestroy,
  type Signal,
  signal,
  viewChild,
} from '@angular/core';
import { cn, cva, type VariantProps } from '../../utils/cn';
import {
  isDialogBackdropClick,
  type LkModalContext,
  syncDialogOpenState,
} from '../../utils/dialog-controller';

let nextDrawerId = 0;

export const drawerDirectionVariants = cva(
  'group/drawer-content fixed m-0 flex h-auto flex-col bg-background p-0 text-foreground outline-none duration-300 backdrop:bg-black/50 [&:not([open])]:hidden open:animate-in',
  {
    variants: {
      direction: {
        bottom:
          'inset-x-0 bottom-0 top-auto mt-24 max-h-[80vh] w-full max-w-none rounded-t-lg border-t border-border open:slide-in-from-bottom',
        top: 'inset-x-0 top-0 bottom-auto mb-24 max-h-[80vh] w-full max-w-none rounded-b-lg border-b border-border open:slide-in-from-top',
        right:
          'inset-y-0 right-0 left-auto h-full max-h-none w-3/4 border-l border-border sm:max-w-sm open:slide-in-from-right',
        left: 'inset-y-0 left-0 right-auto h-full max-h-none w-3/4 border-r border-border sm:max-w-sm open:slide-in-from-left',
      },
    },
    defaultVariants: {
      direction: 'bottom',
    },
  },
);

export type DrawerDirection = NonNullable<VariantProps<typeof drawerDirectionVariants>['direction']>;

export interface LkDrawerContext extends LkModalContext {
  readonly direction: Signal<DrawerDirection>;
}

export const LK_DRAWER_CONTEXT = new InjectionToken<LkDrawerContext>('LK_DRAWER_CONTEXT');

/**
 * Root state coordinator for a pointer-draggable `LkDrawer`.
 */
@Component({
  selector: 'lk-drawer',
  template: `<ng-content />`,
  providers: [
    {
      provide: LK_DRAWER_CONTEXT,
      useFactory: () => inject(LkDrawer).context,
    },
  ],
  host: {
    'data-slot': 'drawer',
  },
})
export class LkDrawer {
  readonly open = model<boolean>(false);
  readonly direction = input<DrawerDirection>('bottom');

  private readonly uid = ++nextDrawerId;
  private readonly triggerEl = signal<HTMLElement | null>(null);
  private readonly _hasTitle = signal(false);
  private readonly _hasDescription = signal(false);

  readonly context: LkDrawerContext = {
    open: this.open.asReadonly(),
    direction: this.direction,
    titleId: computed(() => `lk-drawer-title-${this.uid}`),
    descriptionId: computed(() => `lk-drawer-desc-${this.uid}`),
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

/**
 * Trigger directive that opens the parent `LkDrawer`.
 */
@Directive({
  selector: '[lkDrawerTrigger]',
  host: {
    'data-slot': 'drawer-trigger',
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': 'ctx.open()',
    '(click)': 'onClick($event)',
  },
})
export class LkDrawerTrigger {
  protected readonly ctx = inject(LK_DRAWER_CONTEXT);

  protected onClick(event: MouseEvent): void {
    this.ctx.registerTrigger(event.currentTarget as HTMLElement);
    this.ctx.setOpen(true);
  }
}

/**
 * Close directive for `LkDrawer`.
 */
@Directive({
  selector: '[lkDrawerClose]',
  host: {
    'data-slot': 'drawer-close',
    '(click)': 'ctx.setOpen(false)',
  },
})
export class LkDrawerClose {
  protected readonly ctx = inject(LK_DRAWER_CONTEXT);
}

/**
 * Native `<dialog>` drawer surface with pointer/touch drag-to-dismiss gestures.
 */
@Component({
  selector: 'lk-drawer-content',
  template: `
    <dialog
      #dialogEl
      data-slot="drawer-content"
      [attr.data-drawer-direction]="ctx.direction()"
      [attr.data-state]="ctx.open() ? 'open' : 'closed'"
      [attr.aria-labelledby]="ctx.hasTitle() ? ctx.titleId() : null"
      [attr.aria-describedby]="ctx.hasDescription() ? ctx.descriptionId() : null"
      [class]="dialogClasses()"
      [style.transform]="dragTransform()"
      (click)="onBackdropClick($event)"
      (cancel)="onCancel($event)"
      (pointerdown)="onPointerDown($event)"
      (pointermove)="onPointerMove($event)"
      (pointerup)="onPointerUp()"
      (pointercancel)="onPointerCancel()"
    >
      @if (ctx.open()) {
        <div class="flex h-full flex-col overflow-y-auto">
          @if (ctx.direction() === 'bottom') {
            <div
              data-slot="drawer-handle"
              class="mx-auto mt-4 h-2 w-[100px] shrink-0 cursor-grab rounded-full bg-muted active:cursor-grabbing"
            ></div>
          }
          <ng-content />
          @if (ctx.direction() === 'top') {
            <div
              data-slot="drawer-handle"
              class="mx-auto mb-4 h-2 w-[100px] shrink-0 cursor-grab rounded-full bg-muted active:cursor-grabbing"
            ></div>
          }
        </div>
      }
    </dialog>
  `,
  host: {
    'data-slot': 'drawer-portal',
  },
})
export class LkDrawerContent implements OnDestroy {
  protected readonly ctx = inject(LK_DRAWER_CONTEXT);

  readonly closeOnBackdrop = input(true, { transform: booleanAttribute });
  readonly dismissible = input(true, { transform: booleanAttribute });
  readonly class = input<string>('');

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');
  private readonly wasOpen = signal(false);
  private readonly dragOffset = signal(0);
  private dragging = false;
  private activePointerId: number | null = null;
  private startX = 0;
  private startY = 0;

  protected readonly dialogClasses = computed(() =>
    cn(
      drawerDirectionVariants({ direction: this.ctx.direction() }),
      this.dragging ? 'transition-none' : 'transition-transform duration-200 ease-out',
      this.class(),
    ),
  );

  protected readonly dragTransform = computed(() => {
    const offset = this.dragOffset();
    if (offset === 0) return null;
    const dir = this.ctx.direction();
    if (dir === 'bottom') return `translate3d(0, ${offset}px, 0)`;
    if (dir === 'top') return `translate3d(0, -${offset}px, 0)`;
    if (dir === 'right') return `translate3d(${offset}px, 0, 0)`;
    return `translate3d(-${offset}px, 0, 0)`;
  });

  constructor() {
    effect(() => {
      const dialog = this.dialogRef()?.nativeElement;
      const isOpen = this.ctx.open();
      if (!isOpen) {
        this.dragOffset.set(0);
        this.dragging = false;
      }
      syncDialogOpenState(dialog, isOpen, this.ctx.restoreFocus, this.wasOpen);
    });
  }

  ngOnDestroy(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && this.wasOpen()) {
      syncDialogOpenState(dialog, false, () => {}, this.wasOpen);
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (!this.closeOnBackdrop()) return;
    if (isDialogBackdropClick(this.dialogRef()?.nativeElement, event)) {
      this.ctx.setOpen(false);
    }
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    if (this.dismissible()) {
      this.ctx.setOpen(false);
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    if (!this.dismissible() || event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog || target === dialog) return;
    if (target?.closest('button, a, input, textarea, select')) return;

    this.dragging = true;
    this.activePointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.dragOffset.set(0);
    try {
      dialog.setPointerCapture?.(event.pointerId);
    } catch {
      // Ignore synthetic PointerEvent in tests
    }
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging) return;
    const dir = this.ctx.direction();
    let delta = 0;
    if (dir === 'bottom') delta = event.clientY - this.startY;
    else if (dir === 'top') delta = this.startY - event.clientY;
    else if (dir === 'right') delta = event.clientX - this.startX;
    else delta = this.startX - event.clientX;

    this.dragOffset.set(Math.max(0, delta));
  }

  protected onPointerUp(): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.releaseCapture();
    const dialog = this.dialogRef()?.nativeElement;
    const rect = dialog?.getBoundingClientRect();
    const dir = this.ctx.direction();
    const size = dir === 'bottom' || dir === 'top' ? (rect?.height ?? 0) : (rect?.width ?? 0);
    const threshold = size > 0 ? Math.min(120, size * 0.4) : 80;

    if (this.dragOffset() >= threshold) {
      this.dragOffset.set(0);
      this.ctx.setOpen(false);
    } else {
      this.dragOffset.set(0);
    }
  }

  protected onPointerCancel(): void {
    this.dragging = false;
    this.dragOffset.set(0);
    this.releaseCapture();
  }

  private releaseCapture(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && this.activePointerId !== null) {
      try {
        if (dialog.hasPointerCapture?.(this.activePointerId)) {
          dialog.releasePointerCapture(this.activePointerId);
        }
      } catch {
        // Ignore synthetic PointerEvent in tests
      }
    }
    this.activePointerId = null;
  }
}

/**
 * Header layout container for `LkDrawerContent`.
 */
@Component({
  selector: 'lk-drawer-header',
  template: `<ng-content />`,
  host: {
    'data-slot': 'drawer-header',
    '[class]': 'hostClasses()',
  },
})
export class LkDrawerHeader {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn(
      'flex flex-col gap-0.5 p-4 group-data-[drawer-direction=bottom]/drawer-content:text-center group-data-[drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left',
      this.class(),
    ),
  );
}

/**
 * Footer layout container for `LkDrawerContent`.
 */
@Component({
  selector: 'lk-drawer-footer',
  template: `<ng-content />`,
  host: {
    'data-slot': 'drawer-footer',
    '[class]': 'hostClasses()',
  },
})
export class LkDrawerFooter {
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('mt-auto flex flex-col gap-2 p-4', this.class()),
  );
}

/**
 * Accessible heading for `LkDrawerContent`.
 */
@Component({
  selector: 'lk-drawer-title',
  template: `<ng-content />`,
  host: {
    'data-slot': 'drawer-title',
    '[attr.id]': 'ctx.titleId()',
    '[class]': 'hostClasses()',
  },
})
export class LkDrawerTitle implements OnDestroy {
  protected readonly ctx = inject(LK_DRAWER_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('font-semibold text-foreground', this.class()),
  );

  constructor() {
    this.ctx.registerTitle(true);
  }

  ngOnDestroy(): void {
    this.ctx.registerTitle(false);
  }
}

/**
 * Accessible description for `LkDrawerContent`.
 */
@Component({
  selector: 'lk-drawer-description',
  template: `<ng-content />`,
  host: {
    'data-slot': 'drawer-description',
    '[attr.id]': 'ctx.descriptionId()',
    '[class]': 'hostClasses()',
  },
})
export class LkDrawerDescription implements OnDestroy {
  protected readonly ctx = inject(LK_DRAWER_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClasses = computed(() =>
    cn('text-sm text-muted-foreground', this.class()),
  );

  constructor() {
    this.ctx.registerDescription(true);
  }

  ngOnDestroy(): void {
    this.ctx.registerDescription(false);
  }
}
