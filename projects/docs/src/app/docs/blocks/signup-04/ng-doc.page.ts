import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Signup04PreviewComponent } from './signup-04-preview.component';

const Signup04Page: NgDocPage = {
  title: 'Signup 04',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 26,
  demos: { Signup04PreviewComponent },
};

export default Signup04Page;
