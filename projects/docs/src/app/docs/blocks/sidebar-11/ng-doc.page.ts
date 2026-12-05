import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar11PreviewComponent } from './sidebar-11-preview.component';

const Sidebar11Page: NgDocPage = {
  title: 'Sidebar 11',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 21,
  demos: { Sidebar11PreviewComponent },
};

export default Sidebar11Page;
