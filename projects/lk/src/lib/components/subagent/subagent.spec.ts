import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSubagent, LkSubagentContent, LkSubagentTrigger } from './subagent';

describe('LkSubagent', () => {
  it('renders subagent delegation trigger and nested execution details', async () => {
    @Component({
      imports: [LkSubagent, LkSubagentTrigger, LkSubagentContent],
      template: `
        <lk-subagent [open]="true" status="complete">
          <lk-subagent-trigger name="Research Agent" modelName="gemini-2.5-flash" status="complete" duration="1.2s" />
          <lk-subagent-content>Collected 3 design tokens</lk-subagent-content>
        </lk-subagent>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Research Agent');
    expect(root.textContent).toContain('1.2s');
    expect(root.textContent).toContain('Collected 3 design tokens');
  });
});
