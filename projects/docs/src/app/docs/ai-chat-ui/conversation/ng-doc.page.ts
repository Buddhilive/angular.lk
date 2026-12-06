import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ConversationDemoComponent } from './conversation-demo.component';

const ConversationPage: NgDocPage = {
  title: 'Conversation',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 7,
  demos: { ConversationDemoComponent },
};

export default ConversationPage;
