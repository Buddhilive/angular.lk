import { NgDocPage } from '@ng-doc/core';
import Stage0Category from '../ng-doc.category';
import { ResponsiveDemoComponent } from './responsive-demo.component';

const ResponsivePage: NgDocPage = {
  title: 'Responsive Service (use-mobile)',
  mdFile: './index.md',
  category: Stage0Category,
  order: 2,
  demos: { ResponsiveDemoComponent },
};

export default ResponsivePage;
