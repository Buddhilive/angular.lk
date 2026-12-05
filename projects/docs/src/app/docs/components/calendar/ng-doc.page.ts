import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CalendarDemoComponent } from './calendar-demo.component';

const CalendarPage: NgDocPage = {
  title: 'Calendar',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 52,
  demos: { CalendarDemoComponent },
};

export default CalendarPage;
