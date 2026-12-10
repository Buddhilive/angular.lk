import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar13PreviewComponent } from './sidebar-13-preview.component';

const Sidebar13Page: NgDocPage = {
  title: 'Sidebar 13',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 19,
  demos: { Sidebar13PreviewComponent },
};

export default Sidebar13Page;
