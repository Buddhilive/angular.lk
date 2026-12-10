import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSuggestion, LkSuggestions } from './suggestion';

describe('LkSuggestion', () => {
  it('emits clicked suggestion string', async () => {
    @Component({
      imports: [LkSuggestions, LkSuggestion],
      template: `
        <lk-suggestions>
          <button lkSuggestion="Explain signals" (suggestionClick)="picked = $event">
            Explain signals
          </button>
        </lk-suggestions>
      `,
    })
    class Host {
      picked = '';
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('[data-slot="suggestions"]') as HTMLElement;
    const btn = fixture.nativeElement.querySelector('[data-slot="suggestion"]') as HTMLButtonElement;
    expect(group.className).toContain('scroll-fade-x');
    expect(group.className).toContain('overscroll-x-contain');
    expect(btn.textContent?.trim()).toBe('Explain signals');
    btn.click();
    expect(fixture.componentInstance.picked).toBe('Explain signals');
  });
});
