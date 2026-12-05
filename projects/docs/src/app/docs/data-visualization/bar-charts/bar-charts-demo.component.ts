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

interface BarVariant {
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
  selector: 'app-bar-charts-demo',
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
            <lk-card-title>Bar Chart - Interactive</lk-card-title>
            <lk-card-description>Switch active series metric</lk-card-description>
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
          <lk-chart-container [config]="config" [option]="interactiveOption()" ariaLabel="Interactive bar chart" />
        </lk-card-content>
      </lk-card>
    </div>
  `,
})
export class BarChartsDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
    visitors: { label: 'Visitors', color: 'var(--chart-3)' },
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
        type: 'bar',
        data: this.activeSeries() === 'desktop' ? DESKTOP : MOBILE,
        itemStyle: { borderRadius: [4, 4, 0, 0] },
      },
    ],
  }));

  protected readonly variants: BarVariant[] = [
    {
      id: 'chart-bar-default',
      title: 'Bar Chart - Default',
      description: 'Single-series vertical bar chart',
      option: this.makeBar([{ name: 'desktop', type: 'bar', data: DESKTOP, itemStyle: { borderRadius: [4, 4, 0, 0] } }]),
    },
    {
      id: 'chart-bar-horizontal',
      title: 'Bar Chart - Horizontal',
      description: 'Horizontal category bars',
      option: {
        tooltip: { trigger: 'axis' },
        grid: { left: 40, right: 16, top: 16, bottom: 24 },
        xAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
        yAxis: { type: 'category', data: MONTHS },
        series: [{ name: 'desktop', type: 'bar', data: DESKTOP, itemStyle: { borderRadius: [0, 4, 4, 0] } }],
      },
    },
    {
      id: 'chart-bar-multiple',
      title: 'Bar Chart - Multiple',
      description: 'Grouped desktop and mobile bars',
      legend: true,
      option: this.makeBar([
        { name: 'desktop', type: 'bar', data: DESKTOP, itemStyle: { borderRadius: [4, 4, 0, 0] } },
        { name: 'mobile', type: 'bar', data: MOBILE, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      ]),
    },
    {
      id: 'chart-bar-stacked',
      title: 'Bar Chart - Stacked',
      description: 'Stacked bar series with legend',
      legend: true,
      option: this.makeBar([
        { name: 'desktop', type: 'bar', stack: 'total', data: DESKTOP },
        { name: 'mobile', type: 'bar', stack: 'total', data: MOBILE, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      ]),
    },
    {
      id: 'chart-bar-label',
      title: 'Bar Chart - Label',
      description: 'Top value labels on bars',
      option: this.makeBar([
        { name: 'desktop', type: 'bar', data: DESKTOP, label: { show: true, position: 'top' }, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      ]),
    },
    {
      id: 'chart-bar-label-custom',
      title: 'Bar Chart - Custom Label',
      description: 'Inside category labels on horizontal bars',
      option: {
        tooltip: { trigger: 'axis' },
        grid: { left: 16, right: 24, top: 16, bottom: 24 },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: MONTHS, axisLabel: { show: false } },
        series: [
          {
            name: 'desktop',
            type: 'bar',
            data: DESKTOP,
            label: { show: true, position: 'insideLeft', formatter: '{b}: {c}' },
            itemStyle: { borderRadius: [0, 4, 4, 0] },
          },
        ],
      },
    },
    {
      id: 'chart-bar-active',
      title: 'Bar Chart - Active',
      description: 'Highlighted active bar',
      option: this.makeBar([
        {
          name: 'visitors',
          type: 'bar',
          data: DESKTOP.map((v, i) => (i === 2 ? { value: v, itemStyle: { borderWidth: 2, borderColor: '#000' } } : v)),
          itemStyle: { borderRadius: [4, 4, 0, 0] },
        },
      ]),
    },
    {
      id: 'chart-bar-negative',
      title: 'Bar Chart - Negative',
      description: 'Positive and negative values around zero',
      option: this.makeBar([
        { name: 'visitors', type: 'bar', data: [186, -120, 237, -73, 209, -95], itemStyle: { borderRadius: 4 } },
      ]),
    },
    {
      id: 'chart-bar-mixed',
      title: 'Bar Chart - Mixed',
      description: 'Per-category color bars',
      option: {
        tooltip: { trigger: 'axis' },
        grid: { left: 64, right: 16, top: 16, bottom: 24 },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: ['Chrome', 'Safari', 'Firefox', 'Edge', 'Other'] },
        series: [{ name: 'visitors', type: 'bar', data: [275, 200, 187, 173, 90], itemStyle: { borderRadius: [0, 4, 4, 0] } }],
      },
    },
  ];

  private makeBar(series: NonNullable<EChartsCoreOption['series']>): EChartsCoreOption {
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 32, right: 16, top: 16, bottom: 24 },
      xAxis: { type: 'category', data: MONTHS, axisLine: { show: false }, axisTick: { show: false } },
      yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
      series,
    };
  }
}
