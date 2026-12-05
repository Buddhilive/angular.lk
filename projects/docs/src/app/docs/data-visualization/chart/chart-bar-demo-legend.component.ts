import { Component } from '@angular/core';
import {
  LkChartContainer,
  LkChartLegend,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';

@Component({
  selector: 'app-chart-bar-demo-legend',
  imports: [LkChartContainer, LkChartLegend],
  template: `
    <lk-chart-container
      class="min-h-[200px] w-full"
      [config]="config"
      [option]="option"
      ariaLabel="Bar chart with legend and tooltips"
    >
      <lk-chart-legend />
    </lk-chart-container>
  `,
})
export class ChartBarDemoLegendComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: '#2563eb' },
    mobile: { label: 'Mobile', color: '#60a5fa' },
  };

  protected readonly option: EChartsCoreOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 16, right: 16, top: 16, bottom: 28 },
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { show: false },
      splitLine: { lineStyle: { opacity: 0.25 } },
    },
    series: [
      { name: 'desktop', type: 'bar', data: [186, 305, 237, 73, 209, 214], itemStyle: { borderRadius: 4 } },
      { name: 'mobile', type: 'bar', data: [80, 200, 120, 190, 130, 140], itemStyle: { borderRadius: 4 } },
    ],
  };
}
