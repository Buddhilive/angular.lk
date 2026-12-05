import { Component } from '@angular/core';
import {
  LkChartContainer,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';

@Component({
  selector: 'app-chart-bar-demo',
  imports: [LkChartContainer],
  template: `
    <lk-chart-container
      class="min-h-[200px] w-full"
      [config]="config"
      [option]="option"
      ariaLabel="Bar chart of desktop and mobile visitors"
    />
  `,
})
export class ChartBarDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: '#2563eb' },
    mobile: { label: 'Mobile', color: '#60a5fa' },
  };

  protected readonly option: EChartsCoreOption = {
    grid: { left: 16, right: 16, top: 16, bottom: 16 },
    xAxis: {
      type: 'category',
      data: ['January', 'February', 'March', 'April', 'May', 'June'],
      show: false,
    },
    yAxis: { type: 'value', show: false },
    series: [
      { name: 'desktop', type: 'bar', data: [186, 305, 237, 73, 209, 214], itemStyle: { borderRadius: 4 } },
      { name: 'mobile', type: 'bar', data: [80, 200, 120, 190, 130, 140], itemStyle: { borderRadius: 4 } },
    ],
  };
}
