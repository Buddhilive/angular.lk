import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { RadialChartsDemoComponent } from './radial-charts-demo.component';

const RadialChartsPage: NgDocPage = {
  title: 'Radial Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 7,
  demos: { RadialChartsDemoComponent },
};

export default RadialChartsPage;
