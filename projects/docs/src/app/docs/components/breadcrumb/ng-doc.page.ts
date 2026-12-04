import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { BreadcrumbDemoComponent } from './breadcrumb-demo.component';

const BreadcrumbPage: NgDocPage = {
  title: 'Breadcrumb',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 40,
  demos: { BreadcrumbDemoComponent },
};

export default BreadcrumbPage;
