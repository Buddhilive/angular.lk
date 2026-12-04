import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DropdownMenuDemoComponent } from './dropdown-menu-demo.component';

const DropdownMenuPage: NgDocPage = {
  title: 'Dropdown Menu',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 42,
  demos: { DropdownMenuDemoComponent },
};

export default DropdownMenuPage;
