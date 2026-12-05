import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ProgressDemoComponent } from './progress-demo.component';

const ProgressPage: NgDocPage = {
  title: 'Progress',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 28,
  demos: { ProgressDemoComponent },
};

export default ProgressPage;
