import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { AudioPlayerDemoComponent } from './audio-player-demo.component';

const AudioPlayerPage: NgDocPage = {
  title: 'Audio Player',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 4,
  demos: { AudioPlayerDemoComponent },
};

export default AudioPlayerPage;
