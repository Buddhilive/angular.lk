import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Signup03PreviewComponent } from './signup-03-preview.component';

const Signup03Page: NgDocPage = {
  title: 'Signup 03',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 25,
  demos: { Signup03PreviewComponent },
};

export default Signup03Page;
