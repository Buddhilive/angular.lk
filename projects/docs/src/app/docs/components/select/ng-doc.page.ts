import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SelectDemoComponent } from './select-demo.component';

const SelectPage: NgDocPage = {
  title: 'Select',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 21,
  demos: { SelectDemoComponent },
};

export default SelectPage;
