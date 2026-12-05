import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Sidebar01PreviewComponent } from './sidebar-01-preview.component';

const Sidebar01Page: NgDocPage = {
  title: 'Sidebar 01',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 11,
  demos: { Sidebar01PreviewComponent },
};

export default Sidebar01Page;
