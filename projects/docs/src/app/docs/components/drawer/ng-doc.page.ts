import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DrawerDemoComponent } from './drawer-demo.component';

const DrawerPage: NgDocPage = {
  title: 'Drawer',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 32,
  demos: { DrawerDemoComponent },
};

export default DrawerPage;
