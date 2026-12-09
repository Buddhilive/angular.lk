import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ReasoningDemoComponent } from './reasoning-demo.component';

const ReasoningPage: NgDocPage = {
  title: 'Reasoning',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 30,
  demos: { ReasoningDemoComponent },
};

export default ReasoningPage;
