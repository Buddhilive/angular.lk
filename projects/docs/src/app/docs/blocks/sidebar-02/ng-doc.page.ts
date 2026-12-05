import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar02PreviewComponent } from './sidebar-02-preview.component';

const Sidebar02Page: NgDocPage = {
  title: 'Sidebar 02',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 12,
  demos: { Sidebar02PreviewComponent },
};

export default Sidebar02Page;
