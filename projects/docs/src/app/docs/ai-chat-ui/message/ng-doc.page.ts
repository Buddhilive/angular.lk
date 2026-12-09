import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { MessageDemoComponent } from './message-demo.component';

const MessagePage: NgDocPage = {
  title: 'Message',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 20,
  demos: { MessageDemoComponent },
};

export default MessagePage;
