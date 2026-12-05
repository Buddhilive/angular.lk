import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Login03PreviewComponent } from './login-03-preview.component';

const Login03Page: NgDocPage = {
  title: 'Login 03',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 3,
  demos: { Login03PreviewComponent },
};

export default Login03Page;
