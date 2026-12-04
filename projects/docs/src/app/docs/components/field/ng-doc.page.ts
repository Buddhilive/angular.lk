import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { FieldDemoComponent } from './field-demo.component';

const FieldPage: NgDocPage = {
  title: 'Field',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 25,
  demos: { FieldDemoComponent },
};

export default FieldPage;
