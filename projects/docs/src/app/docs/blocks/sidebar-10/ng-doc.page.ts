import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar10PreviewComponent } from './sidebar-10-preview.component';

const Sidebar10Page: NgDocPage = {
  title: 'Sidebar 10',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 20,
  demos: { Sidebar10PreviewComponent },
};

export default Sidebar10Page;
