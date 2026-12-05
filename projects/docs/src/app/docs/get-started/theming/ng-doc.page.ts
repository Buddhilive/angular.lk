import { NgDocPage } from '@ng-doc/core';
import GetStartedCategory from '../ng-doc.category';
import { ModeToggleComponent } from './mode-toggle.component';
import { ThemeSwitcherDemoComponent } from './theme-switcher-demo.component';

const ThemingPage: NgDocPage = {
  title: 'Theming',
  mdFile: './index.md',
  category: GetStartedCategory,
  order: 2,
  demos: {
    ThemeSwitcherDemoComponent,
    ModeToggleComponent,
  },
};

export default ThemingPage;
