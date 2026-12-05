import { NgDocPage } from '@ng-doc/core';
import DataVisualizationCategory from '../ng-doc.category';
import { RadarChartsDemoComponent } from './radar-charts-demo.component';

const RadarChartsPage: NgDocPage = {
  title: 'Radar Charts',
  mdFile: './index.md',
  category: DataVisualizationCategory,
  order: 6,
  demos: { RadarChartsDemoComponent },
};

export default RadarChartsPage;
