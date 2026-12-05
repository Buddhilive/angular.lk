import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAspectRatio } from './aspect-ratio';

describe('LkAspectRatio', () => {
  it('applies CSS aspect-ratio and falls back to 1 for invalid ratios', async () => {
    @Component({
      imports: [LkAspectRatio],
      template: `<lk-aspect-ratio [ratio]="ratio()"><div>Media</div></lk-aspect-ratio>`,
    })
    class TestHost {
      readonly ratio = signal<number>(16 / 9);
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-aspect-ratio') as HTMLElement;
    expect(el.getAttribute('data-slot')).toBe('aspect-ratio');
    expect(Number.parseFloat(el.style.getPropertyValue('aspect-ratio'))).toBeCloseTo(16 / 9, 2);

    for (const invalid of [0, -2, Number.NaN]) {
      fixture.componentInstance.ratio.set(invalid);
      await fixture.whenStable();
      expect(Number.parseFloat(el.style.getPropertyValue('aspect-ratio'))).toBe(1);
    }
  });
});
