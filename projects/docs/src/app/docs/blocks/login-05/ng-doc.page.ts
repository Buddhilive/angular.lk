import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Login05PreviewComponent } from './login-05-preview.component';

const Login05Page: NgDocPage = {
  title: 'Login 05',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 5,
  demos: { Login05PreviewComponent },
};

export default Login05Page;
