import { Component } from '@angular/core';
import {
  LkMenubar,
  LkMenubarContent,
  LkMenubarItem,
  LkMenubarMenu,
  LkMenubarSeparator,
  LkMenubarShortcut,
  LkMenubarTrigger,
} from 'lk';

@Component({
  selector: 'app-menubar-demo',
  imports: [
    LkMenubar,
    LkMenubarMenu,
    LkMenubarTrigger,
    LkMenubarContent,
    LkMenubarItem,
    LkMenubarSeparator,
    LkMenubarShortcut,
  ],
  template: `
    <lk-menubar>
      <lk-menubar-menu>
        <button type="button" [lkMenubarTrigger]="fileMenu">File</button>
        <ng-template #fileMenu>
          <lk-menubar-content>
            <button type="button" lkMenubarItem>
              New Tab <span lkMenubarShortcut>⌘T</span>
            </button>
            <button type="button" lkMenubarItem>
              New Window <span lkMenubarShortcut>⌘N</span>
            </button>
            <lk-menubar-separator />
            <button type="button" lkMenubarItem>Print</button>
          </lk-menubar-content>
        </ng-template>
      </lk-menubar-menu>
      <lk-menubar-menu>
        <button type="button" [lkMenubarTrigger]="editMenu">Edit</button>
        <ng-template #editMenu>
          <lk-menubar-content>
            <button type="button" lkMenubarItem>
              Undo <span lkMenubarShortcut>⌘Z</span>
            </button>
            <button type="button" lkMenubarItem>
              Redo <span lkMenubarShortcut>⇧⌘Z</span>
            </button>
          </lk-menubar-content>
        </ng-template>
      </lk-menubar-menu>
    </lk-menubar>
  `,
})
export class MenubarDemoComponent {}
