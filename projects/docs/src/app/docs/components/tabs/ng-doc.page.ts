import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TabsDemoComponent } from './tabs-demo.component';

const TabsPage: NgDocPage = {
  title: 'Tabs',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 51,
  demos: { TabsDemoComponent },
};

export default TabsPage;
