import { NgDocPage } from '@ng-doc/core';
import GetStartedCategory from '../ng-doc.category';
import { IconDemoComponent } from './icon-demo.component';

const IconsPage: NgDocPage = {
  title: 'Icons',
  mdFile: './index.md',
  category: GetStartedCategory,
  order: 4,
  demos: {
    IconDemoComponent,
  },
};

export default IconsPage;
