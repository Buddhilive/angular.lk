import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { BubbleDemoComponent } from './bubble-demo.component';

const BubblePage: NgDocPage = {
  title: 'Bubble',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 5,
  demos: { BubbleDemoComponent },
};

export default BubblePage;
