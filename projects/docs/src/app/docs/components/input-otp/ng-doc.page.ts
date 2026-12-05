import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputOtpControlledComponent } from './input-otp-controlled.component';
import { InputOtpDemoComponent } from './input-otp-demo.component';
import { InputOtpPatternComponent } from './input-otp-pattern.component';
import { InputOtpSeparatorComponent } from './input-otp-separator.component';

const InputOtpPage: NgDocPage = {
  title: 'Input OTP',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 15,
  demos: {
    InputOtpDemoComponent,
    InputOtpPatternComponent,
    InputOtpSeparatorComponent,
    InputOtpControlledComponent,
  },
};

export default InputOtpPage;
