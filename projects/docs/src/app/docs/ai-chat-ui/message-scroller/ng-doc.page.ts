import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { MessageScrollerDemoComponent } from './message-scroller-demo.component';

const MessageScrollerPage: NgDocPage = {
  title: 'Message Scroller',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 21,
  demos: { MessageScrollerDemoComponent },
};

export default MessageScrollerPage;
