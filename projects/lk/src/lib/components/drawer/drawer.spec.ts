import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkDrawer,
  LkDrawerClose,
  LkDrawerContent,
  LkDrawerDescription,
  LkDrawerFooter,
  LkDrawerHeader,
  LkDrawerTitle,
  LkDrawerTrigger,
} from './drawer';

describe('LkDrawer', () => {
  it('opens drawer, snaps back on small drag, and dismisses when dragged past threshold', async () => {
    @Component({
      imports: [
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
        <lk-drawer [(open)]="open" direction="bottom">
          <button type="button" lkDrawerTrigger>Open Drawer</button>
          <lk-drawer-content>
            <lk-drawer-header>
              <lk-drawer-title>Move Goal</lk-drawer-title>
              <lk-drawer-description>Set your daily activity goal.</lk-drawer-description>
            </lk-drawer-header>
            <lk-drawer-footer>
              <button type="button" lkDrawerClose>Cancel</button>
            </lk-drawer-footer>
          </lk-drawer-content>
        </lk-drawer>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="drawer-trigger"]',
    ) as HTMLButtonElement;
    const dialogEl = fixture.nativeElement.querySelector(
      'dialog[data-slot="drawer-content"]',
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

    const handle = fixture.nativeElement.querySelector(
      '[data-slot="drawer-handle"]',
    ) as HTMLElement;
    expect(handle).toBeTruthy();

    // Small drag (20px) snaps back
    handle.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    dialogEl.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientY: 120 }));
    dialogEl.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);

    // Large drag (100px >= 80px fallback threshold) dismisses drawer
    handle.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    dialogEl.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientY: 200 }));
    dialogEl.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
