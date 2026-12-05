import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar04PreviewComponent } from './sidebar-04-preview.component';

const Sidebar04Page: NgDocPage = {
  title: 'Sidebar 04',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 14,
  demos: { Sidebar04PreviewComponent },
};

export default Sidebar04Page;
