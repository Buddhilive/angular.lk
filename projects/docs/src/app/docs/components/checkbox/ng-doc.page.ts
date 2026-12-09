import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CheckboxDemoComponent } from './checkbox-demo.component';
import { CheckboxDisabledComponent } from './checkbox-disabled.component';
import { CheckboxWithTextComponent } from './checkbox-with-text.component';

const CheckboxPage: NgDocPage = {
  title: 'Checkbox',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 13,
  demos: {
    CheckboxDemoComponent,
    CheckboxDisabledComponent,
    CheckboxWithTextComponent,
  },
};

export default CheckboxPage;
