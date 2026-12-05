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

@Component({
  selector: 'app-chart-demo',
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
    <lk-card>
      <lk-card-header>
        <lk-card-title>Monthly Traffic</lk-card-title>
        <lk-card-description>January - June 2024</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <lk-chart-container [config]="config" [option]="option" ariaLabel="Monthly traffic bar chart">
          <lk-chart-legend />
        </lk-chart-container>
      </lk-card-content>
    </lk-card>
  `,
})
export class ChartDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly option: EChartsCoreOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 32, right: 16, top: 16, bottom: 24 },
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
    series: [
      { name: 'desktop', type: 'bar', data: [186, 305, 237, 73, 209, 214], itemStyle: { borderRadius: [4, 4, 0, 0] } },
      { name: 'mobile', type: 'bar', data: [80, 200, 120, 190, 130, 140], itemStyle: { borderRadius: [4, 4, 0, 0] } },
    ],
  };
}
