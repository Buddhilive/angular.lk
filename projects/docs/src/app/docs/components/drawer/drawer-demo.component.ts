import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkDrawer,
  LkDrawerClose,
  LkDrawerContent,
  LkDrawerDescription,
  LkDrawerFooter,
  LkDrawerHeader,
  LkDrawerTitle,
  LkDrawerTrigger,
} from 'lk';

@Component({
  selector: 'app-drawer-demo',
  imports: [
    LkButton,
    LkDrawer,
    LkDrawerTrigger,
    LkDrawerContent,
    LkDrawerHeader,
    LkDrawerTitle,
    LkDrawerDescription,
    LkDrawerFooter,
    LkDrawerClose,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-drawer [(open)]="open" direction="bottom">
        <button lkButton variant="outline" type="button" lkDrawerTrigger>Open Drawer</button>
        <lk-drawer-content>
          <lk-drawer-header>
            <lk-drawer-title>Move Goal</lk-drawer-title>
            <lk-drawer-description>Set your daily activity goal.</lk-drawer-description>
          </lk-drawer-header>
          <lk-drawer-footer>
            <button lkButton type="button" lkDrawerClose>Submit</button>
            <button lkButton variant="outline" type="button" lkDrawerClose>Cancel</button>
          </lk-drawer-footer>
        </lk-drawer-content>
      </lk-drawer>
    </div>
  `,
})
export class DrawerDemoComponent {
  readonly open = signal(false);
}
