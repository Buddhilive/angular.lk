import { Component } from '@angular/core';
import {
  LkChartContainer,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';

@Component({
  selector: 'app-chart-tooltip-demo',
  imports: [LkChartContainer],
  template: `
    <div class="grid gap-4 md:grid-cols-2">
      <div class="rounded-lg border border-border bg-card p-4">
        <p class="mb-2 text-xs font-medium text-muted-foreground">Axis Tooltip</p>
        <lk-chart-container
          class="min-h-[160px] w-full"
          [config]="pageViewsConfig"
          [option]="axisTooltipOption"
          ariaLabel="Page views bar chart with axis tooltip"
        />
      </div>
      <div class="rounded-lg border border-border bg-card p-4">
        <p class="mb-2 text-xs font-medium text-muted-foreground">Item Tooltip</p>
        <lk-chart-container
          class="min-h-[160px] w-full"
          [config]="browserConfig"
          [option]="itemTooltipOption"
          ariaLabel="Browser share bar chart with item tooltip"
        />
      </div>
    </div>
  `,
})
export class ChartTooltipDemoComponent {
  protected readonly pageViewsConfig: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly browserConfig: ChartConfig = {
    chrome: { label: 'Chrome', color: 'var(--chart-3)' },
    firefox: { label: 'Firefox', color: 'var(--chart-4)' },
  };

  protected readonly axisTooltipOption: EChartsCoreOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 16, right: 16, top: 16, bottom: 24 },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu'],
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: { type: 'value', axisLabel: { show: false }, splitLine: { lineStyle: { opacity: 0.25 } } },
    series: [
      { name: 'desktop', type: 'bar', data: [186, 305, 237, 214], itemStyle: { borderRadius: 4 } },
      { name: 'mobile', type: 'bar', data: [80, 200, 120, 140], itemStyle: { borderRadius: 4 } },
    ],
  };

  protected readonly itemTooltipOption: EChartsCoreOption = {
    tooltip: { trigger: 'item' },
    grid: { left: 16, right: 16, top: 16, bottom: 24 },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu'],
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: { type: 'value', axisLabel: { show: false }, splitLine: { lineStyle: { opacity: 0.25 } } },
    series: [
      { name: 'chrome', type: 'bar', data: [1286, 1120, 1340, 1210], itemStyle: { borderRadius: 4 } },
      { name: 'firefox', type: 'bar', data: [1000, 890, 940, 1020], itemStyle: { borderRadius: 4 } },
    ],
  };
}
