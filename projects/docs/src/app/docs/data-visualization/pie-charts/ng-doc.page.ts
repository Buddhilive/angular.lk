import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { PieChartsDemoComponent } from './pie-charts-demo.component';

const PieChartsPage: NgDocPage = {
  title: 'Pie & Donut Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 5,
  demos: { PieChartsDemoComponent },
};

export default PieChartsPage;
