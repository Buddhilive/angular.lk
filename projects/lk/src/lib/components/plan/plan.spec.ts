import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkPlan,
  LkPlanAction,
  LkPlanContent,
  LkPlanDescription,
  LkPlanFooter,
  LkPlanHeader,
  LkPlanTitle,
  LkPlanTrigger,
} from './plan';

describe('LkPlan', () => {
  it('renders collapsible plan card with streaming state', async () => {
    @Component({
      imports: [
        LkPlan,
        LkPlanHeader,
        LkPlanTitle,
        LkPlanDescription,
        LkPlanAction,
        LkPlanTrigger,
        LkPlanContent,
        LkPlanFooter,
      ],
      template: `
        <lk-plan [isStreaming]="streaming()" [(open)]="open">
          <lk-plan-header>
            <div>
              <lk-plan-title>Migration Plan</lk-plan-title>
              <lk-plan-description>Upgrade workspace packages</lk-plan-description>
            </div>
            <lk-plan-action>
              <lk-plan-trigger />
            </lk-plan-action>
          </lk-plan-header>
          <lk-plan-content>Step 1: Audit dependencies</lk-plan-content>
          <lk-plan-footer>Ready to execute</lk-plan-footer>
        </lk-plan>
      `,
    })
    class Host {
      readonly streaming = signal(true);
      readonly open = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-slot="plan"]')?.getAttribute('data-streaming')).toBe('true');
    expect(root.textContent).toContain('Migration Plan');
    expect(root.textContent).toContain('Step 1: Audit dependencies');
  });
});
