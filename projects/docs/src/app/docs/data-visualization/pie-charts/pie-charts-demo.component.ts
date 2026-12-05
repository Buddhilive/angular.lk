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

interface PieVariant {
  id: string;
  title: string;
  description: string;
  legend?: boolean;
  option: EChartsCoreOption;
}

const BROWSER_DATA = [
  { name: 'chrome', value: 275 },
  { name: 'safari', value: 200 },
  { name: 'firefox', value: 187 },
  { name: 'edge', value: 173 },
  { name: 'other', value: 90 },
];

@Component({
  selector: 'app-pie-charts-demo',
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
            <lk-card-title>Pie Chart - Interactive</lk-card-title>
            <lk-card-description>Select a browser slice to inspect</lk-card-description>
          </div>
          <div class="flex flex-wrap gap-1">
            @for (b of browsers; track b) {
              <button
                type="button"
                class="rounded-md border px-2 py-1 text-xs capitalize"
                [class.bg-primary]="activeBrowser() === b"
                [class.text-primary-foreground]="activeBrowser() === b"
                (click)="activeBrowser.set(b)"
              >
                {{ b }}
              </button>
            }
          </div>
        </lk-card-header>
        <lk-card-content>
          <lk-chart-container [config]="config" [option]="interactiveOption()" ariaLabel="Interactive pie chart" />
        </lk-card-content>
      </lk-card>
    </div>
  `,
})
export class PieChartsDemoComponent {
  protected readonly config: ChartConfig = {
    chrome: { label: 'Chrome', color: 'var(--chart-1)' },
    safari: { label: 'Safari', color: 'var(--chart-2)' },
    firefox: { label: 'Firefox', color: 'var(--chart-3)' },
    edge: { label: 'Edge', color: 'var(--chart-4)' },
    other: { label: 'Other', color: 'var(--chart-5)' },
  };

  protected readonly browsers = BROWSER_DATA.map((d) => d.name);
  protected readonly activeBrowser = signal('chrome');

  protected readonly interactiveOption = computed<EChartsCoreOption>(() => {
    const active = this.activeBrowser();
    return {
      tooltip: { trigger: 'item' },
      series: [
        {
          type: 'pie',
          radius: ['45%', '75%'],
          data: BROWSER_DATA.map((d) => ({
            ...d,
            selected: d.name === active,
          })),
          selectedMode: 'single',
          label: { show: false },
        },
      ],
    };
  });

  protected readonly variants: PieVariant[] = [
    {
      id: 'chart-pie-simple',
      title: 'Pie Chart - Simple',
      description: 'Basic pie distribution',
      option: this.makePie({ radius: '75%', label: { show: false } }),
    },
    {
      id: 'chart-pie-separator-none',
      title: 'Pie Chart - Separator None',
      description: 'Slices with zero border gap',
      option: this.makePie({ radius: '75%', itemStyle: { borderWidth: 0 }, label: { show: false } }),
    },
    {
      id: 'chart-pie-label',
      title: 'Pie Chart - Label',
      description: 'Outer numeric labels',
      option: this.makePie({ radius: '65%', label: { show: true, formatter: '{c}' } }),
    },
    {
      id: 'chart-pie-label-custom',
      title: 'Pie Chart - Custom Label',
      description: 'Formatted browser & value labels',
      option: this.makePie({ radius: '65%', label: { show: true, formatter: '{b}: {c}' } }),
    },
    {
      id: 'chart-pie-label-list',
      title: 'Pie Chart - Label List',
      description: 'Inside slice category names',
      option: this.makePie({ radius: '75%', label: { show: true, position: 'inside', formatter: '{b}' } }),
    },
    {
      id: 'chart-pie-legend',
      title: 'Pie Chart - Legend',
      description: 'Pie chart paired with interactive legend',
      legend: true,
      option: this.makePie({ radius: '75%', label: { show: false } }),
    },
    {
      id: 'chart-pie-donut',
      title: 'Pie Chart - Donut',
      description: 'Hollow ring donut chart',
      option: this.makePie({ radius: ['45%', '75%'], label: { show: false } }),
    },
    {
      id: 'chart-pie-donut-active',
      title: 'Pie Chart - Donut Active',
      description: 'Donut with pre-highlighted active sector',
      option: this.makePie({
        radius: ['45%', '75%'],
        selectedMode: 'single',
        data: BROWSER_DATA.map((d, i) => (i === 0 ? { ...d, selected: true } : d)),
        label: { show: false },
      }),
    },
    {
      id: 'chart-pie-donut-text',
      title: 'Pie Chart - Donut with Text',
      description: 'Center total metric overlay',
      option: {
        tooltip: { trigger: 'item' },
        title: { text: '1,125', subtext: 'Visitors', left: 'center', top: 'center' },
        series: [{ type: 'pie', radius: ['50%', '75%'], data: BROWSER_DATA, label: { show: false } }],
      },
    },
    {
      id: 'chart-pie-stacked',
      title: 'Pie Chart - Stacked',
      description: 'Concentric inner and outer rings',
      option: {
        tooltip: { trigger: 'item' },
        series: [
          { type: 'pie', radius: [0, '42%'], data: BROWSER_DATA.slice(0, 3), label: { show: false } },
          { type: 'pie', radius: ['52%', '75%'], data: BROWSER_DATA, label: { show: false } },
        ],
      },
    },
  ];

  private makePie(seriesOverride: Record<string, unknown>): EChartsCoreOption {
    return {
      tooltip: { trigger: 'item' },
      series: [
        {
          type: 'pie',
          itemStyle: { borderWidth: 1, borderColor: 'var(--background)' },
          data: BROWSER_DATA,
          ...seriesOverride,
        },
      ],
    };
  }
}
