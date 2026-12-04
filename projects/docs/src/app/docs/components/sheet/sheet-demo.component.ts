import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkSheet,
  LkSheetClose,
  LkSheetContent,
  LkSheetDescription,
  LkSheetFooter,
  LkSheetHeader,
  LkSheetTitle,
  LkSheetTrigger,
} from 'lk';

@Component({
  selector: 'app-sheet-demo',
  imports: [
    LkButton,
    LkSheet,
    LkSheetTrigger,
    LkSheetContent,
    LkSheetHeader,
    LkSheetTitle,
    LkSheetDescription,
    LkSheetFooter,
    LkSheetClose,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-sheet [(open)]="open">
        <button lkButton variant="outline" type="button" lkSheetTrigger>Open Sheet</button>
        <lk-sheet-content side="right">
          <lk-sheet-header>
            <lk-sheet-title>Sheet Title</lk-sheet-title>
            <lk-sheet-description>Slide-out edge panel powered by native dialog.</lk-sheet-description>
          </lk-sheet-header>
          <lk-sheet-footer>
            <button lkButton type="button" lkSheetClose>Done</button>
          </lk-sheet-footer>
        </lk-sheet-content>
      </lk-sheet>
    </div>
  `,
})
export class SheetDemoComponent {
  readonly open = signal(false);
}
