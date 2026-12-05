import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Dashboard01PreviewComponent } from './dashboard-01-preview.component';

const Dashboard01Page: NgDocPage = {
  title: 'Dashboard 01',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 27,
  demos: { Dashboard01PreviewComponent },
};

export default Dashboard01Page;
