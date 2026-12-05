import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { MenubarDemoComponent } from './menubar-demo.component';

const MenubarPage: NgDocPage = {
  title: 'Menubar',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 44,
  demos: { MenubarDemoComponent },
};

export default MenubarPage;
