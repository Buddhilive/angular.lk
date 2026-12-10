import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CalendarDemoComponent } from './calendar-demo.component';
import { CalendarHijriComponent } from './calendar-hijri.component';
import { DatePickerDemoComponent } from './date-picker-demo.component';
import { DatePickerWithPresetsComponent } from './date-picker-with-presets.component';
import { DatePickerWithRangeComponent } from './date-picker-with-range.component';

const CalendarPage: NgDocPage = {
  title: 'Calendar',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 10,
  demos: {
    CalendarDemoComponent,
    CalendarHijriComponent,
    DatePickerDemoComponent,
    DatePickerWithPresetsComponent,
    DatePickerWithRangeComponent,
  },
};

export default CalendarPage;
