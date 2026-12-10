import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TooltipDemoComponent } from './tooltip-demo.component';

const TooltipPage: NgDocPage = {
  title: 'Tooltip',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 55,
  demos: { TooltipDemoComponent },
};

export default TooltipPage;
