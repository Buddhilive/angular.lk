import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CollapsibleDemoComponent } from './collapsible-demo.component';

const CollapsiblePage: NgDocPage = {
  title: 'Collapsible',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 14,
  demos: { CollapsibleDemoComponent },
};

export default CollapsiblePage;
