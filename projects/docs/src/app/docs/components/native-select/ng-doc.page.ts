import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { NativeSelectDemoComponent } from './native-select-demo.component';

const NativeSelectPage: NgDocPage = {
  title: 'Native Select',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 20,
  demos: { NativeSelectDemoComponent },
};

export default NativeSelectPage;
