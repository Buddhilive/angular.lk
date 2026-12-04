import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkKbd, LkKbdGroup } from './kbd';

describe('LkKbd & LkKbdGroup', () => {
  it('renders native <kbd> elements inside lk-kbd-group with data-slot attributes', async () => {
    @Component({
      imports: [LkKbd, LkKbdGroup],
      template: `
        <lk-kbd-group class="gap-2">
          <kbd lkKbd>⌘</kbd>
          <kbd lkKbd class="px-2">K</kbd>
        </lk-kbd-group>
      `,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('lk-kbd-group') as HTMLElement;
    const kbds = fixture.nativeElement.querySelectorAll('kbd[lkKbd]') as NodeListOf<HTMLElement>;

    expect(group.getAttribute('data-slot')).toBe('kbd-group');
    expect(group.className).toContain('gap-2');
    expect(kbds.length).toBe(2);
    expect(kbds[0].getAttribute('data-slot')).toBe('kbd');
    expect(kbds[1].className).toContain('px-2');
  });
});
