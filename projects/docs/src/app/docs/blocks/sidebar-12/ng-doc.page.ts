import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar12PreviewComponent } from './sidebar-12-preview.component';

const Sidebar12Page: NgDocPage = {
  title: 'Sidebar 12',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 18,
  demos: { Sidebar12PreviewComponent },
};

export default Sidebar12Page;
