import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkAgent,
  LkAgentContent,
  LkAgentHeader,
  LkAgentInstructions,
  LkAgentOutput,
  LkAgentTool,
  LkAgentTools,
} from './agent';

describe('LkAgent', () => {
  it('renders agent identity, instructions, collapsible tool schemas, and output schema', async () => {
    @Component({
      imports: [
        LkAgent,
        LkAgentHeader,
        LkAgentContent,
        LkAgentInstructions,
        LkAgentTools,
        LkAgentTool,
        LkAgentOutput,
      ],
      template: `
        <lk-agent>
          <lk-agent-header name="Code Reviewer" modelName="gemini-2.5-pro" />
          <lk-agent-content>
            <lk-agent-instructions>Review pull requests carefully.</lk-agent-instructions>
            <lk-agent-tools>
              <lk-agent-tool name="get_diff" description="Fetch git diff" [schema]="{ type: 'object' }" [open]="true" />
            </lk-agent-tools>
            <lk-agent-output schema="interface Review { ok: boolean }" />
          </lk-agent-content>
        </lk-agent>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Code Reviewer');
    expect(root.textContent).toContain('gemini-2.5-pro');
    expect(root.textContent).toContain('get_diff');
    expect(root.textContent).toContain('interface Review');
  });
});
