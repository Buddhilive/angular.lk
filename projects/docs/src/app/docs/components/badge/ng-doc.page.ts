import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { BadgeDemoComponent } from './badge-demo.component';

const BadgePage: NgDocPage = {
  title: 'Badge',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 2,
  demos: { BadgeDemoComponent },
};

export default BadgePage;
