import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ScrollAreaDemoComponent } from './scroll-area-demo.component';

const ScrollAreaPage: NgDocPage = {
  title: 'Scroll Area',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 46,
  demos: { ScrollAreaDemoComponent },
};

export default ScrollAreaPage;
