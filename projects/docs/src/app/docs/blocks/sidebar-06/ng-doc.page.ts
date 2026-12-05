import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar06PreviewComponent } from './sidebar-06-preview.component';

const Sidebar06Page: NgDocPage = {
  title: 'Sidebar 06',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 16,
  demos: { Sidebar06PreviewComponent },
};

export default Sidebar06Page;
