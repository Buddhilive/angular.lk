import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { OpenInChatDemoComponent } from './open-in-chat-demo.component';

const OpenInChatPage: NgDocPage = {
  title: 'Open In Chat',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 24,
  demos: { OpenInChatDemoComponent },
};

export default OpenInChatPage;
