import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { AspectRatioDemoComponent } from './aspect-ratio-demo.component';

const AspectRatioPage: NgDocPage = {
  title: 'Aspect Ratio',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 4,
  demos: { AspectRatioDemoComponent },
};

export default AspectRatioPage;
