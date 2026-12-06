import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkShimmer } from './shimmer';

describe('LkShimmer', () => {
  it('renders shimmer text with custom animation duration', async () => {
    @Component({
      imports: [LkShimmer],
      template: `<lk-shimmer [duration]="duration()">Thinking...</lk-shimmer>`,
    })
    class Host {
      readonly duration = signal(1.5);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('[data-slot="shimmer"]') as HTMLElement;
    expect(el.textContent?.trim()).toBe('Thinking...');
    expect(el.className).toContain('shimmer');
    expect(el.style.animationDuration).toBe('1.5s');
  });
});
