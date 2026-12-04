import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkSlider } from './slider';

describe('LkSlider', () => {
  it('supports single and multi-thumb range values and keyboard stepping without crossover', async () => {
    @Component({
      imports: [LkSlider],
      template: `<lk-slider [(value)]="range" [minValue]="0" [maxValue]="100" [step]="5" [minStepsBetweenThumbs]="1" />`,
    })
    class Host {
      readonly range = signal<number[]>([25, 30]);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const thumbs = Array.from(
      fixture.nativeElement.querySelectorAll('[role="slider"]'),
    ) as HTMLElement[];
    expect(thumbs.length).toBe(2);

    // Try moving first thumb past second thumb (should be blocked at 30 - 5 = 25)
    thumbs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.range()).toEqual([25, 30]);

    // Move second thumb up by 5
    thumbs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.range()).toEqual([25, 35]);

    // Home / End keys
    thumbs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    thumbs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.range()).toEqual([0, 100]);
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkSlider, ReactiveFormsModule, FormField],
      template: `
        <lk-slider [formControl]="ctrl" class="rc" />
        <lk-slider [formField]="sf.volume" class="sf" />
      `,
    })
    class Host {
      readonly ctrl = new FormControl<number[]>([40]);
      readonly model = signal<{ volume: number[] }>({ volume: [60] });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcThumb = fixture.nativeElement.querySelector('.rc [role="slider"]') as HTMLElement;
    rcThumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toEqual([41]);

    const sfThumb = fixture.nativeElement.querySelector('.sf [role="slider"]') as HTMLElement;
    sfThumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.model().volume).toEqual([59]);
  });
});
