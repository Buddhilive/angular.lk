import { forwardRef, Provider, signal, type Type } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

/**
 * Creates a `NG_VALUE_ACCESSOR` provider for a custom Angular form control component.
 */
export function provideValueAccessor<T extends ControlValueAccessor>(component: Type<T>): Provider {
  return {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => component),
    multi: true,
  };
}

/**
 * Shared callback and disabled-state holder for `ControlValueAccessor` implementations
 * that also expose Angular 22 signal `model()` properties for Signal Forms.
 */
export interface CvaAdapter<T> {
  readonly cvaDisabled: ReturnType<typeof signal<boolean>>;
  onChange: (value: T) => void;
  onTouched: () => void;
  registerOnChange: (fn: (value: T) => void) => void;
  registerOnTouched: (fn: () => void) => void;
  setDisabledState: (isDisabled: boolean) => void;
}

export function createCvaAdapter<T>(): CvaAdapter<T> {
  const cvaDisabled = signal(false);
  const adapter: CvaAdapter<T> = {
    cvaDisabled,
    onChange: () => {},
    onTouched: () => {},
    registerOnChange(fn) {
      adapter.onChange = fn;
    },
    registerOnTouched(fn) {
      adapter.onTouched = fn;
    },
    setDisabledState(isDisabled) {
      cvaDisabled.set(isDisabled);
    },
  };
  return adapter;
}

let nextUniqueId = 0;

/**
 * Generates a deterministic, unique DOM id for form controls, labels, and ARIA references.
 */
export function nextLkId(prefix = 'lk'): string {
  nextUniqueId += 1;
  return `${prefix}-${nextUniqueId}`;
}
