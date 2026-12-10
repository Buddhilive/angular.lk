import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { AttachmentDemoComponent } from './attachment-demo.component';

const AttachmentPage: NgDocPage = {
  title: 'Attachment',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 3,
  demos: { AttachmentDemoComponent },
};

export default AttachmentPage;
