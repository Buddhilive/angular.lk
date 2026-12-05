import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SheetDemoComponent } from './sheet-demo.component';
import { SheetSideComponent } from './sheet-side.component';

const SheetPage: NgDocPage = {
  title: 'Sheet',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 31,
  demos: { SheetDemoComponent, SheetSideComponent },
};

export default SheetPage;
