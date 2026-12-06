import { Component } from '@angular/core';
import {
  LkAgent,
  LkAgentContent,
  LkAgentHeader,
  LkAgentInstructions,
  LkAgentOutput,
  LkAgentTool,
  LkAgentTools,
} from 'lk';

@Component({
  selector: 'app-agent-demo',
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
    <div class="w-full max-w-xl">
      <lk-agent>
        <lk-agent-header name="Code Reviewer" modelName="gemini-2.5-pro" />
        <lk-agent-content>
          <lk-agent-instructions>
            Inspect pull requests for Angular signal best practices, accessibility contrast,
            and missing unit test coverage before approving.
          </lk-agent-instructions>
          <lk-agent-tools>
            <lk-agent-tool
              name="read_diff"
              description="Load unified git diff for a changed file"
              [schema]="{ type: 'object', properties: { path: { type: 'string' } }, required: ['path'] }"
              [open]="true"
            />
            <lk-agent-tool
              name="run_vitest"
              description="Execute targeted Vitest unit tests"
              [schema]="{ type: 'object', properties: { filter: { type: 'string' } } }"
            />
          </lk-agent-tools>
          <lk-agent-output schema="interface ReviewVerdict { approved: boolean; comments: string[] }" />
        </lk-agent-content>
      </lk-agent>
    </div>
  `,
})
export class AgentDemoComponent {}
