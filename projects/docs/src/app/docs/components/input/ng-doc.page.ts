import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputDemoComponent } from './input-demo.component';

const InputPage: NgDocPage = {
  title: 'Input',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 13,
  demos: { InputDemoComponent },
};

export default InputPage;
