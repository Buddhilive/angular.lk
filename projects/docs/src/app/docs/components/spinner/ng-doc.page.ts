import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SpinnerDemoComponent } from './spinner-demo.component';

const SpinnerPage: NgDocPage = {
  title: 'Spinner',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 12,
  demos: { SpinnerDemoComponent },
};

export default SpinnerPage;
