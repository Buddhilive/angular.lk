import {
  Component,
  computed,
  Directive,
  inject,
  InjectionToken,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { LucideAngularModule, Maximize2Icon, MinusIcon, PlusIcon } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import {
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
} from '../card';

export interface CanvasPosition {
  readonly x: number;
  readonly y: number;
}

export interface LkCanvasContext {
  readonly zoom: () => number;
  readonly pan: () => CanvasPosition;
  readonly zoomIn: () => void;
  readonly zoomOut: () => void;
  readonly resetView: () => void;
  readonly getNodePosition: (id: string) => CanvasPosition;
  readonly registerNode: (id: string, pos: CanvasPosition) => void;
  readonly moveNode: (id: string, pos: CanvasPosition) => void;
}

export const LK_CANVAS_CONTEXT = new InjectionToken<LkCanvasContext>('LK_CANVAS_CONTEXT');

export type CanvasPanelPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

/**
 * Interactive workflow node graph canvas with pan/zoom, draggable accessible nodes, and SVG Bézier edges.
 */
@Component({
  selector: 'lk-canvas',
  providers: [
    {
      provide: LK_CANVAS_CONTEXT,
      useFactory: () => inject(LkCanvas).context,
    },
  ],
  host: {
    'data-slot': 'canvas',
    '[class]': 'hostClass()',
    '(wheel)': 'onWheel($event)',
    '(pointerdown)': 'onCanvasPointerDown($event)',
    '(pointermove)': 'onCanvasPointerMove($event)',
    '(pointerup)': 'onCanvasPointerUp($event)',
    '(pointercancel)': 'onCanvasPointerUp($event)',
  },
  template: `
    <!-- Dot grid backdrop -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px] opacity-70"
    ></div>

    <!-- Transformed world plane -->
    <div
      data-slot="canvas-viewport"
      class="relative size-full origin-top-left"
      [style.transform]="viewportTransform()"
    >
      <svg
        class="pointer-events-none absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="lk-canvas-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" class="fill-border" />
          </marker>
        </defs>
        <ng-content select="lk-canvas-edge, lk-canvas-connection, [lkCanvasEdge]" />
      </svg>
      <ng-content />
    </div>

    <!-- HUD overlay layer (controls & panels) -->
    <ng-content select="lk-canvas-controls, lk-canvas-panel" />
  `,
})
export class LkCanvas {
  readonly zoom = model<number>(1);
  readonly pan = model<CanvasPosition>({ x: 0, y: 0 });
  readonly minZoom = input<number>(0.4);
  readonly maxZoom = input<number>(2);
  readonly class = input<string>('');

  private readonly nodePositions = signal<Record<string, CanvasPosition>>({});
  private panning = false;
  private panStart: CanvasPosition = { x: 0, y: 0 };
  private originPan: CanvasPosition = { x: 0, y: 0 };

  protected readonly hostClass = computed(() =>
    cn(
      'relative block h-[420px] w-full overflow-hidden rounded-lg border border-border bg-muted/20 select-none',
      this.class(),
    ),
  );

  protected readonly viewportTransform = computed(() => {
    const p = this.pan();
    const z = this.zoom();
    return `translate(${p.x}px, ${p.y}px) scale(${z})`;
  });

  readonly context: LkCanvasContext = {
    zoom: () => this.zoom(),
    pan: () => this.pan(),
    zoomIn: () =>
      this.zoom.update((z) => Math.min(this.maxZoom(), Number((z + 0.15).toFixed(2)))),
    zoomOut: () =>
      this.zoom.update((z) => Math.max(this.minZoom(), Number((z - 0.15).toFixed(2)))),
    resetView: () => {
      this.zoom.set(1);
      this.pan.set({ x: 0, y: 0 });
    },
    getNodePosition: (id: string) => this.nodePositions()[id] ?? { x: 0, y: 0 },
    registerNode: (id: string, pos: CanvasPosition) => {
      this.nodePositions.update((prev) => (prev[id] ? prev : { ...prev, [id]: pos }));
    },
    moveNode: (id: string, pos: CanvasPosition) => {
      this.nodePositions.update((prev) => ({ ...prev, [id]: pos }));
    },
  };

  protected onWheel(event: WheelEvent): void {
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
      const delta = event.deltaY < 0 ? 0.1 : -0.1;
      this.zoom.update((z) =>
        Math.max(this.minZoom(), Math.min(this.maxZoom(), Number((z + delta).toFixed(2)))),
      );
    }
  }

  protected onCanvasPointerDown(event: PointerEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('[data-slot="canvas-node"], button, input, [data-slot="canvas-controls"]')) {
      return;
    }
    this.panning = true;
    this.panStart = { x: event.clientX, y: event.clientY };
    this.originPan = this.pan();
    const host = event.currentTarget as HTMLElement | null;
    if (host && typeof host.setPointerCapture === 'function') {
      try {
        host.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic events may lack active pointer
      }
    }
  }

  protected onCanvasPointerMove(event: PointerEvent): void {
    if (!this.panning) return;
    this.pan.set({
      x: this.originPan.x + (event.clientX - this.panStart.x),
      y: this.originPan.y + (event.clientY - this.panStart.y),
    });
  }

  protected onCanvasPointerUp(event: PointerEvent): void {
    this.panning = false;
    const host = event.currentTarget as HTMLElement | null;
    if (host && typeof host.hasPointerCapture === 'function' && host.hasPointerCapture(event.pointerId)) {
      host.releasePointerCapture(event.pointerId);
    }
  }
}

@Component({
  selector: 'lk-canvas-controls',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'canvas-controls',
    '[class]': 'hostClass()',
  },
  template: `
    <button
      type="button"
      [class]="btnClass()"
      aria-label="Zoom out"
      (click)="ctx.zoomOut()"
    >
      <lucide-icon [img]="MinusIcon" class="size-3.5" aria-hidden="true" />
    </button>
    <span class="px-1.5 font-mono text-[11px] text-muted-foreground tabular-nums">
      {{ zoomPercent() }}%
    </span>
    <button
      type="button"
      [class]="btnClass()"
      aria-label="Zoom in"
      (click)="ctx.zoomIn()"
    >
      <lucide-icon [img]="PlusIcon" class="size-3.5" aria-hidden="true" />
    </button>
    <button
      type="button"
      [class]="btnClass()"
      aria-label="Reset view"
      (click)="ctx.resetView()"
    >
      <lucide-icon [img]="Maximize2Icon" class="size-3.5" aria-hidden="true" />
    </button>
  `,
})
export class LkCanvasControls {
  protected readonly ctx = inject(LK_CANVAS_CONTEXT);
  protected readonly PlusIcon = PlusIcon;
  protected readonly MinusIcon = MinusIcon;
  protected readonly Maximize2Icon = Maximize2Icon;

  readonly class = input<string>('');
  protected readonly zoomPercent = computed(() => Math.round(this.ctx.zoom() * 100));
  protected readonly btnClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' })),
  );
  protected readonly hostClass = computed(() =>
    cn(
      'absolute bottom-3 left-3 z-20 flex items-center gap-0.5 rounded-md border border-border bg-card/95 p-1 shadow-xs backdrop-blur-xs',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-canvas-panel',
  host: {
    'data-slot': 'canvas-panel',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkCanvasPanel {
  readonly position = input<CanvasPanelPosition>('top-left');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'absolute z-20 m-3 rounded-md border border-border bg-card/95 p-1.5 shadow-xs backdrop-blur-xs',
      this.position() === 'top-left' && 'top-0 left-0',
      this.position() === 'top-right' && 'top-0 right-0',
      this.position() === 'bottom-left' && 'bottom-0 left-0',
      this.position() === 'bottom-right' && 'bottom-0 right-0',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-canvas-toolbar, [lkCanvasToolbar]',
  host: {
    'data-slot': 'canvas-toolbar',
    '[class]': 'hostClass()',
  },
})
export class LkCanvasToolbar {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'flex items-center gap-1 rounded-sm border border-border bg-card p-1 shadow-xs',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-canvas-node',
  imports: [LkCard],
  host: {
    'data-slot': 'canvas-node',
    tabindex: '0',
    role: 'group',
    '[attr.data-node-id]': 'nodeId()',
    '[style.transform]': 'nodeTransform()',
    '[class]': 'hostClass()',
    '(pointerdown)': 'onPointerDown($event)',
    '(pointermove)': 'onPointerMove($event)',
    '(pointerup)': 'onPointerUp($event)',
    '(pointercancel)': 'onPointerUp($event)',
    '(keydown)': 'onKeydown($event)',
  },
  template: `
    @if (handles().target) {
      <span
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rounded-full border border-border bg-background"
      ></span>
    }
    <lk-card class="size-full gap-0 py-0 shadow-sm">
      <ng-content />
    </lk-card>
    @if (handles().source) {
      <span
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full border border-border bg-background"
      ></span>
    }
  `,
})
export class LkCanvasNode {
  protected readonly ctx = inject(LK_CANVAS_CONTEXT, { optional: true });

  readonly nodeId = input<string>('');
  readonly x = model<number>(0);
  readonly y = model<number>(0);
  readonly handles = input<{ target?: boolean; source?: boolean }>({
    target: true,
    source: true,
  });
  readonly class = input<string>('');
  readonly positionChange = output<CanvasPosition>();

  private dragging = false;
  private startPointer: CanvasPosition = { x: 0, y: 0 };
  private startNode: CanvasPosition = { x: 0, y: 0 };

  protected readonly hostClass = computed(() =>
    cn(
      'absolute top-0 left-0 block w-64 cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-ring rounded-xl',
      this.class(),
    ),
  );

  protected readonly nodeTransform = computed(() => `translate(${this.x()}px, ${this.y()}px)`);

  ngOnInit(): void {
    const id = this.nodeId();
    if (id) {
      this.ctx?.registerNode(id, { x: this.x(), y: this.y() });
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    event.stopPropagation();
    this.dragging = true;
    this.startPointer = { x: event.clientX, y: event.clientY };
    this.startNode = { x: this.x(), y: this.y() };
    const host = event.currentTarget as HTMLElement | null;
    if (host && typeof host.setPointerCapture === 'function') {
      try {
        host.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic events may lack active pointer
      }
    }
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging) return;
    const zoom = this.ctx?.zoom() ?? 1;
    const next = {
      x: Math.round(this.startNode.x + (event.clientX - this.startPointer.x) / zoom),
      y: Math.round(this.startNode.y + (event.clientY - this.startPointer.y) / zoom),
    };
    this.applyPosition(next);
  }

  protected onPointerUp(event: PointerEvent): void {
    this.dragging = false;
    const host = event.currentTarget as HTMLElement | null;
    if (host && typeof host.hasPointerCapture === 'function' && host.hasPointerCapture(event.pointerId)) {
      host.releasePointerCapture(event.pointerId);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? 25 : 10;
    let dx = 0;
    let dy = 0;
    if (event.key === 'ArrowLeft') dx = -step;
    else if (event.key === 'ArrowRight') dx = step;
    else if (event.key === 'ArrowUp') dy = -step;
    else if (event.key === 'ArrowDown') dy = step;
    else return;

    event.preventDefault();
    this.applyPosition({ x: this.x() + dx, y: this.y() + dy });
  }

  private applyPosition(pos: CanvasPosition): void {
    this.x.set(pos.x);
    this.y.set(pos.y);
    this.positionChange.emit(pos);
    const id = this.nodeId();
    if (id) {
      this.ctx?.moveNode(id, pos);
    }
  }
}

@Component({
  selector: 'lk-canvas-node-header',
  imports: [LkCardHeader],
  template: `
    <lk-card-header [class]="headerClass()">
      <ng-content />
    </lk-card-header>
  `,
})
export class LkCanvasNodeHeader {
  readonly class = input<string>('');
  protected readonly headerClass = computed(() =>
    cn('border-b border-border bg-secondary/60 px-3.5 py-2.5 rounded-t-xl', this.class()),
  );
}

@Component({
  selector: 'lk-canvas-node-title',
  imports: [LkCardTitle],
  template: `
    <lk-card-title [class]="titleClass()">
      <ng-content />
    </lk-card-title>
  `,
})
export class LkCanvasNodeTitle {
  readonly class = input<string>('');
  protected readonly titleClass = computed(() => cn('text-xs font-semibold', this.class()));
}

@Component({
  selector: 'lk-canvas-node-description',
  imports: [LkCardDescription],
  template: `
    <lk-card-description [class]="descClass()">
      <ng-content />
    </lk-card-description>
  `,
})
export class LkCanvasNodeDescription {
  readonly class = input<string>('');
  protected readonly descClass = computed(() => cn('text-[11px]', this.class()));
}

@Component({
  selector: 'lk-canvas-node-content',
  imports: [LkCardContent],
  template: `
    <lk-card-content [class]="contentClass()">
      <ng-content />
    </lk-card-content>
  `,
})
export class LkCanvasNodeContent {
  readonly class = input<string>('');
  protected readonly contentClass = computed(() => cn('p-3 text-xs', this.class()));
}

@Component({
  selector: 'lk-canvas-node-footer',
  imports: [LkCardFooter],
  template: `
    <lk-card-footer [class]="footerClass()">
      <ng-content />
    </lk-card-footer>
  `,
})
export class LkCanvasNodeFooter {
  readonly class = input<string>('');
  protected readonly footerClass = computed(() =>
    cn('border-t border-border bg-secondary/40 px-3.5 py-2 text-[11px] rounded-b-xl', this.class()),
  );
}

@Component({
  selector: 'lk-canvas-edge, [lkCanvasEdge]',
  template: `
    <svg class="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
      <path
        [attr.d]="pathD()"
        fill="none"
        [attr.stroke-width]="2"
        [attr.stroke-dasharray]="animated() ? '5 5' : null"
        marker-end="url(#lk-canvas-arrow)"
        [class]="pathClass()"
      />
    </svg>
  `,
})
export class LkCanvasEdge {
  readonly sourceX = input<number>(0);
  readonly sourceY = input<number>(0);
  readonly targetX = input<number>(120);
  readonly targetY = input<number>(0);
  readonly animated = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly pathD = computed(() => {
    const sx = this.sourceX();
    const sy = this.sourceY();
    const tx = this.targetX();
    const ty = this.targetY();
    const dx = Math.max(40, Math.abs(tx - sx) * 0.5);
    return `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
  });

  protected readonly pathClass = computed(() =>
    cn('stroke-border transition-colors', this.animated() && 'stroke-primary', this.class()),
  );
}

@Component({
  selector: 'lk-canvas-connection',
  template: `
    <svg class="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
      <path
        [attr.d]="pathD()"
        fill="none"
        stroke-width="2"
        stroke-dasharray="4 4"
        class="stroke-primary/70"
      />
      <circle [attr.cx]="targetX()" [attr.cy]="targetY()" r="3.5" class="fill-primary" />
    </svg>
  `,
})
export class LkCanvasConnection {
  readonly sourceX = input<number>(0);
  readonly sourceY = input<number>(0);
  readonly targetX = input<number>(100);
  readonly targetY = input<number>(40);

  protected readonly pathD = computed(() => {
    const sx = this.sourceX();
    const sy = this.sourceY();
    const tx = this.targetX();
    const ty = this.targetY();
    const midX = (sx + tx) / 2;
    return `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ty}, ${tx} ${ty}`;
  });
}
