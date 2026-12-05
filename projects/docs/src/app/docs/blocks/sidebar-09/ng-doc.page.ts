import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar09PreviewComponent } from './sidebar-09-preview.component';

const Sidebar09Page: NgDocPage = {
  title: 'Sidebar 09',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 19,
  demos: { Sidebar09PreviewComponent },
};

export default Sidebar09Page;
