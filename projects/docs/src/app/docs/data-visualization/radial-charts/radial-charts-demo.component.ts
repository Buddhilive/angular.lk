import { Component } from '@angular/core';
import {
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkChartContainer,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';

interface RadialVariant {
  id: string;
  title: string;
  description: string;
  option: EChartsCoreOption;
}

const DATA = [275, 200, 187, 173, 90];
const LABELS = ['Chrome', 'Safari', 'Firefox', 'Edge', 'Other'];

@Component({
  selector: 'app-radial-charts-demo',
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
export class RadialChartsDemoComponent {
  protected readonly config: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly variants: RadialVariant[] = [
    {
      id: 'chart-radial-simple',
      title: 'Radial Chart - Simple',
      description: 'Polar bar rings',
      option: this.makePolar(false),
    },
    {
      id: 'chart-radial-label',
      title: 'Radial Chart - Label',
      description: 'Radial bars with category labels',
      option: this.makePolar(true),
    },
    {
      id: 'chart-radial-grid',
      title: 'Radial Chart - Grid',
      description: 'Visible polar grid rings',
      option: {
        tooltip: { trigger: 'item' },
        polar: { radius: ['20%', '80%'] },
        angleAxis: { max: 300, startAngle: 90, splitLine: { show: true } },
        radiusAxis: { type: 'category', data: LABELS },
        series: [{ type: 'bar', data: DATA, coordinateSystem: 'polar', roundCap: true }],
      },
    },
    {
      id: 'chart-radial-text',
      title: 'Radial Chart - Text',
      description: 'Gauge progress with center metric',
      option: {
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            progress: { show: true, roundCap: true, width: 14 },
            axisLine: { roundCap: true, lineStyle: { width: 14 } },
            pointer: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            detail: { formatter: '{value}', fontSize: 24, offsetCenter: [0, 0] },
            data: [{ value: 200, name: 'Visitors' }],
          },
        ],
      },
    },
    {
      id: 'chart-radial-shape',
      title: 'Radial Chart - Shape',
      description: 'Semi-circle radial arc',
      option: {
        series: [
          {
            type: 'gauge',
            startAngle: 180,
            endAngle: 0,
            progress: { show: true, roundCap: true, width: 14 },
            axisLine: { roundCap: true, lineStyle: { width: 14 } },
            pointer: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            detail: { formatter: '{value}%', fontSize: 22, offsetCenter: [0, '-10%'] },
            data: [{ value: 78 }],
          },
        ],
      },
    },
    {
      id: 'chart-radial-stacked',
      title: 'Radial Chart - Stacked',
      description: 'Stacked desktop & mobile polar rings',
      option: {
        tooltip: { trigger: 'item' },
        polar: { radius: ['35%', '80%'] },
        angleAxis: { max: 1600, startAngle: 90, show: false },
        radiusAxis: { type: 'category', data: ['Total'], show: false },
        series: [
          { name: 'desktop', type: 'bar', stack: 'total', data: [1260], coordinateSystem: 'polar' },
          { name: 'mobile', type: 'bar', stack: 'total', data: [570], coordinateSystem: 'polar', roundCap: true },
        ],
      },
    },
  ];

  private makePolar(showLabels: boolean): EChartsCoreOption {
    return {
      tooltip: { trigger: 'item' },
      polar: { radius: ['20%', '80%'] },
      angleAxis: { max: 300, startAngle: 90, show: false },
      radiusAxis: { type: 'category', data: LABELS, show: showLabels },
      series: [{ type: 'bar', data: DATA, coordinateSystem: 'polar', roundCap: true }],
    };
  }
}
