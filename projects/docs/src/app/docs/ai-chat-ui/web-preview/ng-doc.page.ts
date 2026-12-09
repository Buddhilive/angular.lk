import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { WebPreviewDemoComponent } from './web-preview-demo.component';

const WebPreviewPage: NgDocPage = {
  title: 'Web Preview',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 47,
  demos: { WebPreviewDemoComponent },
};

export default WebPreviewPage;
