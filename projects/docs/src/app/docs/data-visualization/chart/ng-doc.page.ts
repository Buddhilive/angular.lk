import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { ChartDemoComponent } from './chart-demo.component';

const ChartPage: NgDocPage = {
  title: 'Chart',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 1,
  demos: { ChartDemoComponent },
};

export default ChartPage;
