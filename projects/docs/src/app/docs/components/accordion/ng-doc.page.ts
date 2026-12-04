import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { AccordionDemoComponent } from './accordion-demo.component';

const AccordionPage: NgDocPage = {
  title: 'Accordion',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 37,
  demos: { AccordionDemoComponent },
};

export default AccordionPage;
