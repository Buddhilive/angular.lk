import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TableDemoComponent } from './table-demo.component';

const TablePage: NgDocPage = {
  title: 'Table',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 51,
  demos: { TableDemoComponent },
};

export default TablePage;
