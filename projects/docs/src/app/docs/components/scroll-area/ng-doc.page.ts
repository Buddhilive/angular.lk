import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ScrollAreaDemoComponent } from './scroll-area-demo.component';
import { ScrollAreaHorizontalDemoComponent } from './scroll-area-horizontal-demo.component';

const ScrollAreaPage: NgDocPage = {
  title: 'Scroll Area',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 40,
  demos: {
    ScrollAreaDemoComponent,
    ScrollAreaHorizontalDemoComponent,
  },
};

export default ScrollAreaPage;
