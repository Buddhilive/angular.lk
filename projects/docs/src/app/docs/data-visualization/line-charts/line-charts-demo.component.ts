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

interface LineVariant {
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
  selector: 'app-line-charts-demo',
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
            <lk-card-title>Line Chart - Interactive</lk-card-title>
            <lk-card-description>Toggle active series</lk-card-description>
          </div>
          <div class="flex gap-1">
            @for (key of ['desktop', 'mobile']; track key) {
              <button
                type="button"
                class="rounded-md border px-2.5 py-1 text-xs capitalize"
                [class.bg-primary]="activeSeries() === key"
                [class.text-primary-foreground]="activeSeries() === key"
                (click)="activeSeries.set($any(key))"
              >
                {{ key }}
              </button>
            }
          </div>
        </lk-card-header>
        <lk-card-content>
          <lk-chart-container [config]="config" [option]="interactiveOption()" ariaLabel="Interactive line chart" />
        </lk-card-content>
      </lk-card>
    </div>
  `,
})
export class LineChartsDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly activeSeries = signal<'desktop' | 'mobile'>('desktop');

  protected readonly interactiveOption = computed<EChartsCoreOption>(() => ({
    tooltip: { trigger: 'axis' },
    grid: { left: 32, right: 16, top: 16, bottom: 24 },
    xAxis: { type: 'category', data: MONTHS },
    yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
    series: [
      {
        name: this.activeSeries(),
        type: 'line',
        smooth: true,
        data: this.activeSeries() === 'desktop' ? DESKTOP : MOBILE,
      },
    ],
  }));

  protected readonly variants: LineVariant[] = [
    {
      id: 'chart-line-default',
      title: 'Line Chart - Default',
      description: 'Smooth line without visible point markers',
      option: this.makeLine([{ name: 'desktop', type: 'line', smooth: true, showSymbol: false, data: DESKTOP }]),
    },
    {
      id: 'chart-line-linear',
      title: 'Line Chart - Linear',
      description: 'Linear segments between points',
      option: this.makeLine([{ name: 'desktop', type: 'line', smooth: false, showSymbol: false, data: DESKTOP }]),
    },
    {
      id: 'chart-line-step',
      title: 'Line Chart - Step',
      description: 'Step-line progression',
      option: this.makeLine([{ name: 'desktop', type: 'line', step: 'middle', showSymbol: false, data: DESKTOP }]),
    },
    {
      id: 'chart-line-multiple',
      title: 'Line Chart - Multiple',
      description: 'Multi-series comparison',
      legend: true,
      option: this.makeLine([
        { name: 'desktop', type: 'line', smooth: true, showSymbol: false, data: DESKTOP },
        { name: 'mobile', type: 'line', smooth: true, showSymbol: false, data: MOBILE },
      ]),
    },
    {
      id: 'chart-line-dots',
      title: 'Line Chart - Dots',
      description: 'Visible data point markers',
      option: this.makeLine([{ name: 'desktop', type: 'line', smooth: true, symbolSize: 8, data: DESKTOP }]),
    },
    {
      id: 'chart-line-dots-custom',
      title: 'Line Chart - Custom Dots',
      description: 'Diamond point markers',
      option: this.makeLine([{ name: 'desktop', type: 'line', smooth: true, symbol: 'diamond', symbolSize: 10, data: DESKTOP }]),
    },
    {
      id: 'chart-line-dots-colors',
      title: 'Line Chart - Dot Colors',
      description: 'Per-point styled markers',
      option: this.makeLine([
        {
          name: 'desktop',
          type: 'line',
          smooth: true,
          symbolSize: 10,
          data: DESKTOP.map((v, i) => ({ value: v, itemStyle: { borderWidth: 2, opacity: 0.6 + i * 0.08 } })),
        },
      ]),
    },
    {
      id: 'chart-line-label',
      title: 'Line Chart - Label',
      description: 'Value labels above points',
      option: this.makeLine([{ name: 'desktop', type: 'line', smooth: true, label: { show: true, position: 'top' }, data: DESKTOP }]),
    },
    {
      id: 'chart-line-label-custom',
      title: 'Line Chart - Custom Label',
      description: 'Formatted browser labels',
      option: this.makeLine([
        { name: 'desktop', type: 'line', smooth: true, label: { show: true, position: 'top', formatter: '{c}k' }, data: DESKTOP },
      ]),
    },
  ];

  private makeLine(series: NonNullable<EChartsCoreOption['series']>): EChartsCoreOption {
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 32, right: 16, top: 16, bottom: 24 },
      xAxis: { type: 'category', data: MONTHS, axisLine: { show: false }, axisTick: { show: false } },
      yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
      series,
    };
  }
}
