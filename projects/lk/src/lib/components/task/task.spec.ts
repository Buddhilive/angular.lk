import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkTask, LkTaskContent, LkTaskItem, LkTaskItemFile, LkTaskTrigger } from './task';

describe('LkTask', () => {
  it('renders collapsible task list with file badges', async () => {
    @Component({
      imports: [LkTask, LkTaskTrigger, LkTaskContent, LkTaskItem, LkTaskItemFile],
      template: `
        <lk-task [open]="true">
          <lk-task-trigger title="Inspect workspace files" />
          <lk-task-content>
            <lk-task-item>
              Read <lk-task-item-file>src/public-api.ts</lk-task-item-file>
            </lk-task-item>
          </lk-task-content>
        </lk-task>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Inspect workspace files');
    expect(root.querySelector('[data-slot="task-item-file"]')?.textContent?.trim()).toBe(
      'src/public-api.ts',
    );
  });
});
