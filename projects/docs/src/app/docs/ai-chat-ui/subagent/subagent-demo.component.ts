import { Component } from '@angular/core';
import { LkSubagent, LkSubagentContent, LkSubagentTrigger } from 'lk';

@Component({
  selector: 'app-subagent-demo',
  imports: [LkSubagent, LkSubagentTrigger, LkSubagentContent],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-subagent [open]="true" status="complete">
        <lk-subagent-trigger
          name="Design Audit Subagent"
          modelName="gemini-2.5-flash"
          status="complete"
          duration="1.4s"
        />
        <lk-subagent-content>
          <p class="text-sm text-muted-foreground">
            Audited 42 AI elements against WCAG 2.2 AA contrast tokens and verified keyboard
            focus indicators across interactive triggers.
          </p>
        </lk-subagent-content>
      </lk-subagent>
    </div>
  `,
})
export class SubagentDemoComponent {}
