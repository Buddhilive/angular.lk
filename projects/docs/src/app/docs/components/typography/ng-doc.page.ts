import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TypographyBlockquoteComponent } from './typography-blockquote.component';
import { TypographyDemoComponent } from './typography-demo.component';
import { TypographyH1Component } from './typography-h1.component';
import { TypographyH2Component } from './typography-h2.component';
import { TypographyH3Component } from './typography-h3.component';
import { TypographyH4Component } from './typography-h4.component';
import { TypographyInlineCodeComponent } from './typography-inline-code.component';
import { TypographyLargeComponent } from './typography-large.component';
import { TypographyLeadComponent } from './typography-lead.component';
import { TypographyListComponent } from './typography-list.component';
import { TypographyMutedComponent } from './typography-muted.component';
import { TypographyPComponent } from './typography-p.component';
import { TypographySmallComponent } from './typography-small.component';
import { TypographyTableComponent } from './typography-table.component';

const TypographyPage: NgDocPage = {
  title: 'Typography',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 56,
  demos: {
    TypographyDemoComponent,
    TypographyH1Component,
    TypographyH2Component,
    TypographyH3Component,
    TypographyH4Component,
    TypographyPComponent,
    TypographyBlockquoteComponent,
    TypographyTableComponent,
    TypographyListComponent,
    TypographyInlineCodeComponent,
    TypographyLeadComponent,
    TypographyLargeComponent,
    TypographySmallComponent,
    TypographyMutedComponent,
  },
};

export default TypographyPage;
