import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { StackTraceDemoComponent } from './stack-trace-demo.component';

const StackTracePage: NgDocPage = {
  title: 'Stack Trace',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 26,
  demos: { StackTraceDemoComponent },
};

export default StackTracePage;
