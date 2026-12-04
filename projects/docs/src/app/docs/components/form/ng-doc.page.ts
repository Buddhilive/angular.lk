import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { FormDemoComponent } from './form-demo.component';

const FormPage: NgDocPage = {
  title: 'Form',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 26,
  demos: { FormDemoComponent },
};

export default FormPage;
