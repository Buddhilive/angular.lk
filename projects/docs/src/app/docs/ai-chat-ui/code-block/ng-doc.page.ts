import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { CodeBlockDemoComponent } from './code-block-demo.component';

const CodeBlockPage: NgDocPage = {
  title: 'Code Block',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 9,
  demos: { CodeBlockDemoComponent },
};

export default CodeBlockPage;
