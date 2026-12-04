import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ItemDemoComponent } from './item-demo.component';

const ItemPage: NgDocPage = {
  title: 'Item',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 7,
  demos: { ItemDemoComponent },
};

export default ItemPage;
