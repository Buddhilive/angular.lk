import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SwitchDemoComponent } from './switch-demo.component';

const SwitchPage: NgDocPage = {
  title: 'Switch',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 19,
  demos: { SwitchDemoComponent },
};

export default SwitchPage;
