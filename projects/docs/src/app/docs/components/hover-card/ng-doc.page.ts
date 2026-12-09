import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { HoverCardDemoComponent } from './hover-card-demo.component';

const HoverCardPage: NgDocPage = {
  title: 'Hover Card',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 25,
  demos: { HoverCardDemoComponent },
};

export default HoverCardPage;
