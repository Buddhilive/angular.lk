import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DirectionDemoComponent } from './direction-demo.component';

const DirectionPage: NgDocPage = {
  title: 'Direction',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 19,
  demos: { DirectionDemoComponent },
};

export default DirectionPage;
