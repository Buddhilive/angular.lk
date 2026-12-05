import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar07PreviewComponent } from './sidebar-07-preview.component';

const Sidebar07Page: NgDocPage = {
  title: 'Sidebar 07',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 17,
  demos: { Sidebar07PreviewComponent },
};

export default Sidebar07Page;
