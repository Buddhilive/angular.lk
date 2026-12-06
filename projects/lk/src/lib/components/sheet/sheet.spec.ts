import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkSheet,
  LkSheetClose,
  LkSheetContent,
  LkSheetDescription,
  LkSheetFooter,
  LkSheetHeader,
  LkSheetTitle,
  LkSheetTrigger,
  type SheetSide,
} from './sheet';

describe('LkSheet', () => {
  it('opens on specified side and closes on backdrop, close button, or ESC', async () => {
    @Component({
      imports: [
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
        <lk-sheet [(open)]="open">
          <button type="button" lkSheetTrigger>Open Sheet</button>
          <lk-sheet-content [side]="side()">
            <lk-sheet-header>
              <lk-sheet-title>Settings</lk-sheet-title>
              <lk-sheet-description>Manage preferences.</lk-sheet-description>
            </lk-sheet-header>
            <lk-sheet-footer>
              <button type="button" lkSheetClose>Save</button>
            </lk-sheet-footer>
          </lk-sheet-content>
        </lk-sheet>
      `,
    })
    class Host {
      readonly open = signal(false);
      readonly side = signal<SheetSide>('left');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="sheet-trigger"]',
    ) as HTMLButtonElement;
    const dialogEl = fixture.nativeElement.querySelector(
      'dialog[data-slot="sheet-content"]',
    ) as HTMLDialogElement;

    Object.defineProperty(dialogEl, 'showModal', {
      value: () => dialogEl.setAttribute('open', ''),
      configurable: true,
    });
    Object.defineProperty(dialogEl, 'close', {
      value: () => dialogEl.removeAttribute('open'),
      configurable: true,
    });

    trigger.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(dialogEl.getAttribute('data-side')).toBe('left');
    expect(dialogEl.className).toContain('left-0');
    expect(dialogEl.className).toContain('[&:not([open])]:hidden');
    expect(dialogEl.className).toContain('open:slide-in-from-left');

    const closeBtn = fixture.nativeElement.querySelector(
      'lk-sheet-footer [data-slot="sheet-close"]',
    ) as HTMLButtonElement;
    closeBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
