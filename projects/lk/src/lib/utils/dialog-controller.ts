import { type Signal, type WritableSignal } from '@angular/core';

/**
 * Shared context interface implemented by `<dialog>`-backed overlay roots
 * (`LkDialog`, `LkAlertDialog`, `LkSheet`, `LkDrawer`).
 */
export interface LkModalContext {
  readonly open: Signal<boolean>;
  readonly titleId: Signal<string>;
  readonly descriptionId: Signal<string>;
  readonly hasTitle: Signal<boolean>;
  readonly hasDescription: Signal<boolean>;
  readonly setOpen: (value: boolean) => void;
  readonly registerTrigger: (el: HTMLElement | null) => void;
  readonly registerTitle: (present: boolean) => void;
  readonly registerDescription: (present: boolean) => void;
  readonly restoreFocus: () => void;
}

/**
 * Opens a native `<dialog>` via `showModal()` when supported, falling back
 * to setting the `open` attribute in environments without `showModal` (e.g. `jsdom`/SSR).
 */
export function openNativeDialog(dialog: HTMLDialogElement | null | undefined): void {
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) {
      dialog.showModal();
    }
    return;
  }
  dialog.setAttribute('open', '');
}

/**
 * Closes a native `<dialog>` via `close()` when supported, falling back
 * to removing the `open` attribute in `jsdom`/SSR environments.
 */
export function closeNativeDialog(dialog: HTMLDialogElement | null | undefined): void {
  if (!dialog) return;
  if (typeof dialog.close === 'function') {
    if (dialog.open) {
      dialog.close();
    }
    return;
  }
  dialog.removeAttribute('open');
}

/**
 * Returns `true` when a click event landed directly on the `<dialog>` backdrop
 * (outside the inner content surface).
 */
export function isDialogBackdropClick(
  dialog: HTMLDialogElement | null | undefined,
  event: MouseEvent,
): boolean {
  return Boolean(dialog && event.target === dialog);
}

/**
 * Synchronizes a reactive `open` state signal with a native `<dialog>` element
 * and restores focus to the invoking trigger on close.
 */
export function syncDialogOpenState(
  dialog: HTMLDialogElement | null | undefined,
  isOpen: boolean,
  restoreFocus: () => void,
  wasOpen: WritableSignal<boolean>,
): void {
  if (!dialog) return;
  if (isOpen && !wasOpen()) {
    wasOpen.set(true);
    openNativeDialog(dialog);
  } else if (!isOpen && wasOpen()) {
    wasOpen.set(false);
    closeNativeDialog(dialog);
    restoreFocus();
  }
}
