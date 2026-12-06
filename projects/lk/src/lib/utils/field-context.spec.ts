import { Injector, signal } from '@angular/core';
import { LK_FIELD_CONTEXT, type LkFieldContext } from './field-context';

describe('LK_FIELD_CONTEXT', () => {
  it('provides and injects a LkFieldContext implementation', () => {
    const mockContext: LkFieldContext = {
      controlId: signal('field-1'),
      describedBy: signal('field-1-desc'),
      invalid: signal(false),
      registerDescription: () => () => {},
      registerError: () => () => {},
    };

    const injector = Injector.create({
      providers: [{ provide: LK_FIELD_CONTEXT, useValue: mockContext }],
    });

    const resolved = injector.get(LK_FIELD_CONTEXT);
    expect(resolved.controlId()).toBe('field-1');
    expect(resolved.describedBy()).toBe('field-1-desc');
    expect(resolved.invalid()).toBe(false);
  });
});
