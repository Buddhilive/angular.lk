import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar15PreviewComponent } from './sidebar-15-preview.component';

const Sidebar15Page: NgDocPage = {
  title: 'Sidebar 15',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 21,
  demos: { Sidebar15PreviewComponent },
};

export default Sidebar15Page;
