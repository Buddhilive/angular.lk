import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkAlertDialog,
  LkAlertDialogAction,
  LkAlertDialogCancel,
  LkAlertDialogContent,
  LkAlertDialogDescription,
  LkAlertDialogFooter,
  LkAlertDialogHeader,
  LkAlertDialogMedia,
  LkAlertDialogTitle,
  LkAlertDialogTrigger,
} from './alert-dialog';

describe('LkAlertDialog', () => {
  it('opens with role="alertdialog", blocks backdrop click, and closes on Cancel/Action', async () => {
    @Component({
      imports: [
        LkAlertDialog,
        LkAlertDialogTrigger,
        LkAlertDialogContent,
        LkAlertDialogMedia,
        LkAlertDialogHeader,
        LkAlertDialogTitle,
        LkAlertDialogDescription,
        LkAlertDialogFooter,
        LkAlertDialogAction,
        LkAlertDialogCancel,
      ],
      template: `
        <lk-alert-dialog [(open)]="open">
          <button type="button" lkAlertDialogTrigger>Delete</button>
          <lk-alert-dialog-content size="sm">
            <lk-alert-dialog-header>
              <lk-alert-dialog-media>!</lk-alert-dialog-media>
              <lk-alert-dialog-title>Are you sure?</lk-alert-dialog-title>
              <lk-alert-dialog-description>This cannot be undone.</lk-alert-dialog-description>
            </lk-alert-dialog-header>
            <lk-alert-dialog-footer>
              <button type="button" lkAlertDialogCancel>Cancel</button>
              <button type="button" lkAlertDialogAction variant="destructive">Continue</button>
            </lk-alert-dialog-footer>
          </lk-alert-dialog-content>
        </lk-alert-dialog>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="alert-dialog-trigger"]',
    ) as HTMLButtonElement;
    const dialogEl = fixture.nativeElement.querySelector(
      'dialog[data-slot="alert-dialog-content"]',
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
    expect(dialogEl.getAttribute('role')).toBe('alertdialog');
    expect(dialogEl.getAttribute('data-size')).toBe('sm');

    // Backdrop click must NOT close AlertDialog
    dialogEl.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);

    // Cancel closes AlertDialog
    const cancelBtn = fixture.nativeElement.querySelector(
      '[data-slot="alert-dialog-cancel"]',
    ) as HTMLButtonElement;
    cancelBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);

    // Reopen and close via Action
    trigger.click();
    await fixture.whenStable();
    const actionBtn = fixture.nativeElement.querySelector(
      '[data-slot="alert-dialog-action"]',
    ) as HTMLButtonElement;
    actionBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
