import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { KbdDemoComponent } from './kbd-demo.component';

const KbdPage: NgDocPage = {
  title: 'Kbd',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 8,
  demos: { KbdDemoComponent },
};

export default KbdPage;
