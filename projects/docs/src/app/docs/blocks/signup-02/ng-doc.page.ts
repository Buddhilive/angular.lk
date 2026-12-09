import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Signup02PreviewComponent } from './signup-02-preview.component';

const Signup02Page: NgDocPage = {
  title: 'Signup 02',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 24,
  demos: { Signup02PreviewComponent },
};

export default Signup02Page;
