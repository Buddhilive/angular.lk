import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { RadioGroupDemoComponent } from './radio-group-demo.component';

const RadioGroupPage: NgDocPage = {
  title: 'Radio Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 38,
  demos: { RadioGroupDemoComponent },
};

export default RadioGroupPage;
