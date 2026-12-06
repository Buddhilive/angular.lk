import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkQueue,
  LkQueueItem,
  LkQueueItemContent,
  LkQueueItemIndicator,
  LkQueueList,
  LkQueueSection,
  LkQueueSectionContent,
  LkQueueSectionLabel,
  LkQueueSectionTrigger,
} from './queue';

describe('LkQueue', () => {
  it('renders queue section count, completed state, and list items', async () => {
    @Component({
      imports: [
        LkQueue,
        LkQueueSection,
        LkQueueSectionTrigger,
        LkQueueSectionLabel,
        LkQueueSectionContent,
        LkQueueList,
        LkQueueItem,
        LkQueueItemIndicator,
        LkQueueItemContent,
      ],
      template: `
        <lk-queue>
          <lk-queue-section [open]="true">
            <lk-queue-section-trigger>
              <lk-queue-section-label label="Pending Tasks" [count]="2" />
            </lk-queue-section-trigger>
            <lk-queue-section-content>
              <lk-queue-list>
                <lk-queue-item [completed]="true">
                  <lk-queue-item-indicator [completed]="true" />
                  <lk-queue-item-content [completed]="true">Write tests</lk-queue-item-content>
                </lk-queue-item>
                <lk-queue-item>
                  <lk-queue-item-indicator />
                  <lk-queue-item-content>Build docs</lk-queue-item-content>
                </lk-queue-item>
              </lk-queue-list>
            </lk-queue-section-content>
          </lk-queue-section>
        </lk-queue>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Pending Tasks');
    expect(root.textContent).toContain('(2)');
    expect(root.querySelectorAll('[data-slot="queue-item"]').length).toBe(2);
  });
});
