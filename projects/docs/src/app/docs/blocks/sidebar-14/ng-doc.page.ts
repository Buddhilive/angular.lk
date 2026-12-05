import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar14PreviewComponent } from './sidebar-14-preview.component';

const Sidebar14Page: NgDocPage = {
  title: 'Sidebar 14',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 24,
  demos: { Sidebar14PreviewComponent },
};

export default Sidebar14Page;
