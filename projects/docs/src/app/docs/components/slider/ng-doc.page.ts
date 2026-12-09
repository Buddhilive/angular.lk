import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SliderDemoComponent } from './slider-demo.component';

const SliderPage: NgDocPage = {
  title: 'Slider',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 46,
  demos: { SliderDemoComponent },
};

export default SliderPage;
