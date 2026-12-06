import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SnippetDemoComponent } from './snippet-demo.component';

const SnippetPage: NgDocPage = {
  title: 'Snippet',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 24,
  demos: { SnippetDemoComponent },
};

export default SnippetPage;
