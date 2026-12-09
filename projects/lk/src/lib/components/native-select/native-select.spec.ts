import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import {
  LkNativeSelect,
  LkNativeSelectOptGroup,
  LkNativeSelectOption,
  LkNativeSelectWrapper,
} from './native-select';

describe('LkNativeSelect', () => {
  it('applies size, data-slot, aria-invalid, and supports optgroups', async () => {
    @Component({
      imports: [
        LkNativeSelectWrapper,
        LkNativeSelect,
        LkNativeSelectOption,
        LkNativeSelectOptGroup,
      ],
      template: `
        <lk-native-select-wrapper>
          <select lkNativeSelect size="sm" [invalid]="true">
            <optgroup lkNativeSelectOptGroup label="Fruits">
              <option lkNativeSelectOption value="apple">Apple</option>
            </optgroup>
          </select>
        </lk-native-select-wrapper>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const wrapper = fixture.nativeElement.querySelector(
      '[data-slot="native-select-wrapper"]',
    ) as HTMLElement;
    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    expect(wrapper.className).toContain('block');
    expect(select.getAttribute('data-slot')).toBe('native-select');
    expect(select.getAttribute('data-size')).toBe('sm');
    expect(select.getAttribute('aria-invalid')).toBe('true');
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkNativeSelect, ReactiveFormsModule, FormField],
      template: `
        <select lkNativeSelect [formControl]="ctrl" class="rc">
          <option value="a">A</option>
          <option value="b">B</option>
        </select>
        <select lkNativeSelect [formField]="sf.fruit" class="sf">
          <option value="apple">Apple</option>
          <option value="pear">Pear</option>
        </select>
      `,
    })
    class Host {
      readonly ctrl = new FormControl('a');
      readonly model = signal({ fruit: 'apple' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcSelect = fixture.nativeElement.querySelector('select.rc') as HTMLSelectElement;
    rcSelect.value = 'b';
    rcSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe('b');

    const sfSelect = fixture.nativeElement.querySelector('select.sf') as HTMLSelectElement;
    sfSelect.value = 'pear';
    sfSelect.dispatchEvent(new Event('input'));
    sfSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.model().fruit).toBe('pear');
  });
});
