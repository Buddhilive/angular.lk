import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CheckboxDemoComponent } from './checkbox-demo.component';

const CheckboxPage: NgDocPage = {
  title: 'Checkbox',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 17,
  demos: { CheckboxDemoComponent },
};

export default CheckboxPage;
