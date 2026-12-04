import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SonnerDemoComponent } from './sonner-demo.component';

const SonnerPage: NgDocPage = {
  title: 'Sonner',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 36,
  demos: { SonnerDemoComponent },
};

export default SonnerPage;
