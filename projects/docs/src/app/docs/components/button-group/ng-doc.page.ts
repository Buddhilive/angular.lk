import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ButtonGroupDemoComponent } from './button-group-demo.component';

const ButtonGroupPage: NgDocPage = {
  title: 'Button Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 4,
  demos: { ButtonGroupDemoComponent },
};

export default ButtonGroupPage;
