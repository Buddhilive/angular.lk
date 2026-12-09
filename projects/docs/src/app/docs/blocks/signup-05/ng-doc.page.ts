import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Signup05PreviewComponent } from './signup-05-preview.component';

const Signup05Page: NgDocPage = {
  title: 'Signup 05',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 27,
  demos: { Signup05PreviewComponent },
};

export default Signup05Page;
