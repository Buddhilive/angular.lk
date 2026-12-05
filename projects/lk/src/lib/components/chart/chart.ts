import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { cn } from '../../utils/cn';
import {
  ensureEChartsRegistered,
  initECharts,
  type ECharts,
  type EChartsCoreOption,
} from './chart-echarts';
import {
  buildChartCssVars,
  type ChartConfig,
  readChartThemeTokens,
} from './chart-theme';

export type ChartRenderer = 'svg' | 'canvas';

export const LK_CHART_RENDERER = new InjectionToken<ChartRenderer>('LK_CHART_RENDERER');

export interface LkChartContext {
  config: () => ChartConfig;
  toggleSeries: (seriesName: string) => void;
  hiddenSeries: () => ReadonlySet<string>;
}

export const LK_CHART_CONTEXT = new InjectionToken<LkChartContext>('LK_CHART_CONTEXT');

export interface TooltipFormatterParam {
  name?: string;
  seriesName?: string;
  value?: unknown;
  color?: string;
  marker?: string;
}

/**
 * Builds an XSS-safe DOM element for ECharts HTML tooltips using `textContent`
 * rather than unescaped string interpolation.
 */
export function buildSafeTooltipElement(
  doc: Document,
  config: ChartConfig,
  params: TooltipFormatterParam | TooltipFormatterParam[],
  options?: { hideLabel?: boolean; indicator?: 'dot' | 'line' | 'dashed' },
): HTMLElement {
  const list = Array.isArray(params) ? params : [params];
  const root = doc.createElement('div');
  root.className =
    'grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-xl';

  const first = list[0];
  if (!options?.hideLabel && first?.name) {
    const labelEl = doc.createElement('div');
    labelEl.className = 'font-medium';
    labelEl.textContent = String(first.name);
    root.appendChild(labelEl);
  }

  const rows = doc.createElement('div');
  rows.className = 'grid gap-1';

  for (const item of list) {
    const row = doc.createElement('div');
    row.className = 'flex items-center justify-between gap-3';

    const left = doc.createElement('div');
    left.className = 'flex items-center gap-1.5 text-muted-foreground';

    const swatch = doc.createElement('span');
    const indicator = options?.indicator ?? 'dot';
    swatch.className =
      indicator === 'line'
        ? 'inline-block h-2.5 w-1 shrink-0 rounded-[2px]'
        : indicator === 'dashed'
          ? 'inline-block h-2.5 w-0 border-l-2 border-dashed shrink-0'
          : 'inline-block size-2.5 shrink-0 rounded-[2px]';
    const seriesKey = item.seriesName ?? '';
    const cfg = config[seriesKey];
    const color = typeof item.color === 'string' ? item.color : 'currentColor';
    if (indicator === 'dashed') {
      swatch.style.borderColor = color;
    } else {
      swatch.style.backgroundColor = color;
    }

    const nameSpan = doc.createElement('span');
    nameSpan.textContent = cfg?.label ?? seriesKey;

    left.appendChild(swatch);
    left.appendChild(nameSpan);

    const valSpan = doc.createElement('span');
    valSpan.className = 'font-mono font-medium tabular-nums text-foreground';
    const rawVal = Array.isArray(item.value) ? item.value[item.value.length - 1] : item.value;
    valSpan.textContent = rawVal !== undefined && rawVal !== null ? String(rawVal) : '';

    row.appendChild(left);
    row.appendChild(valSpan);
    rows.appendChild(row);
  }

  root.appendChild(rows);
  return root;
}

@Component({
  selector: 'lk-chart-legend',
  host: {
    'data-slot': 'chart-legend',
    '[class]': 'hostClass()',
  },
  template: `
    @for (entry of entries(); track entry.key) {
      <button
        type="button"
        [attr.aria-pressed]="!isHidden(entry.label)"
        class="inline-flex items-center gap-1.5 rounded-sm px-1.5 py-0.5 text-xs text-muted-foreground transition-opacity hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[pressed=false]:opacity-45"
        (click)="ctx.toggleSeries(entry.label)"
      >
        <span
          class="size-2 shrink-0 rounded-[2px]"
          [style.background-color]="'var(--color-' + entry.key + ')'"
          aria-hidden="true"
        ></span>
        <span>{{ entry.label }}</span>
      </button>
    }
  `,
})
export class LkChartLegend {
  protected readonly ctx = inject(LK_CHART_CONTEXT);
  readonly class = input<string>('');

  protected readonly entries = computed(() =>
    Object.entries(this.ctx.config()).map(([key, item]) => ({
      key,
      label: item.label ?? key,
    })),
  );

  protected readonly hostClass = computed(() =>
    cn('flex flex-wrap items-center justify-center gap-3 pt-3', this.class()),
  );

  protected isHidden(label: string): boolean {
    return this.ctx.hiddenSeries().has(label);
  }
}

@Component({
  selector: 'lk-chart-container',
  providers: [
    {
      provide: LK_CHART_CONTEXT,
      useFactory: () => inject(LkChartContainer).context,
    },
  ],
  host: {
    'data-slot': 'chart',
    role: 'figure',
    '[attr.aria-label]': 'ariaLabel()',
    '[class]': 'hostClass()',
    '[style]': 'cssVarStyle()',
  },
  template: `
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {{ liveAnnouncement() }}
    </div>
    <div
      #canvasEl
      data-slot="chart-canvas"
      tabindex="0"
      role="img"
      [attr.aria-label]="ariaLabel()"
      class="h-full min-h-[200px] w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      (keydown)="onKeydown($event)"
    ></div>
    <ng-content />
  `,
})
export class LkChartContainer {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly themeService = inject(ThemeService, { optional: true });
  private readonly injectedRenderer = inject(LK_CHART_RENDERER, { optional: true });

  readonly config = input.required<ChartConfig>();
  readonly option = input.required<EChartsCoreOption>();
  readonly renderer = input<ChartRenderer>(this.injectedRenderer ?? 'svg');
  readonly ariaLabel = input<string>('Data visualization chart');
  readonly decal = input<boolean>(false);
  readonly class = input<string>('');

  private readonly canvasEl = viewChild.required<ElementRef<HTMLElement>>('canvasEl');
  private readonly chartInstance = signal<ECharts | null>(null);
  private readonly hiddenSeriesSet = signal<Set<string>>(new Set());
  protected readonly liveAnnouncement = signal<string>('');
  private activePointIndex = -1;

  protected readonly hostClass = computed(() =>
    cn('flex aspect-video w-full flex-col justify-center text-xs', this.class()),
  );

  protected readonly isDark = computed(() => {
    const mode = this.themeService?.mode();
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return this.doc.documentElement.classList.contains('dark');
  });

  protected readonly cssVarStyle = computed(() => {
    const vars = buildChartCssVars(
      this.config(),
      this.isDark(),
      this.hostEl.nativeElement,
      this.doc,
    );
    return Object.entries(vars)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ');
  });

  readonly context: LkChartContext = {
    config: () => this.config(),
    hiddenSeries: () => this.hiddenSeriesSet(),
    toggleSeries: (seriesName: string) => this.toggleSeries(seriesName),
  };

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      ensureEChartsRegistered();

      const target = this.canvasEl().nativeElement;
      const chart = initECharts(target, undefined, { renderer: this.renderer() });
      this.chartInstance.set(chart);

      chart.on('mouseover', (params: { name?: string; seriesName?: string; value?: unknown }) => {
        const label = params.name ?? params.seriesName ?? '';
        const val = Array.isArray(params.value)
          ? params.value[params.value.length - 1]
          : params.value;
        if (label) {
          this.liveAnnouncement.set(`${label}: ${val ?? ''}`);
        }
      });

      let ro: ResizeObserver | null = null;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(() => chart.resize());
        ro.observe(target);
      }

      this.destroyRef.onDestroy(() => {
        ro?.disconnect();
        chart.dispose();
        this.chartInstance.set(null);
      });
    });

    effect(() => {
      const chart = this.chartInstance();
      const baseOption = this.option();
      const cfg = this.config();
      const _dark = this.isDark();
      const _theme = this.themeService?.theme();
      if (!chart) return;

      const tokens = readChartThemeTokens(this.hostEl.nativeElement, this.doc);
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const merged: EChartsCoreOption = {
        color: tokens.palette,
        textStyle: { color: tokens.foreground },
        aria: {
          enabled: true,
          decal: { show: this.decal() },
        },
        ...(prefersReducedMotion ? { animation: false } : {}),
        ...baseOption,
      };

      // Attach XSS-safe tooltip formatter if tooltip is configured without custom formatter
      if (merged['tooltip'] && typeof merged['tooltip'] === 'object') {
        const tip = merged['tooltip'] as Record<string, unknown>;
        if (!tip['formatter']) {
          merged['tooltip'] = {
            confine: true,
            renderMode: 'html',
            backgroundColor: 'transparent',
            borderWidth: 0,
            padding: 0,
            extraCssText: 'box-shadow: none;',
            ...tip,
            formatter: (params: TooltipFormatterParam | TooltipFormatterParam[]) =>
              buildSafeTooltipElement(this.doc, cfg, params),
          };
        }
      }

      chart.setOption(merged, { notMerge: true });
    });
  }

  toggleSeries(seriesName: string): void {
    const chart = this.chartInstance();
    const next = new Set(this.hiddenSeriesSet());
    if (next.has(seriesName)) {
      next.delete(seriesName);
    } else {
      next.add(seriesName);
    }
    this.hiddenSeriesSet.set(next);
    chart?.dispatchAction({ type: 'legendToggleSelect', name: seriesName });
  }

  protected onKeydown(event: KeyboardEvent): void {
    const chart = this.chartInstance();
    if (!chart) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.activePointIndex += 1;
      chart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: this.activePointIndex });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.activePointIndex = Math.max(0, this.activePointIndex - 1);
      chart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: this.activePointIndex });
    }
  }
}
