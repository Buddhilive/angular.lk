import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  numberAttribute,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { GripVertical, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';

export type ResizableDirection = 'horizontal' | 'vertical';

export const LK_RESIZABLE_PANEL_GROUP = new InjectionToken<LkResizablePanelGroup>(
  'LK_RESIZABLE_PANEL_GROUP',
);

/**
 * Individual resizable pane inside a `LkResizablePanelGroup`.
 */
@Component({
  selector: 'lk-resizable-panel',
  template: `<ng-content />`,
  host: {
    'data-slot': 'resizable-panel',
    '[class]': 'hostClasses()',
    '[style.flexBasis.%]': 'size()',
    '[style.flexGrow]': '0',
    '[style.flexShrink]': '0',
    '[attr.data-collapsed]': 'isCollapsed() ? "" : null',
  },
})
export class LkResizablePanel {
  readonly defaultSize = input<number | undefined>(undefined);
  readonly minSize = input(10, { transform: numberAttribute });
  readonly maxSize = input(100, { transform: numberAttribute });
  readonly collapsible = input(false, { transform: booleanAttribute });
  readonly collapsedSize = input(0, { transform: numberAttribute });
  readonly class = input<string>('');

  readonly size = signal(50);
  readonly sizeChange = output<number>();

  readonly isCollapsed = computed(() => this.collapsible() && this.size() <= this.collapsedSize());
  protected readonly hostClasses = computed(() => cn('block overflow-hidden', this.class()));

  setSize(next: number): void {
    this.size.set(next);
    this.sizeChange.emit(next);
  }
}

/**
 * Focusable drag & keyboard separator (`role="separator"`) between two `LkResizablePanel`s.
 */
@Component({
  selector: 'lk-resizable-handle',
  imports: [LucideAngularModule],
  template: `
    @if (withHandle()) {
      <div
        class="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border"
      >
        <lucide-icon
          [img]="GripVertical"
          aria-hidden="true"
          [class]="gripClasses()"
        />
      </div>
    }
  `,
  host: {
    role: 'separator',
    'data-slot': 'resizable-handle',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[attr.aria-orientation]': 'group.direction() === "horizontal" ? "vertical" : "horizontal"',
    '[attr.aria-valuenow]': 'currentValue()',
    '[attr.aria-valuemin]': 'minValue()',
    '[attr.aria-valuemax]': 'maxValue()',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[class]': 'hostClasses()',
    '(pointerdown)': 'onPointerDown($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class LkResizableHandle {
  protected readonly group = inject(LK_RESIZABLE_PANEL_GROUP);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly GripVertical = GripVertical;

  readonly withHandle = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string>('Resize panels');
  readonly class = input<string>('');

  private dragCleanup: (() => void) | null = null;

  protected readonly handleIndex = computed(() => this.group.indexOfHandle(this));
  protected readonly currentValue = computed(() => {
    const panel = this.group.panelBefore(this.handleIndex());
    return panel ? Math.round(panel.size()) : 50;
  });
  protected readonly minValue = computed(() => {
    const panel = this.group.panelBefore(this.handleIndex());
    return panel ? panel.minSize() : 0;
  });
  protected readonly maxValue = computed(() => {
    const panel = this.group.panelBefore(this.handleIndex());
    return panel ? panel.maxSize() : 100;
  });

  protected readonly gripClasses = computed(() =>
    cn('size-2.5', this.group.direction() === 'vertical' && 'rotate-90'),
  );

  protected readonly hostClasses = computed(() =>
    cn(
      'bg-border focus-visible:ring-ring/50 relative flex items-center justify-center after:absolute focus-visible:ring-[3px] focus-visible:outline-hidden select-none',
      this.group.direction() === 'horizontal'
        ? 'w-px cursor-col-resize after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2'
        : 'h-px w-full cursor-row-resize after:inset-x-0 after:top-1/2 after:h-1 after:-translate-y-1/2',
      this.disabled() && 'pointer-events-none opacity-50',
      this.class(),
    ),
  );

  constructor() {
    this.destroyRef.onDestroy(() => this.stopDrag());
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.disabled() || !isPlatformBrowser(this.platformId)) return;
    event.preventDefault();

    const isHorizontal = this.group.direction() === 'horizontal';
    let lastPos = isHorizontal ? event.clientX : event.clientY;
    const containerSize = this.group.getContainerDimension();
    if (containerSize <= 0) return;

    const onMove = (moveEvent: PointerEvent) => {
      const currentPos = isHorizontal ? moveEvent.clientX : moveEvent.clientY;
      const deltaPx = currentPos - lastPos;
      lastPos = currentPos;
      const deltaPct = (deltaPx / containerSize) * 100;
      this.group.resizeByDelta(this.handleIndex(), deltaPct);
    };

    const onUp = () => this.stopDrag();

    this.document.addEventListener('pointermove', onMove);
    this.document.addEventListener('pointerup', onUp);
    this.dragCleanup = () => {
      this.document.removeEventListener('pointermove', onMove);
      this.document.removeEventListener('pointerup', onUp);
    };
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;

    const isHorizontal = this.group.direction() === 'horizontal';
    const step = event.shiftKey ? 10 : 2;
    const idx = this.handleIndex();

    if (
      (isHorizontal && event.key === 'ArrowRight') ||
      (!isHorizontal && event.key === 'ArrowDown')
    ) {
      event.preventDefault();
      this.group.resizeByDelta(idx, step);
    } else if (
      (isHorizontal && event.key === 'ArrowLeft') ||
      (!isHorizontal && event.key === 'ArrowUp')
    ) {
      event.preventDefault();
      this.group.resizeByDelta(idx, -step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.group.resizeByDelta(idx, -100);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.group.resizeByDelta(idx, 100);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.group.toggleCollapseBefore(idx);
    }
  }

  private stopDrag(): void {
    this.dragCleanup?.();
    this.dragCleanup = null;
  }
}

/**
 * Flex panel group managing proportional panel sizes, constraints, and resize handles.
 */
@Component({
  selector: 'lk-resizable-panel-group',
  template: `<ng-content />`,
  providers: [{ provide: LK_RESIZABLE_PANEL_GROUP, useExisting: LkResizablePanelGroup }],
  host: {
    'data-slot': 'resizable-panel-group',
    '[attr.data-panel-group-direction]': 'direction()',
    '[class]': 'hostClasses()',
  },
})
export class LkResizablePanelGroup {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly panels = contentChildren(LkResizablePanel);
  private readonly handles = contentChildren(LkResizableHandle);

  readonly direction = input<ResizableDirection>('horizontal');
  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'flex h-full w-full',
      this.direction() === 'vertical' ? 'flex-col' : 'flex-row',
      this.class(),
    ),
  );

  constructor() {
    effect(() => {
      const list = this.panels();
      if (list.length === 0) return;

      const specified = list.map((p) => p.defaultSize());
      const specifiedSum = specified.reduce<number>((sum, val) => sum + (val ?? 0), 0);
      const unspecifiedCount = specified.filter((v) => v === undefined).length;
      const fallbackSize =
        unspecifiedCount > 0 ? Math.max(0, 100 - specifiedSum) / unspecifiedCount : 0;

      list.forEach((panel, i) => {
        panel.setSize(specified[i] ?? fallbackSize);
      });
    });
  }

  indexOfHandle(handle: LkResizableHandle): number {
    return this.handles().indexOf(handle);
  }

  panelBefore(handleIndex: number): LkResizablePanel | undefined {
    if (handleIndex < 0) return undefined;
    return this.panels()[handleIndex];
  }

  getContainerDimension(): number {
    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    return this.direction() === 'horizontal' ? rect.width : rect.height;
  }

  resizeByDelta(handleIndex: number, deltaPercent: number): void {
    const list = this.panels();
    const prev = list[handleIndex];
    const next = list[handleIndex + 1];
    if (!prev || !next) return;

    const total = prev.size() + next.size();
    const minPrev = prev.collapsible() ? prev.collapsedSize() : prev.minSize();
    const maxPrev = Math.min(prev.maxSize(), total - next.minSize());

    let desiredPrev = prev.size() + deltaPercent;
    if (prev.collapsible() && desiredPrev < prev.minSize() / 2) {
      desiredPrev = prev.collapsedSize();
    } else {
      desiredPrev = Math.max(minPrev, Math.min(maxPrev, desiredPrev));
    }

    const desiredNext = Math.max(next.minSize(), Math.min(next.maxSize(), total - desiredPrev));
    prev.setSize(total - desiredNext);
    next.setSize(desiredNext);
  }

  toggleCollapseBefore(handleIndex: number): void {
    const list = this.panels();
    const prev = list[handleIndex];
    const next = list[handleIndex + 1];
    if (!prev || !next || !prev.collapsible()) return;

    const total = prev.size() + next.size();
    const targetPrev = prev.isCollapsed() ? (prev.defaultSize() ?? prev.minSize()) : prev.collapsedSize();
    const clampedPrev = Math.min(total - next.minSize(), Math.max(prev.collapsedSize(), targetPrev));
    prev.setSize(clampedPrev);
    next.setSize(total - clampedPrev);
  }
}
