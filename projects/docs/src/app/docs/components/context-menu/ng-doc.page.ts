import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ContextMenuDemoComponent } from './context-menu-demo.component';

const ContextMenuPage: NgDocPage = {
  title: 'Context Menu',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 43,
  demos: { ContextMenuDemoComponent },
};

export default ContextMenuPage;
