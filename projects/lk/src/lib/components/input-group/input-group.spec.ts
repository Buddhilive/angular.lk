import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkInputGroupText,
} from './input-group';

describe('LkInputGroup', () => {
  it('renders addons and focuses the inner input when clicking a non-button addon', async () => {
    @Component({
      imports: [
        LkInputGroup,
        LkInputGroupAddon,
        LkInputGroupButton,
        LkInputGroupText,
        LkInputGroupInput,
      ],
      template: `
        <lk-input-group>
          <lk-input-group-addon align="inline-start">
            <span lkInputGroupText>$</span>
          </lk-input-group-addon>
          <input lkInputGroupInput type="text" />
          <lk-input-group-addon align="inline-end">
            <button lkInputGroupButton type="button">Clear</button>
          </lk-input-group-addon>
        </lk-input-group>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const startAddon = fixture.nativeElement.querySelector(
      '[data-align="inline-start"]',
    ) as HTMLElement;
    const focusSpy = vi.spyOn(input, 'focus');

    startAddon.click();
    expect(focusSpy).toHaveBeenCalledTimes(1);
  });
});
