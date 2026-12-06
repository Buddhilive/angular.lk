import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import {
  LkSelect,
  LkSelectContent,
  LkSelectGroup,
  LkSelectItem,
  LkSelectLabel,
  LkSelectSeparator,
  LkSelectTrigger,
  LkSelectValue,
} from './select';

describe('LkSelect', () => {
  it('opens overlay, selects an item, closes overlay, and updates value', async () => {
    @Component({
      imports: [
        LkSelect,
        LkSelectTrigger,
        LkSelectValue,
        LkSelectContent,
        LkSelectGroup,
        LkSelectLabel,
        LkSelectItem,
        LkSelectSeparator,
      ],
      template: `
        <lk-select [(value)]="fruit">
          <button lkSelectTrigger>
            <lk-select-value placeholder="Pick a fruit" />
          </button>
          <lk-select-content>
            <lk-select-group>
              <lk-select-label>Fruits</lk-select-label>
              <lk-select-item value="apple">Apple</lk-select-item>
              <lk-select-separator />
              <lk-select-item value="banana" [disabled]="true">Banana</lk-select-item>
              <lk-select-item value="mango">Mango</lk-select-item>
            </lk-select-group>
          </lk-select-content>
        </lk-select>
      `,
    })
    class Host {
      readonly fruit = signal<string | null>(null);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="select-trigger"]',
    ) as HTMLButtonElement;
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent).toContain('Pick a fruit');

    trigger.click();
    await fixture.whenStable();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    const items = Array.from(document.querySelectorAll('[data-slot="select-item"]')) as HTMLElement[];
    expect(items.length).toBe(3);

    items[2].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.fruit()).toBe('mango');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent).toContain('Mango');
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [
        LkSelect,
        LkSelectTrigger,
        LkSelectValue,
        LkSelectContent,
        LkSelectItem,
        ReactiveFormsModule,
        FormField,
      ],
      template: `
        <lk-select [formControl]="ctrl" class="rc">
          <button lkSelectTrigger><lk-select-value /></button>
          <lk-select-content>
            <lk-select-item value="one">One</lk-select-item>
          </lk-select-content>
        </lk-select>
        <lk-select [formField]="sf.choice" class="sf">
          <button lkSelectTrigger><lk-select-value /></button>
          <lk-select-content>
            <lk-select-item value="alpha">Alpha</lk-select-item>
          </lk-select-content>
        </lk-select>
      `,
    })
    class Host {
      readonly ctrl = new FormControl<string | null>('one');
      readonly model = signal<{ choice: string | null }>({ choice: 'alpha' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    expect(fixture.componentInstance.ctrl.value).toBe('one');
    expect(fixture.componentInstance.model().choice).toBe('alpha');
  });
});
