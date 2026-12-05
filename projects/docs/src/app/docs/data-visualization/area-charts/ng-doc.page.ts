import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { AreaChartsDemoComponent } from './area-charts-demo.component';

const AreaChartsPage: NgDocPage = {
  title: 'Area Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 2,
  demos: { AreaChartsDemoComponent },
};

export default AreaChartsPage;
