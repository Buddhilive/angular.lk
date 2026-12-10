import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ShimmerDemoComponent } from './shimmer-demo.component';

const ShimmerPage: NgDocPage = {
  title: 'Shimmer',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 33,
  demos: { ShimmerDemoComponent },
};

export default ShimmerPage;
