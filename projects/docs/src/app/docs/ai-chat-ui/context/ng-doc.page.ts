import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ContextDemoComponent } from './context-demo.component';

const ContextPage: NgDocPage = {
  title: 'Context',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 12,
  demos: { ContextDemoComponent },
};

export default ContextPage;
