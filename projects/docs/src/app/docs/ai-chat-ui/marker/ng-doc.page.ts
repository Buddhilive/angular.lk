import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { MarkerDemoComponent } from './marker-demo.component';

const MarkerPage: NgDocPage = {
  title: 'Marker',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 3,
  demos: { MarkerDemoComponent },
};

export default MarkerPage;
