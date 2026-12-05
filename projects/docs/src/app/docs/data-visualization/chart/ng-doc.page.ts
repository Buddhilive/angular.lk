import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { ChartBarDemoAxisComponent } from './chart-bar-demo-axis.component';
import { ChartBarDemoGridComponent } from './chart-bar-demo-grid.component';
import { ChartBarDemoLegendComponent } from './chart-bar-demo-legend.component';
import { ChartBarDemoTooltipComponent } from './chart-bar-demo-tooltip.component';
import { ChartBarDemoComponent } from './chart-bar-demo.component';
import { ChartDemoComponent } from './chart-demo.component';
import { ChartTooltipDemoComponent } from './chart-tooltip-demo.component';

const ChartPage: NgDocPage = {
  title: 'Chart',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 1,
  demos: {
    ChartDemoComponent,
    ChartBarDemoComponent,
    ChartBarDemoGridComponent,
    ChartBarDemoAxisComponent,
    ChartBarDemoTooltipComponent,
    ChartBarDemoLegendComponent,
    ChartTooltipDemoComponent,
  },
};

export default ChartPage;
