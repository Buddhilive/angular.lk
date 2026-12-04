import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ToggleGroupDemoComponent } from './toggle-group-demo.component';

const ToggleGroupPage: NgDocPage = {
  title: 'Toggle Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 24,
  demos: { ToggleGroupDemoComponent },
};

export default ToggleGroupPage;
