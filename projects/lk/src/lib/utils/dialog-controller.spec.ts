import { signal } from '@angular/core';
import {
  closeNativeDialog,
  isDialogBackdropClick,
  openNativeDialog,
  syncDialogOpenState,
} from './dialog-controller';

describe('dialog-controller', () => {
  it('uses showModal and close when available on HTMLDialogElement', () => {
    const dialog = document.createElement('dialog') as HTMLDialogElement & {
      showModal: ReturnType<typeof vi.fn>;
      close: ReturnType<typeof vi.fn>;
    };
    let openProp = false;
    Object.defineProperty(dialog, 'open', {
      get: () => openProp,
      configurable: true,
    });
    dialog.showModal = vi.fn(() => {
      openProp = true;
    });
    dialog.close = vi.fn(() => {
      openProp = false;
    });

    openNativeDialog(dialog);
    expect(dialog.showModal).toHaveBeenCalledTimes(1);

    closeNativeDialog(dialog);
    expect(dialog.close).toHaveBeenCalledTimes(1);
  });

  it('falls back to open attribute when showModal/close are missing', () => {
    const dialog = document.createElement('dialog');
    Object.defineProperty(dialog, 'showModal', { value: undefined, configurable: true });
    Object.defineProperty(dialog, 'close', { value: undefined, configurable: true });

    openNativeDialog(dialog);
    expect(dialog.hasAttribute('open')).toBe(true);

    closeNativeDialog(dialog);
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('detects backdrop clicks only when event.target === dialog', () => {
    const dialog = document.createElement('dialog');
    const inner = document.createElement('div');
    dialog.appendChild(inner);

    expect(isDialogBackdropClick(dialog, { target: dialog } as unknown as MouseEvent)).toBe(true);
    expect(isDialogBackdropClick(dialog, { target: inner } as unknown as MouseEvent)).toBe(false);
  });

  it('syncs open state and restores focus on close', () => {
    const dialog = document.createElement('dialog');
    Object.defineProperty(dialog, 'showModal', { value: undefined, configurable: true });
    Object.defineProperty(dialog, 'close', { value: undefined, configurable: true });
    const wasOpen = signal(false);
    const restoreFocus = vi.fn();

    syncDialogOpenState(dialog, true, restoreFocus, wasOpen);
    expect(wasOpen()).toBe(true);
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(restoreFocus).not.toHaveBeenCalled();

    syncDialogOpenState(dialog, false, restoreFocus, wasOpen);
    expect(wasOpen()).toBe(false);
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(restoreFocus).toHaveBeenCalledTimes(1);
  });
});
