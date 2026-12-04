import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SeparatorDemoComponent } from './separator-demo.component';

const SeparatorPage: NgDocPage = {
  title: 'Separator',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 10,
  demos: { SeparatorDemoComponent },
};

export default SeparatorPage;
