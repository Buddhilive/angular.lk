import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkTrace, LkTraceContent, LkTraceStep, LkTraceTrigger } from './trace';

describe('LkTrace', () => {
  it('renders trace status, trigger, and nested trace steps', async () => {
    @Component({
      imports: [LkTrace, LkTraceTrigger, LkTraceContent, LkTraceStep],
      template: `
        <lk-trace [(open)]="open" status="running">
          <lk-trace-trigger status="running" duration="120ms">Execution Trace</lk-trace-trigger>
          <lk-trace-content>
            <lk-trace-step label="Fetch schema" status="complete" meta="35ms" />
            <lk-trace-step label="Generate SQL" status="running" />
          </lk-trace-content>
        </lk-trace>
      `,
    })
    class Host {
      readonly open = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-slot="trace"]')?.getAttribute('data-status')).toBe('running');
    expect(root.querySelectorAll('[data-slot="trace-step"]').length).toBe(2);
    expect(root.textContent).toContain('Fetch schema');
  });
});
