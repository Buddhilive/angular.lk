import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ResizableDemoWithHandleComponent } from './resizable-demo-with-handle.component';
import { ResizableDemoComponent } from './resizable-demo.component';
import { ResizableHandleComponent } from './resizable-handle.component';
import { ResizableVerticalComponent } from './resizable-vertical.component';

const ResizablePage: NgDocPage = {
  title: 'Resizable',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 39,
  demos: {
    ResizableDemoComponent,
    ResizableDemoWithHandleComponent,
    ResizableVerticalComponent,
    ResizableHandleComponent,
  },
};

export default ResizablePage;
