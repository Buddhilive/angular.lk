import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkToggleGroup, LkToggleGroupItem } from './toggle-group';

describe('LkToggleGroup', () => {
  it('supports single and multiple selection modes and roving tabindex', async () => {
    @Component({
      imports: [LkToggleGroup, LkToggleGroupItem],
      template: `
        <lk-toggle-group type="multiple" [(value)]="formats">
          <button lkToggleGroupItem value="bold">B</button>
          <button lkToggleGroupItem value="italic" [disabled]="true">I</button>
          <button lkToggleGroupItem value="underline">U</button>
        </lk-toggle-group>
      `,
    })
    class Host {
      readonly formats = signal<string[]>(['bold']);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const items = Array.from(
      fixture.nativeElement.querySelectorAll('button[lkToggleGroupItem]'),
    ) as HTMLButtonElement[];

    expect(items[0].getAttribute('aria-pressed')).toBe('true');
    expect(items[0].tabIndex).toBe(0);
    expect(items[2].tabIndex).toBe(-1);

    items[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(items[2].tabIndex).toBe(0);

    items[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.formats()).toEqual(['bold', 'underline']);
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkToggleGroup, LkToggleGroupItem, ReactiveFormsModule, FormField],
      template: `
        <lk-toggle-group type="single" [formControl]="ctrl" class="rc">
          <button lkToggleGroupItem value="left">Left</button>
          <button lkToggleGroupItem value="right">Right</button>
        </lk-toggle-group>
        <lk-toggle-group type="single" [formField]="sf.align" class="sf">
          <button lkToggleGroupItem value="start">Start</button>
          <button lkToggleGroupItem value="end">End</button>
        </lk-toggle-group>
      `,
    })
    class Host {
      readonly ctrl = new FormControl<string | null>('left');
      readonly model = signal<{ align: string | null }>({ align: 'start' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcBtns = fixture.nativeElement.querySelectorAll('.rc button');
    (rcBtns[1] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe('right');

    const sfBtns = fixture.nativeElement.querySelectorAll('.sf button');
    (sfBtns[1] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().align).toBe('end');
  });
});
