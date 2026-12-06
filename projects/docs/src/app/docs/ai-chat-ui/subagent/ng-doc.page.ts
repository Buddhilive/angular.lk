import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SubagentDemoComponent } from './subagent-demo.component';

const SubagentPage: NgDocPage = {
  title: 'Subagent',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 22,
  demos: { SubagentDemoComponent },
};

export default SubagentPage;
