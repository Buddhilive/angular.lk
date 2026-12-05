import { Component } from '@angular/core';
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

interface RadarVariant {
  id: string;
  title: string;
  description: string;
  legend?: boolean;
  option: EChartsCoreOption;
}

const INDICATORS = [
  { name: 'Jan', max: 350 },
  { name: 'Feb', max: 350 },
  { name: 'Mar', max: 350 },
  { name: 'Apr', max: 350 },
  { name: 'May', max: 350 },
  { name: 'Jun', max: 350 },
];
const DESKTOP = [186, 305, 237, 273, 209, 214];
const MOBILE = [80, 200, 120, 190, 130, 140];

@Component({
  selector: 'app-radar-charts-demo',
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
    </div>
  `,
})
export class RadarChartsDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly variants: RadarVariant[] = [
    { id: 'chart-radar-default', title: 'Radar Chart - Default', description: 'Polygon radar fill', option: this.makeRadar({}) },
    { id: 'chart-radar-dots', title: 'Radar Chart - Dots', description: 'Visible vertex dots', option: this.makeRadar({}, { symbolSize: 6 }) },
    {
      id: 'chart-radar-multiple',
      title: 'Radar Chart - Multiple',
      description: 'Two overlapping series',
      legend: true,
      option: this.makeRadar({}, undefined, true),
    },
    { id: 'chart-radar-lines-only', title: 'Radar Chart - Lines Only', description: 'Stroke outline without fill', option: this.makeRadar({}, { areaStyle: { opacity: 0 } }) },
    { id: 'chart-radar-label-custom', title: 'Radar Chart - Custom Label', description: 'Formatted axis labels', option: this.makeRadar({ axisName: { formatter: '[{value}]' } }) },
    { id: 'chart-radar-radius', title: 'Radar Chart - Radius Axis', description: 'Visible radial tick values', option: this.makeRadar({ axisTick: { show: true }, axisLabel: { show: true } }) },
    { id: 'chart-radar-grid-custom', title: 'Radar Chart - Grid Custom', description: 'Dashed polygon grid', option: this.makeRadar({ splitLine: { lineStyle: { type: 'dashed' } } }) },
    { id: 'chart-radar-grid-none', title: 'Radar Chart - Grid None', description: 'No background gridlines', option: this.makeRadar({ splitLine: { show: false }, axisLine: { show: false } }) },
    { id: 'chart-radar-grid-circle', title: 'Radar Chart - Grid Circle', description: 'Circular radar rings', option: this.makeRadar({ shape: 'circle' }) },
    { id: 'chart-radar-grid-circle-no-lines', title: 'Radar Chart - Circle No Lines', description: 'Circular rings without radial spokes', option: this.makeRadar({ shape: 'circle', axisLine: { show: false } }) },
    { id: 'chart-radar-grid-circle-fill', title: 'Radar Chart - Circle Filled', description: 'Shaded circular rings', option: this.makeRadar({ shape: 'circle', splitArea: { show: true, areaStyle: { opacity: 0.08 } } }) },
    { id: 'chart-radar-grid-fill', title: 'Radar Chart - Grid Filled', description: 'Shaded polygon bands', option: this.makeRadar({ splitArea: { show: true, areaStyle: { opacity: 0.08 } } }) },
    {
      id: 'chart-radar-icons',
      title: 'Radar Chart - Legend Icons',
      description: 'Multi-series radar with legend',
      legend: true,
      option: this.makeRadar({}, undefined, true),
    },
  ];

  private makeRadar(
    radarOverride: Record<string, unknown>,
    seriesOverride?: Record<string, unknown>,
    multi = false,
  ): EChartsCoreOption {
    const data = multi
      ? [
          { value: DESKTOP, name: 'desktop' },
          { value: MOBILE, name: 'mobile' },
        ]
      : [{ value: DESKTOP, name: 'desktop' }];

    return {
      tooltip: { trigger: 'item' },
      radar: {
        indicator: INDICATORS,
        radius: '68%',
        ...radarOverride,
      },
      series: [
        {
          type: 'radar',
          areaStyle: { opacity: 0.35 },
          symbolSize: 0,
          ...seriesOverride,
          data,
        },
      ],
    };
  }
}
