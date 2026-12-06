import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkDialog,
  LkDialogClose,
  LkDialogContent,
  LkDialogDescription,
  LkDialogFooter,
  LkDialogHeader,
  LkDialogTitle,
  LkDialogTrigger,
} from './dialog';

describe('LkDialog', () => {
  it('opens via trigger, wires aria attributes, closes on ESC/backdrop/close, and restores focus', async () => {
    @Component({
      imports: [
        LkDialog,
        LkDialogTrigger,
        LkDialogContent,
        LkDialogHeader,
        LkDialogTitle,
        LkDialogDescription,
        LkDialogFooter,
        LkDialogClose,
      ],
      template: `
        <lk-dialog [(open)]="open">
          <button type="button" lkDialogTrigger>Open Dialog</button>
          <lk-dialog-content>
            <lk-dialog-header>
              <lk-dialog-title>Edit profile</lk-dialog-title>
              <lk-dialog-description>Update your public details.</lk-dialog-description>
            </lk-dialog-header>
            <lk-dialog-footer>
              <button type="button" lkDialogClose>Done</button>
            </lk-dialog-footer>
          </lk-dialog-content>
        </lk-dialog>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="dialog-trigger"]',
    ) as HTMLButtonElement;
    const dialogEl = fixture.nativeElement.querySelector(
      'dialog[data-slot="dialog-content"]',
    ) as HTMLDialogElement;

    const showModalSpy = vi.fn(() => dialogEl.setAttribute('open', ''));
    const closeSpy = vi.fn(() => dialogEl.removeAttribute('open'));
    Object.defineProperty(dialogEl, 'showModal', { value: showModalSpy, configurable: true });
    Object.defineProperty(dialogEl, 'close', { value: closeSpy, configurable: true });
    const focusSpy = vi.spyOn(trigger, 'focus');

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    trigger.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(dialogEl.getAttribute('aria-labelledby')).toMatch(/^lk-dialog-title-/);
    expect(dialogEl.getAttribute('aria-describedby')).toMatch(/^lk-dialog-desc-/);
    expect(showModalSpy).toHaveBeenCalledTimes(1);

    // Backdrop click closes dialog
    dialogEl.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
    expect(closeSpy).toHaveBeenCalledTimes(1);
    expect(focusSpy).toHaveBeenCalled();

    // Reopen and close via cancel (ESC)
    trigger.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);
    dialogEl.dispatchEvent(new Event('cancel', { cancelable: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('hides closed <dialog> and allows class="p-0" to override default p-6', async () => {
    @Component({
      imports: [LkDialog, LkDialogContent],
      template: `<lk-dialog [open]="false"><lk-dialog-content class="p-0">Body</lk-dialog-content></lk-dialog>`,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const dialogEl = fixture.nativeElement.querySelector('dialog[data-slot="dialog-content"]') as HTMLDialogElement;
    expect(dialogEl.className).toContain('[&:not([open])]:hidden');
    expect(dialogEl.className).toContain('p-0');
    expect(dialogEl.className).not.toMatch(/(?:^|\s)p-6(?:\s|$)/);
  });
});
