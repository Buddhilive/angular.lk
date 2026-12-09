import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Signup01PreviewComponent } from './signup-01-preview.component';

const Signup01Page: NgDocPage = {
  title: 'Signup 01',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 23,
  demos: { Signup01PreviewComponent },
};

export default Signup01Page;
