import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { vi } from 'vitest';
import {
  LkCombobox,
  LkComboboxContent,
  LkComboboxEmpty,
  LkComboboxGroup,
  LkComboboxInput,
  LkComboboxItem,
  LkComboboxList,
  type ComboboxValue,
} from './combobox';

describe('LkCombobox', () => {
  it('filters options, skips disabled items on keyboard nav, and selects/clears values', async () => {
    @Component({
      imports: [
        LkCombobox,
        LkComboboxInput,
        LkComboboxContent,
        LkComboboxList,
        LkComboboxGroup,
        LkComboboxItem,
        LkComboboxEmpty,
      ],
      template: `
        <lk-combobox [(value)]="selected" [multiple]="multiple()">
          <lk-combobox-input placeholder="Select framework..." [showClear]="true" />
          <lk-combobox-content>
            <lk-combobox-list>
              <lk-combobox-empty>No frameworks found.</lk-combobox-empty>
              <lk-combobox-group label="Web">
                <lk-combobox-item value="angular">Angular</lk-combobox-item>
                <lk-combobox-item value="disabled-fw" [disabled]="true">Legacy</lk-combobox-item>
                <lk-combobox-item value="svelte">Svelte</lk-combobox-item>
              </lk-combobox-group>
            </lk-combobox-list>
          </lk-combobox-content>
        </lk-combobox>
      `,
    })
    class Host {
      readonly selected = signal<ComboboxValue>(null);
      readonly multiple = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector(
      'input[data-slot="combobox-input"]',
    ) as HTMLInputElement;
    const focusSpy = vi.spyOn(input, 'focus');

    // Focus opens overlay
    input.dispatchEvent(new FocusEvent('focus'));
    await fixture.whenStable();
    expect(input.getAttribute('aria-expanded')).toBe('true');

    // ArrowDown skips disabled item -> highlights 'svelte', Enter selects it
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();

    expect(fixture.componentInstance.selected()).toBe('svelte');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(focusSpy).toHaveBeenCalled();

    // Reopening shows all options rather than filtering by the selected label
    const triggerBtn = fixture.nativeElement.querySelector('[data-slot="combobox-trigger"]') as HTMLButtonElement;
    triggerBtn.click();
    await fixture.whenStable();
    const reopenedItems = Array.from(document.querySelectorAll('[data-slot="combobox-item"]')) as HTMLElement[];
    expect(reopenedItems.filter((el) => !el.hidden).length).toBe(3);

    // Clear button resets value
    const clearBtn = fixture.nativeElement.querySelector(
      '[data-slot="combobox-clear"]',
    ) as HTMLButtonElement;
    clearBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBeNull();

    // Filtering to non-matching query shows empty state
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const empty = document.querySelector('[data-slot="combobox-empty"]') as HTMLElement;
    expect(empty.hidden).toBe(false);

    // Escape closes overlay and restores focus
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('works with Reactive Forms and Signal Forms in multi-select mode', async () => {
    @Component({
      imports: [
        LkCombobox,
        LkComboboxInput,
        LkComboboxContent,
        LkComboboxList,
        LkComboboxItem,
        ReactiveFormsModule,
        FormField,
      ],
      template: `
        <lk-combobox [formControl]="ctrl" [multiple]="true">
          <lk-combobox-input />
          <lk-combobox-content>
            <lk-combobox-list>
              <lk-combobox-item value="a">Alpha</lk-combobox-item>
              <lk-combobox-item value="b">Beta</lk-combobox-item>
            </lk-combobox-list>
          </lk-combobox-content>
        </lk-combobox>
        <lk-combobox [formField]="sf.tags" [multiple]="true">
          <lk-combobox-input />
          <lk-combobox-content>
            <lk-combobox-list>
              <lk-combobox-item value="x">X-Ray</lk-combobox-item>
            </lk-combobox-list>
          </lk-combobox-content>
        </lk-combobox>
      `,
    })
    class Host {
      readonly ctrl = new FormControl<ComboboxValue>(['a']);
      readonly model = signal<{ tags: ComboboxValue }>(({ tags: [] }));
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const inputs = Array.from(
      fixture.nativeElement.querySelectorAll('input[data-slot="combobox-input"]'),
    ) as HTMLInputElement[];

    inputs[0].dispatchEvent(new FocusEvent('focus'));
    await fixture.whenStable();
    const items = Array.from(document.querySelectorAll('[data-slot="combobox-item"]')) as HTMLElement[];
    items[1].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.ctrl.value).toEqual(['a', 'b']);

    // Close first overlay before opening second
    inputs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    inputs[1].dispatchEvent(new FocusEvent('focus'));
    await fixture.whenStable();
    const sfItems = Array.from(document.querySelectorAll('[data-slot="combobox-item"]')) as HTMLElement[];
    sfItems[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().tags).toEqual(['x']);
  });
});
