import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Login04PreviewComponent } from './login-04-preview.component';

const Login04Page: NgDocPage = {
  title: 'Login 04',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 4,
  demos: { Login04PreviewComponent },
};

export default Login04Page;
