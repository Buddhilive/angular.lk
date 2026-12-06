import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { CheckpointDemoComponent } from './checkpoint-demo.component';

const CheckpointPage: NgDocPage = {
  title: 'Checkpoint',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 11,
  demos: { CheckpointDemoComponent },
};

export default CheckpointPage;
