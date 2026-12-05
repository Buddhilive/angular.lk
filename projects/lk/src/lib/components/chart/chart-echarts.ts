import { BarChart, GaugeChart, LineChart, PieChart, RadarChart } from 'echarts/charts';
import {
  AriaComponent,
  DatasetComponent,
  GridComponent,
  LegendComponent,
  PolarComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components';
import { init, use, type ECharts, type EChartsCoreOption } from 'echarts/core';
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers';

let registered = false;

export function ensureEChartsRegistered(): void {
  if (registered) return;
  use([
    SVGRenderer,
    CanvasRenderer,
    LineChart,
    BarChart,
    PieChart,
    RadarChart,
    GaugeChart,
    GridComponent,
    PolarComponent,
    TooltipComponent,
    LegendComponent,
    AriaComponent,
    DatasetComponent,
    TitleComponent,
  ]);
  registered = true;
}

export { init as initECharts, type ECharts, type EChartsCoreOption };
