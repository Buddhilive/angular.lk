import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SpeechInputDemoComponent } from './speech-input-demo.component';

const SpeechInputPage: NgDocPage = {
  title: 'Speech Input',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 42,
  demos: { SpeechInputDemoComponent },
};

export default SpeechInputPage;
