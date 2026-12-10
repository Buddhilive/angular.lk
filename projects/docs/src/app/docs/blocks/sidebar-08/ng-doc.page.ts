import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar08PreviewComponent } from './sidebar-08-preview.component';

const Sidebar08Page: NgDocPage = {
  title: 'Sidebar 08',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 14,
  demos: { Sidebar08PreviewComponent },
};

export default Sidebar08Page;
