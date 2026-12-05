import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CarouselApiComponent } from './carousel-api.component';
import { CarouselDemoComponent } from './carousel-demo.component';
import { CarouselOrientationComponent } from './carousel-orientation.component';
import { CarouselPluginComponent } from './carousel-plugin.component';
import { CarouselSizeComponent } from './carousel-size.component';
import { CarouselSpacingComponent } from './carousel-spacing.component';

const CarouselPage: NgDocPage = {
  title: 'Carousel',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 55,
  demos: {
    CarouselDemoComponent,
    CarouselSizeComponent,
    CarouselSpacingComponent,
    CarouselOrientationComponent,
    CarouselApiComponent,
    CarouselPluginComponent,
  },
};

export default CarouselPage;
