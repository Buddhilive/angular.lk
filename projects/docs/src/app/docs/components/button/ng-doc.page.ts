import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ButtonDemoComponent } from './button-demo.component';

const ButtonPage: NgDocPage = {
  title: 'Button',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 3,
  demos: { ButtonDemoComponent },
};

export default ButtonPage;
