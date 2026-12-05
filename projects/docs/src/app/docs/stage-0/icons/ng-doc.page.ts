import { NgDocPage } from '@ng-doc/core';
import Stage0Category from '../ng-doc.category';
import { IconDemoComponent } from './icon-demo.component';

const IconsPage: NgDocPage = {
  title: 'Icons (LkIcon)',
  mdFile: './index.md',
  category: Stage0Category,
  order: 4,
  demos: { IconDemoComponent },
};

export default IconsPage;
