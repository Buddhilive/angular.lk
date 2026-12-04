import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkRadioGroup, LkRadioGroupItem } from './radio-group';

describe('LkRadioGroup', () => {
  it('selects radio items and skips disabled items', async () => {
    @Component({
      imports: [LkRadioGroup, LkRadioGroupItem],
      template: `
        <lk-radio-group [(value)]="selected">
          <lk-radio-group-item value="a" />
          <lk-radio-group-item value="b" [disabled]="true" />
          <lk-radio-group-item value="c" />
        </lk-radio-group>
      `,
    })
    class Host {
      readonly selected = signal<string | null>('a');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('lk-radio-group') as HTMLElement;
    expect(group.getAttribute('role')).toBe('radiogroup');

    const radios = Array.from(
      fixture.nativeElement.querySelectorAll('input[type="radio"]'),
    ) as HTMLInputElement[];

    expect(radios[0].checked).toBe(true);
    expect(radios[1].disabled).toBe(true);

    radios[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBe('c');
    expect(radios[2].checked).toBe(true);
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkRadioGroup, LkRadioGroupItem, ReactiveFormsModule, FormField],
      template: `
        <lk-radio-group [formControl]="ctrl" class="rc">
          <lk-radio-group-item value="one" />
          <lk-radio-group-item value="two" />
        </lk-radio-group>
        <lk-radio-group [formField]="sf.plan" class="sf">
          <lk-radio-group-item value="free" />
          <lk-radio-group-item value="pro" />
        </lk-radio-group>
      `,
    })
    class Host {
      readonly ctrl = new FormControl('one');
      readonly model = signal({ plan: 'free' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcRadios = fixture.nativeElement.querySelectorAll('.rc input[type="radio"]');
    (rcRadios[1] as HTMLInputElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe('two');

    const sfRadios = fixture.nativeElement.querySelectorAll('.sf input[type="radio"]');
    (sfRadios[1] as HTMLInputElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().plan).toBe('pro');
  });
});
