import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar16PreviewComponent } from './sidebar-16-preview.component';

const Sidebar16Page: NgDocPage = {
  title: 'Sidebar 16',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 26,
  demos: { Sidebar16PreviewComponent },
};

export default Sidebar16Page;
