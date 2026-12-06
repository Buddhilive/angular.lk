import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { QueueDemoComponent } from './queue-demo.component';

const QueuePage: NgDocPage = {
  title: 'Queue',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 18,
  demos: { QueueDemoComponent },
};

export default QueuePage;
