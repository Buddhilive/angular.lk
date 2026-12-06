import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ConfirmationDemoComponent } from './confirmation-demo.component';

const ConfirmationPage: NgDocPage = {
  title: 'Confirmation',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 20,
  demos: { ConfirmationDemoComponent },
};

export default ConfirmationPage;
