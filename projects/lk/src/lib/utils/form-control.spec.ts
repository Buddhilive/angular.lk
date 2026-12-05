import { Component, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createCvaAdapter, nextLkId } from './form-control';
import { LK_FIELD_CONTEXT, type LkFieldContext } from './field-context';

describe('form-control utilities', () => {
  it('tracks CVA callbacks and disabled state in createCvaAdapter', () => {
    const adapter = createCvaAdapter<string>();
    const changes: string[] = [];
    let touched = false;

    adapter.registerOnChange((val) => changes.push(val));
    adapter.registerOnTouched(() => {
      touched = true;
    });
    adapter.setDisabledState(true);

    adapter.onChange('hello');
    adapter.onTouched();

    expect(adapter.cvaDisabled()).toBe(true);
    expect(changes).toEqual(['hello']);
    expect(touched).toBe(true);
  });

  it('generates unique sequential ids with nextLkId', () => {
    const id1 = nextLkId('field');
    const id2 = nextLkId('field');
    expect(id1).not.toBe(id2);
    expect(id1.startsWith('field-')).toBe(true);
  });

  it('supports optional LK_FIELD_CONTEXT injection', async () => {
    const mockContext: LkFieldContext = {
      controlId: signal('ctrl-1'),
      describedBy: signal('desc-1 err-1'),
      invalid: signal(true),
      registerDescription: () => () => {},
      registerError: () => () => {},
    };

    @Component({
      template: '',
      providers: [{ provide: LK_FIELD_CONTEXT, useValue: mockContext }],
    })
    class Host {
      readonly ctx = inject(LK_FIELD_CONTEXT, { optional: true });
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    expect(fixture.componentInstance.ctx?.controlId()).toBe('ctrl-1');
    expect(fixture.componentInstance.ctx?.describedBy()).toBe('desc-1 err-1');
    expect(fixture.componentInstance.ctx?.invalid()).toBe(true);
  });
});
