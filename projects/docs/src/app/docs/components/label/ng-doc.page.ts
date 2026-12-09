import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { LabelDemoComponent } from './label-demo.component';

const LabelPage: NgDocPage = {
  title: 'Label',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 31,
  demos: { LabelDemoComponent },
};

export default LabelPage;
