import { NgDocPage } from '@ng-doc/core';
import Stage0Category from '../ng-doc.category';
import { ThemeSwitcherDemoComponent } from './theme-switcher-demo.component';

const ThemingPage: NgDocPage = {
  title: 'Tokens, Themes & Presets',
  mdFile: './index.md',
  category: Stage0Category,
  order: 3,
  demos: { ThemeSwitcherDemoComponent },
};

export default ThemingPage;
