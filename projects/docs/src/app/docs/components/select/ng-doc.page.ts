import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SelectDemoComponent } from './select-demo.component';
import { SelectScrollableComponent } from './select-scrollable.component';

const SelectPage: NgDocPage = {
  title: 'Select',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 41,
  demos: { SelectDemoComponent, SelectScrollableComponent },
};

export default SelectPage;
