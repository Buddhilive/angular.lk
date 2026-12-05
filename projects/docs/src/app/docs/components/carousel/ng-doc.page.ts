import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CarouselDemoComponent } from './carousel-demo.component';

const CarouselPage: NgDocPage = {
  title: 'Carousel',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 55,
  demos: { CarouselDemoComponent },
};

export default CarouselPage;
