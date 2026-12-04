import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ToggleDemoComponent } from './toggle-demo.component';

const TogglePage: NgDocPage = {
  title: 'Toggle',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 23,
  demos: { ToggleDemoComponent },
};

export default TogglePage;
