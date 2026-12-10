import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SonnerDemoComponent } from './sonner-demo.component';
import { SonnerTypesComponent } from './sonner-types.component';

const SonnerPage: NgDocPage = {
  title: 'Sonner',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 47,
  demos: { SonnerDemoComponent, SonnerTypesComponent },
};

export default SonnerPage;
