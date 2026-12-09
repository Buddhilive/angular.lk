import { NgDocPage } from '@ng-doc/core';
import BlocksCategory from '../ng-doc.category';
import { Login02PreviewComponent } from './login-02-preview.component';

const Login02Page: NgDocPage = {
  title: 'Login 02',
  mdFile: './index.md',
  category: BlocksCategory,
  order: 3,
  demos: { Login02PreviewComponent },
};

export default Login02Page;
