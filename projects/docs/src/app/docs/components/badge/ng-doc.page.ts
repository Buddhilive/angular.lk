import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { BadgeDemoComponent } from './badge-demo.component';
import { BadgeDestructiveComponent } from './badge-destructive.component';
import { BadgeOutlineComponent } from './badge-outline.component';
import { BadgeSecondaryComponent } from './badge-secondary.component';

const BadgePage: NgDocPage = {
  title: 'Badge',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 6,
  demos: {
    BadgeDemoComponent,
    BadgeSecondaryComponent,
    BadgeDestructiveComponent,
    BadgeOutlineComponent,
  },
};

export default BadgePage;
