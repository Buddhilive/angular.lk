import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Login01PreviewComponent } from './login-01-preview.component';

const Login01Page: NgDocPage = {
  title: 'Login 01',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 1,
  demos: { Login01PreviewComponent },
};

export default Login01Page;
