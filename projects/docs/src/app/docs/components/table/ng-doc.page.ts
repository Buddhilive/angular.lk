import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DataTableDemoComponent } from './data-table-demo.component';
import { TableDemoComponent } from './table-demo.component';

const TablePage: NgDocPage = {
  title: 'Table',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 50,
  demos: { TableDemoComponent, DataTableDemoComponent },
};

export default TablePage;
