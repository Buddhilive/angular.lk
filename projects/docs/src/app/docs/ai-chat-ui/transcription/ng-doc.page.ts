import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { TranscriptionDemoComponent } from './transcription-demo.component';

const TranscriptionPage: NgDocPage = {
  title: 'Transcription',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 45,
  demos: { TranscriptionDemoComponent },
};

export default TranscriptionPage;
