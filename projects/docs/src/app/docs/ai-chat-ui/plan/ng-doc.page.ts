import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { PlanDemoComponent } from './plan-demo.component';

const PlanPage: NgDocPage = {
  title: 'Plan',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 27,
  demos: { PlanDemoComponent },
};

export default PlanPage;
