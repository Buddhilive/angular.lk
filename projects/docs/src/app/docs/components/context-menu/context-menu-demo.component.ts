import { Component, signal } from '@angular/core';
import {
  LkContextMenuCheckboxItem,
  LkContextMenuContent,
  LkContextMenuItem,
  LkContextMenuSeparator,
  LkContextMenuShortcut,
  LkContextMenuTrigger,
} from 'lk';

@Component({
  selector: 'app-context-menu-demo',
  imports: [
    LkContextMenuTrigger,
    LkContextMenuContent,
    LkContextMenuItem,
    LkContextMenuCheckboxItem,
    LkContextMenuSeparator,
    LkContextMenuShortcut,
  ],
  template: `
    <div
      [lkContextMenuTrigger]="ctx"
      class="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm"
    >
      Right click here
    </div>
    <ng-template #ctx>
      <lk-context-menu-content class="w-52">
        <button type="button" lkContextMenuItem>
          Back <span lkContextMenuShortcut>⌘[</span>
        </button>
        <button type="button" lkContextMenuItem [disabled]="true">
          Forward <span lkContextMenuShortcut>⌘]</span>
        </button>
        <lk-context-menu-separator />
        <button type="button" lkContextMenuCheckboxItem [(checked)]="showBookmarks">
          Show Bookmarks Bar
        </button>
      </lk-context-menu-content>
    </ng-template>
  `,
})
export class ContextMenuDemoComponent {
  readonly showBookmarks = signal(true);
}
