import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectDirection, LkDirection, type TextDirection } from './direction';

describe('LkDirection', () => {
  @Component({
    selector: 'test-dir-consumer',
    template: `<span>{{ dir() }}</span>`,
  })
  class DirConsumer {
    readonly dir = injectDirection();
  }

  it('defaults to "ltr" when no ancestor [lkDirection] is present', async () => {
    @Component({
      imports: [DirConsumer],
      template: `<test-dir-consumer />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent.trim()).toBe('ltr');
  });

  it('provides hierarchical dir attribute and reactive signal overrides without leaking', async () => {
    @Component({
      imports: [LkDirection, DirConsumer],
      template: `
        <div [lkDirection]="outer()">
          <test-dir-consumer class="outer" />
          <section [lkDirection]="'ltr'">
            <test-dir-consumer class="inner" />
          </section>
        </div>
      `,
    })
    class TestHost {
      readonly outer = signal<TextDirection>('rtl');
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const outerEl = fixture.nativeElement.querySelector('div[dir]') as HTMLElement;
    const innerEl = fixture.nativeElement.querySelector('section[dir]') as HTMLElement;
    const outerText = fixture.nativeElement.querySelector('.outer') as HTMLElement;
    const innerText = fixture.nativeElement.querySelector('.inner') as HTMLElement;

    expect(outerEl.getAttribute('dir')).toBe('rtl');
    expect(outerText.textContent?.trim()).toBe('rtl');
    expect(innerEl.getAttribute('dir')).toBe('ltr');
    expect(innerText.textContent?.trim()).toBe('ltr');

    fixture.componentInstance.outer.set('ltr');
    await fixture.whenStable();
    expect(outerEl.getAttribute('dir')).toBe('ltr');
    expect(outerText.textContent?.trim()).toBe('ltr');
  });
});
