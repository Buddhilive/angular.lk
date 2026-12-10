import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { VoiceSelectorDemoComponent } from './voice-selector-demo.component';

const VoiceSelectorPage: NgDocPage = {
  title: 'Voice Selector',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 46,
  demos: { VoiceSelectorDemoComponent },
};

export default VoiceSelectorPage;
