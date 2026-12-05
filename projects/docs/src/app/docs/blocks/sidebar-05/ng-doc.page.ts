import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar05PreviewComponent } from './sidebar-05-preview.component';

const Sidebar05Page: NgDocPage = {
  title: 'Sidebar 05',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 15,
  demos: { Sidebar05PreviewComponent },
};

export default Sidebar05Page;
