import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { LineChartsDemoComponent } from './line-charts-demo.component';

const LineChartsPage: NgDocPage = {
  title: 'Line Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 4,
  demos: { LineChartsDemoComponent },
};

export default LineChartsPage;
