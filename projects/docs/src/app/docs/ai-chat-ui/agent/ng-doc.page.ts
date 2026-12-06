import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { AgentDemoComponent } from './agent-demo.component';

const AgentPage: NgDocPage = {
  title: 'Agent',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 21,
  demos: { AgentDemoComponent },
};

export default AgentPage;
