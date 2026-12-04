import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputGroupDemoComponent } from './input-group-demo.component';

const InputGroupPage: NgDocPage = {
  title: 'Input Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 14,
  demos: { InputGroupDemoComponent },
};

export default InputGroupPage;
