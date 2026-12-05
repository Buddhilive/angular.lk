import { Component, computed, signal } from '@angular/core';
import {
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkChartContainer,
  LkChartLegend,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';

interface AreaVariant {
  id: string;
  title: string;
  description: string;
  legend?: boolean;
  option: EChartsCoreOption;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const DESKTOP = [186, 305, 237, 73, 209, 214];
const MOBILE = [80, 200, 120, 190, 130, 140];

@Component({
  selector: 'app-area-charts-demo',
  imports: [
    LkCard,
    LkCardHeader,
    LkCardTitle,
    LkCardDescription,
    LkCardContent,
    LkChartContainer,
    LkChartLegend,
  ],
  template: `
    <div class="grid gap-6 md:grid-cols-2">
      @for (item of variants; track item.id) {
        <lk-card>
          <lk-card-header>
            <lk-card-title>{{ item.title }}</lk-card-title>
            <lk-card-description>{{ item.description }}</lk-card-description>
          </lk-card-header>
          <lk-card-content>
            <lk-chart-container [config]="config" [option]="item.option" [ariaLabel]="item.title">
              @if (item.legend) {
                <lk-chart-legend />
              }
            </lk-chart-container>
          </lk-card-content>
        </lk-card>
      }

      <lk-card class="md:col-span-2">
        <lk-card-header class="flex-row items-center justify-between">
          <div>
            <lk-card-title>Area Chart - Interactive</lk-card-title>
            <lk-card-description>Showing total visitors for the selected window</lk-card-description>
          </div>
          <div class="flex gap-1">
            @for (range of ranges; track range.id) {
              <button
                type="button"
                class="rounded-md border px-2.5 py-1 text-xs"
                [class.bg-primary]="selectedRange() === range.id"
                [class.text-primary-foreground]="selectedRange() === range.id"
                (click)="selectedRange.set(range.id)"
              >
                {{ range.label }}
              </button>
            }
          </div>
        </lk-card-header>
        <lk-card-content>
          <lk-chart-container [config]="config" [option]="interactiveOption()" ariaLabel="Interactive area chart">
            <lk-chart-legend />
          </lk-chart-container>
        </lk-card-content>
      </lk-card>
    </div>
  `,
})
export class AreaChartsDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly ranges = [
    { id: '90d' as const, label: 'Last 3 months', count: 6 },
    { id: '30d' as const, label: 'Last 30 days', count: 4 },
    { id: '7d' as const, label: 'Last 7 days', count: 2 },
  ];
  protected readonly selectedRange = signal<'90d' | '30d' | '7d'>('90d');

  protected readonly interactiveOption = computed<EChartsCoreOption>(() => {
    const count = this.ranges.find((r) => r.id === this.selectedRange())?.count ?? 6;
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 32, right: 16, top: 16, bottom: 24 },
      xAxis: { type: 'category', boundaryGap: false, data: MONTHS.slice(0, count) },
      yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
      series: [
        { name: 'desktop', type: 'line', smooth: true, areaStyle: { opacity: 0.35 }, data: DESKTOP.slice(0, count) },
        { name: 'mobile', type: 'line', smooth: true, areaStyle: { opacity: 0.35 }, data: MOBILE.slice(0, count) },
      ],
    };
  });

  protected readonly variants: AreaVariant[] = [
    {
      id: 'chart-area-default',
      title: 'Area Chart - Default',
      description: 'Smooth area curve for single series',
      option: this.makeArea([{ name: 'desktop', type: 'line', smooth: true, areaStyle: { opacity: 0.35 }, data: DESKTOP }]),
    },
    {
      id: 'chart-area-linear',
      title: 'Area Chart - Linear',
      description: 'Linear interpolation without smoothing',
      option: this.makeArea([{ name: 'desktop', type: 'line', smooth: false, areaStyle: { opacity: 0.35 }, data: DESKTOP }]),
    },
    {
      id: 'chart-area-step',
      title: 'Area Chart - Step',
      description: 'Step-function area progression',
      option: this.makeArea([{ name: 'desktop', type: 'line', step: 'middle', areaStyle: { opacity: 0.35 }, data: DESKTOP }]),
    },
    {
      id: 'chart-area-legend',
      title: 'Area Chart - Legend',
      description: 'Multi-series area with interactive legend',
      legend: true,
      option: this.makeArea([
        { name: 'desktop', type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, data: DESKTOP },
        { name: 'mobile', type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, data: MOBILE },
      ]),
    },
    {
      id: 'chart-area-stacked',
      title: 'Area Chart - Stacked',
      description: 'Stacked desktop and mobile series',
      legend: true,
      option: this.makeArea([
        { name: 'desktop', type: 'line', stack: 'total', smooth: true, areaStyle: { opacity: 0.45 }, data: DESKTOP },
        { name: 'mobile', type: 'line', stack: 'total', smooth: true, areaStyle: { opacity: 0.45 }, data: MOBILE },
      ]),
    },
    {
      id: 'chart-area-stacked-expand',
      title: 'Area Chart - Stacked Expanded',
      description: 'Percentage-normalized stacked area',
      legend: true,
      option: this.makeArea([
        {
          name: 'desktop',
          type: 'line',
          stack: 'pct',
          smooth: true,
          areaStyle: { opacity: 0.45 },
          data: DESKTOP.map((d, i) => Math.round((d / (d + MOBILE[i])) * 100)),
        },
        {
          name: 'mobile',
          type: 'line',
          stack: 'pct',
          smooth: true,
          areaStyle: { opacity: 0.45 },
          data: MOBILE.map((m, i) => Math.round((m / (DESKTOP[i] + m)) * 100)),
        },
      ]),
    },
    {
      id: 'chart-area-icons',
      title: 'Area Chart - Icons',
      description: 'Area chart with legend series markers',
      legend: true,
      option: this.makeArea([
        { name: 'desktop', type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, data: DESKTOP },
        { name: 'mobile', type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, data: MOBILE },
      ]),
    },
    {
      id: 'chart-area-gradient',
      title: 'Area Chart - Gradient',
      description: 'Vertical opacity gradient fill',
      option: this.makeArea([
        {
          name: 'desktop',
          type: 'line',
          smooth: true,
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(37, 99, 235, 0.5)' },
                { offset: 1, color: 'rgba(37, 99, 235, 0.02)' },
              ],
            },
          },
          data: DESKTOP,
        },
      ]),
    },
    {
      id: 'chart-area-axes',
      title: 'Area Chart - Axes',
      description: 'Visible X and Y axis ticks and gridlines',
      option: {
        tooltip: { trigger: 'axis' },
        grid: { left: 40, right: 16, top: 16, bottom: 28 },
        xAxis: { type: 'category', boundaryGap: false, data: MONTHS, axisLine: { show: true }, axisTick: { show: true } },
        yAxis: { type: 'value', axisLine: { show: true }, splitLine: { lineStyle: { opacity: 0.3 } } },
        series: [{ name: 'desktop', type: 'line', smooth: true, areaStyle: { opacity: 0.3 }, data: DESKTOP }],
      },
    },
  ];

  private makeArea(series: NonNullable<EChartsCoreOption['series']>): EChartsCoreOption {
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 32, right: 16, top: 16, bottom: 24 },
      xAxis: { type: 'category', boundaryGap: false, data: MONTHS, axisLine: { show: false }, axisTick: { show: false } },
      yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
      series,
    };
  }
}
