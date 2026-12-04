import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ResizableDemoComponent } from './resizable-demo.component';

const ResizablePage: NgDocPage = {
  title: 'Resizable',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 47,
  demos: { ResizableDemoComponent },
};

export default ResizablePage;
