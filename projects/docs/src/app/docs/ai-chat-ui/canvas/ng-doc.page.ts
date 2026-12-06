import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { CanvasDemoComponent } from './canvas-demo.component';

const CanvasPage: NgDocPage = {
  title: 'Canvas',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 47,
  demos: { CanvasDemoComponent },
};

export default CanvasPage;
