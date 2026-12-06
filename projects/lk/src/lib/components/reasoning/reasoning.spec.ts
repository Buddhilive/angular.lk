import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkReasoning, LkReasoningContent, LkReasoningTrigger } from './reasoning';

describe('LkReasoning', () => {
  it('shows streaming label and reasoning duration with collapsible content', async () => {
    @Component({
      imports: [LkReasoning, LkReasoningTrigger, LkReasoningContent],
      template: `
        <lk-reasoning [isStreaming]="streaming()" [duration]="duration()" [(open)]="open">
          <lk-reasoning-trigger />
          <lk-reasoning-content [content]="'Checking **edge** cases'" />
        </lk-reasoning>
      `,
    })
    class Host {
      readonly streaming = signal(true);
      readonly duration = signal<number | undefined>(undefined);
      readonly open = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Thinking');

    fixture.componentInstance.streaming.set(false);
    fixture.componentInstance.duration.set(4);
    await fixture.whenStable();

    expect(root.textContent).toContain('Thought for 4 seconds');
    expect(root.textContent).toContain('edge');
  });

  it('respects [open]="false" and [defaultOpen]="false" initial states', async () => {
    @Component({
      imports: [LkReasoning, LkReasoningTrigger, LkReasoningContent],
      template: `
        <lk-reasoning class="r1" [open]="false">
          <lk-reasoning-trigger />
          <lk-reasoning-content content="Hidden initially" />
        </lk-reasoning>
        <lk-reasoning class="r2" [defaultOpen]="false">
          <lk-reasoning-trigger />
          <lk-reasoning-content content="Hidden defaultOpen" />
        </lk-reasoning>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const r1 = fixture.nativeElement.querySelector('lk-reasoning.r1') as HTMLElement;
    const r2 = fixture.nativeElement.querySelector('lk-reasoning.r2') as HTMLElement;
    expect(r1.getAttribute('data-state')).toBe('closed');
    expect(r2.getAttribute('data-state')).toBe('closed');
  });
});
