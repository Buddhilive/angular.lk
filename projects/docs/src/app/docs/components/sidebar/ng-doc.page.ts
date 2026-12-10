import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SidebarDemoComponent } from './sidebar-demo.component';

const SidebarPage: NgDocPage = {
  title: 'Sidebar',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 44,
  demos: { SidebarDemoComponent },
};

export default SidebarPage;
