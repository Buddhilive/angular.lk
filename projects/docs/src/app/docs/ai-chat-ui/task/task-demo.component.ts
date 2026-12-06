import { Component } from '@angular/core';
import { LkTask, LkTaskContent, LkTaskItem, LkTaskItemFile, LkTaskTrigger } from 'lk';

@Component({
  selector: 'app-task-demo',
  imports: [LkTask, LkTaskTrigger, LkTaskContent, LkTaskItem, LkTaskItemFile],
  template: `
    <div class="w-full max-w-xl">
      <lk-task [open]="true">
        <lk-task-trigger title="Found 3 matching AI element files" />
        <lk-task-content>
          <lk-task-item>
            Read <lk-task-item-file>projects/lk/src/public-api.ts</lk-task-item-file>
          </lk-task-item>
          <lk-task-item>
            Highlighted <lk-task-item-file>code-block.ts</lk-task-item-file> via Shiki
          </lk-task-item>
          <lk-task-item>
            Verified <lk-task-item-file>code-block.spec.ts</lk-task-item-file> (passed)
          </lk-task-item>
        </lk-task-content>
      </lk-task>
    </div>
  `,
})
export class TaskDemoComponent {}
