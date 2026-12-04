import { InjectionToken, type Signal } from '@angular/core';

/**
 * Context provided by `LkField` (or `LkFormField`) so child controls automatically
 * wire `id`, `aria-describedby`, and `aria-invalid` without coupling to a form library.
 */
export interface LkFieldContext {
  readonly controlId: Signal<string>;
  readonly describedBy: Signal<string | null>;
  readonly invalid: Signal<boolean>;
  readonly registerDescription: (id: string) => () => void;
  readonly registerError: (id: string) => () => void;
}

export const LK_FIELD_CONTEXT = new InjectionToken<LkFieldContext>('LK_FIELD_CONTEXT');
