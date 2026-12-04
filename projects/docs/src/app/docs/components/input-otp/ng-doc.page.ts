import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputOtpDemoComponent } from './input-otp-demo.component';

const InputOtpPage: NgDocPage = {
  title: 'Input OTP',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 15,
  demos: { InputOtpDemoComponent },
};

export default InputOtpPage;
