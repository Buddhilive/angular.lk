import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { PopoverDemoComponent } from './popover-demo.component';

const PopoverPage: NgDocPage = {
  title: 'Popover',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 36,
  demos: { PopoverDemoComponent },
};

export default PopoverPage;
