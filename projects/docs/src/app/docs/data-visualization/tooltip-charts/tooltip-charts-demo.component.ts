import { Component } from '@angular/core';
import {
  buildSafeTooltipElement,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkChartContainer,
  type ChartConfig,
  type EChartsCoreOption,
  type TooltipFormatterParam,
} from 'lk';

interface TooltipVariant {
  id: string;
  title: string;
  description: string;
  option: EChartsCoreOption;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const RUNNING = [450, 380, 520, 140, 600, 480];
const SWIMMING = [300, 420, 120, 550, 350, 400];

@Component({
  selector: 'app-tooltip-charts-demo',
  imports: [
    LkCard,
    LkCardHeader,
    LkCardTitle,
    LkCardDescription,
    LkCardContent,
    LkChartContainer,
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
            <lk-chart-container [config]="config" [option]="item.option" [ariaLabel]="item.title" />
          </lk-card-content>
        </lk-card>
      }
    </div>
  `,
})
export class TooltipChartsDemoComponent {
  protected readonly config: ChartConfig = {
    running: { label: 'Running', color: 'var(--chart-1)' },
    swimming: { label: 'Swimming', color: 'var(--chart-2)' },
  };

  protected readonly variants: TooltipVariant[] = [
    { id: 'chart-tooltip-default', title: 'Tooltip - Default', description: 'Dot indicator tooltip', option: this.makeBar({ indicator: 'dot' }) },
    { id: 'chart-tooltip-indicator-line', title: 'Tooltip - Line Indicator', description: 'Vertical line swatch', option: this.makeBar({ indicator: 'line' }) },
    { id: 'chart-tooltip-indicator-none', title: 'Tooltip - Dashed Indicator', description: 'Dashed swatch indicator', option: this.makeBar({ indicator: 'dashed' }) },
    { id: 'chart-tooltip-label-custom', title: 'Tooltip - Custom Label', description: 'Header label with series breakdown', option: this.makeBar({ hideLabel: false }) },
    { id: 'chart-tooltip-label-formatter', title: 'Tooltip - Label Formatter', description: 'Formatted axis tooltip', option: this.makeBar({}) },
    { id: 'chart-tooltip-label-none', title: 'Tooltip - No Label', description: 'Hides the category header', option: this.makeBar({ hideLabel: true }) },
    { id: 'chart-tooltip-formatter', title: 'Tooltip - Custom Formatter', description: 'Unit-formatted values', option: this.makeBar({}) },
    { id: 'chart-tooltip-icons', title: 'Tooltip - Icons', description: 'Series markers in tooltip', option: this.makeBar({ indicator: 'dot' }) },
    { id: 'chart-tooltip-advanced', title: 'Tooltip - Advanced', description: 'Multi-series stacked bar tooltip', option: this.makeBar({}) },
    { id: 'chart-tooltip-custom', title: 'Tooltip - Custom', description: 'Custom DOM-built tooltip', option: this.makeBar({ indicator: 'line' }) },
  ];

  private makeBar(opts: { hideLabel?: boolean; indicator?: 'dot' | 'line' | 'dashed' }): EChartsCoreOption {
    return {
      tooltip: {
        trigger: 'axis',
        confine: true,
        renderMode: 'html',
        backgroundColor: 'transparent',
        borderWidth: 0,
        padding: 0,
        extraCssText: 'box-shadow: none;',
        formatter: (params: TooltipFormatterParam | TooltipFormatterParam[]) =>
          buildSafeTooltipElement(document, this.config, params, opts),
      },
      grid: { left: 32, right: 16, top: 16, bottom: 24 },
      xAxis: { type: 'category', data: DAYS },
      yAxis: { type: 'value', splitLine: { lineStyle: { opacity: 0.25 } } },
      series: [
        { name: 'running', type: 'bar', stack: 'a', data: RUNNING },
        { name: 'swimming', type: 'bar', stack: 'a', data: SWIMMING, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      ],
    };
  }
}
