import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { BarChartsDemoComponent } from './bar-charts-demo.component';

const BarChartsPage: NgDocPage = {
  title: 'Bar Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 3,
  demos: { BarChartsDemoComponent },
};

export default BarChartsPage;
