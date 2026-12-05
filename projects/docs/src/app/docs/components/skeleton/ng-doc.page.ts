import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SkeletonCardComponent } from './skeleton-card.component';
import { SkeletonDemoComponent } from './skeleton-demo.component';

const SkeletonPage: NgDocPage = {
  title: 'Skeleton',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 11,
  demos: { SkeletonDemoComponent, SkeletonCardComponent },
};

export default SkeletonPage;
