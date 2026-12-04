import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { EmptyDemoComponent } from './empty-demo.component';

const EmptyPage: NgDocPage = {
  title: 'Empty',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 6,
  demos: { EmptyDemoComponent },
};

export default EmptyPage;
