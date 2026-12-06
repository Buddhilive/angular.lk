import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { TaskDemoComponent } from './task-demo.component';

const TaskPage: NgDocPage = {
  title: 'Task',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 17,
  demos: { TaskDemoComponent },
};

export default TaskPage;
