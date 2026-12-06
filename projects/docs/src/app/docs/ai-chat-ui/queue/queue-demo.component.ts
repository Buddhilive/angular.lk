import { Component, signal } from '@angular/core';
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
} from 'lk';

@Component({
  selector: 'app-queue-demo',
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
    <div class="w-full max-w-xl">
      <lk-queue>
        <lk-queue-section [open]="true">
          <lk-queue-section-trigger>
            <lk-queue-section-label label="Agent Queue" [count]="items().length" />
          </lk-queue-section-trigger>
          <lk-queue-section-content>
            <lk-queue-list>
              @for (item of items(); track item.id) {
                <lk-queue-item
                  [completed]="item.done"
                  class="cursor-pointer"
                  (click)="toggleItem(item.id)"
                >
                  <lk-queue-item-indicator [completed]="item.done" />
                  <lk-queue-item-content [completed]="item.done">
                    {{ item.title }}
                  </lk-queue-item-content>
                </lk-queue-item>
              }
            </lk-queue-list>
          </lk-queue-section-content>
        </lk-queue-section>
      </lk-queue>
    </div>
  `,
})
export class QueueDemoComponent {
  readonly items = signal([
    { id: 1, title: 'Generate TypeScript interfaces for tool calls', done: true },
    { id: 2, title: 'Create NgDoc interactive playground demos', done: false },
    { id: 3, title: 'Publish validated CLI registry artifacts', done: false },
  ]);

  protected toggleItem(id: number): void {
    this.items.update((list) =>
      list.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }
}
