import { Component } from '@angular/core';
import {
  LkButton,
  LkInput,
  LkLabel,
  LkSheet,
  LkSheetClose,
  LkSheetContent,
  LkSheetDescription,
  LkSheetFooter,
  LkSheetHeader,
  LkSheetTitle,
  LkSheetTrigger,
  type SheetSide,
} from 'lk';

@Component({
  selector: 'app-sheet-side',
  imports: [
    LkButton,
    LkInput,
    LkLabel,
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
    <div class="grid grid-cols-2 gap-2 rounded-lg border border-border bg-card p-6">
      @for (side of sides; track side) {
        <lk-sheet>
          <button lkButton variant="outline" type="button" lkSheetTrigger>{{ side }}</button>
          <lk-sheet-content [side]="side">
            <lk-sheet-header>
              <lk-sheet-title>Edit profile</lk-sheet-title>
              <lk-sheet-description>
                Make changes to your profile here. Click save when you're done.
              </lk-sheet-description>
            </lk-sheet-header>
            <div class="grid gap-4 p-4">
              <div class="grid grid-cols-4 items-center gap-4">
                <label lkLabel [attr.for]="'sheet-name-' + side" class="text-right">Name</label>
                <input
                  lkInput
                  [id]="'sheet-name-' + side"
                  value="Pedro Duarte"
                  class="col-span-3"
                />
              </div>
              <div class="grid grid-cols-4 items-center gap-4">
                <label lkLabel [attr.for]="'sheet-username-' + side" class="text-right">
                  Username
                </label>
                <input
                  lkInput
                  [id]="'sheet-username-' + side"
                  value="@peduarte"
                  class="col-span-3"
                />
              </div>
            </div>
            <lk-sheet-footer>
              <button lkButton type="button" lkSheetClose>Save changes</button>
            </lk-sheet-footer>
          </lk-sheet-content>
        </lk-sheet>
      }
    </div>
  `,
})
export class SheetSideComponent {
  protected readonly sides: readonly SheetSide[] = ['top', 'right', 'bottom', 'left'];
}
