import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { AiImageDemoComponent } from './ai-image-demo.component';

const AiImagePage: NgDocPage = {
  title: 'Image',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 40,
  demos: { AiImageDemoComponent },
};

export default AiImagePage;
