import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { TooltipChartsDemoComponent } from './tooltip-charts-demo.component';

const TooltipChartsPage: NgDocPage = {
  title: 'Tooltip Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 8,
  demos: { TooltipChartsDemoComponent },
};

export default TooltipChartsPage;
