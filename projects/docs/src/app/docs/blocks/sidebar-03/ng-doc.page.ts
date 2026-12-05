import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar03PreviewComponent } from './sidebar-03-preview.component';

const Sidebar03Page: NgDocPage = {
  title: 'Sidebar 03',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 13,
  demos: { Sidebar03PreviewComponent },
};

export default Sidebar03Page;
