import { NgDocPage } from '@ng-doc/core';
import GetStartedCategory from '../ng-doc.category';
import { ResponsiveDemoComponent } from './responsive-demo.component';

const ResponsivePage: NgDocPage = {
  title: 'Responsive',
  mdFile: './index.md',
  category: GetStartedCategory,
  order: 3,
  demos: {
    ResponsiveDemoComponent,
  },
};

export default ResponsivePage;
