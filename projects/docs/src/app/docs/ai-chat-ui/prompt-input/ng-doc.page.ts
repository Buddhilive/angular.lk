import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { PromptInputDemoComponent } from './prompt-input-demo.component';

const PromptInputPage: NgDocPage = {
  title: 'Prompt Input',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 28,
  demos: { PromptInputDemoComponent },
};

export default PromptInputPage;
