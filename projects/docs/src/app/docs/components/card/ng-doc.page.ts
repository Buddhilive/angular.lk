import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CardDemoComponent } from './card-demo.component';
import { CardWithFormComponent } from './card-with-form.component';

const CardPage: NgDocPage = {
  title: 'Card',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 50,
  demos: { CardDemoComponent, CardWithFormComponent },
};

export default CardPage;
