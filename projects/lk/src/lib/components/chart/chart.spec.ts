import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  buildSafeTooltipElement,
  LK_CHART_RENDERER,
  LkChartContainer,
  LkChartLegend,
  type ChartConfig,
  type EChartsCoreOption,
} from './index';

describe('LkChartContainer', () => {
  const resizeCallbacks: ResizeObserverCallback[] = [];

  beforeEach(() => {
    resizeCallbacks.length = 0;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeCallbacks.push(cb);
        }
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(400);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(300);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('injects ChartConfig CSS variables, renders SVG chart, toggles legend, and disposes cleanly', async () => {
    @Component({
      imports: [LkChartContainer, LkChartLegend],
      template: `
        <lk-chart-container [config]="config" [option]="option()">
          <lk-chart-legend />
        </lk-chart-container>
      `,
    })
    class Host {
      readonly config: ChartConfig = {
        desktop: { label: 'Desktop', color: '#2563eb' },
        mobile: { label: 'Mobile', theme: { light: '#60a5fa', dark: '#1d4ed8' } },
      };
      readonly option = signal<EChartsCoreOption>({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar'] },
        yAxis: { type: 'value' },
        series: [
          { name: 'Desktop', type: 'bar', data: [120, 200, 150] },
          { name: 'Mobile', type: 'bar', data: [80, 110, 95] },
        ],
      });
    }

    const fixture = TestBed.configureTestingModule({
      imports: [Host],
      providers: [{ provide: LK_CHART_RENDERER, useValue: 'svg' }],
    }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const chartEl = root.querySelector('[data-slot="chart"]') as HTMLElement;
    const canvasEl = root.querySelector('[data-slot="chart-canvas"]') as HTMLElement;
    const legendBtns = Array.from(
      root.querySelectorAll('[data-slot="chart-legend"] button'),
    ) as HTMLButtonElement[];

    expect(chartEl.getAttribute('style')).toContain('--color-desktop');
    expect(chartEl.getAttribute('style')).toContain('--color-mobile');
    expect(canvasEl.querySelector('svg')).toBeTruthy();

    expect(legendBtns.length).toBe(2);
    expect(legendBtns[0].getAttribute('aria-pressed')).toBe('true');
    legendBtns[0].click();
    await fixture.whenStable();
    expect(legendBtns[0].getAttribute('aria-pressed')).toBe('false');

    // ResizeObserver callback executes without error
    resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));

    fixture.destroy();
  });

  it('builds XSS-safe tooltip DOM elements without interpreting HTML tags', () => {
    const el = buildSafeTooltipElement(
      document,
      { desktop: { label: 'Desktop', color: '#2563eb' } },
      { name: '<img src=x onerror=alert(1)>', seriesName: 'desktop', value: 42, color: '#2563eb' },
    );

    expect(el.querySelector('img')).toBeNull();
    expect(el.textContent).toContain('<img src=x onerror=alert(1)>');
    expect(el.textContent).toContain('Desktop');
    expect(el.textContent).toContain('42');
  });
});
