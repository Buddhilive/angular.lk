import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ComboboxDemoComponent } from './combobox-demo.component';

const ComboboxPage: NgDocPage = {
  title: 'Combobox',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 53,
  demos: { ComboboxDemoComponent },
};

export default ComboboxPage;
