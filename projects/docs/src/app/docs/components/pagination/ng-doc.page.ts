import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { PaginationDemoComponent } from './pagination-demo.component';

const PaginationPage: NgDocPage = {
  title: 'Pagination',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 35,
  demos: { PaginationDemoComponent },
};

export default PaginationPage;
