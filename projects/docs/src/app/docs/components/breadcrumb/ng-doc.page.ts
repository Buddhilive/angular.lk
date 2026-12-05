import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { BreadcrumbDemoComponent } from './breadcrumb-demo.component';
import { BreadcrumbDropdownComponent } from './breadcrumb-dropdown.component';
import { BreadcrumbEllipsisComponent } from './breadcrumb-ellipsis.component';
import { BreadcrumbLinkComponent } from './breadcrumb-link.component';
import { BreadcrumbResponsiveComponent } from './breadcrumb-responsive.component';
import { BreadcrumbSeparatorComponent } from './breadcrumb-separator.component';

const BreadcrumbPage: NgDocPage = {
  title: 'Breadcrumb',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 40,
  demos: {
    BreadcrumbDemoComponent,
    BreadcrumbSeparatorComponent,
    BreadcrumbDropdownComponent,
    BreadcrumbEllipsisComponent,
    BreadcrumbLinkComponent,
    BreadcrumbResponsiveComponent,
  },
};

export default BreadcrumbPage;
