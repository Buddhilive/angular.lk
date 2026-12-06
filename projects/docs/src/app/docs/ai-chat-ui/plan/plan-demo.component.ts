import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkPlan,
  LkPlanAction,
  LkPlanContent,
  LkPlanDescription,
  LkPlanFooter,
  LkPlanHeader,
  LkPlanTitle,
  LkPlanTrigger,
} from 'lk';

@Component({
  selector: 'app-plan-demo',
  imports: [
    LkButton,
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
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-2">
        <button lkButton size="sm" variant="outline" (click)="streaming.set(!streaming())">
          {{ streaming() ? 'Mark plan ready' : 'Stream plan' }}
        </button>
      </div>
      <lk-plan [isStreaming]="streaming()" [(open)]="open">
        <lk-plan-header>
          <div>
            <lk-plan-title>Migrate Workspace to Angular 22</lk-plan-title>
            <lk-plan-description>4 scoped milestones with automated verification</lk-plan-description>
          </div>
          <lk-plan-action>
            <lk-plan-trigger />
          </lk-plan-action>
        </lk-plan-header>
        <lk-plan-content>
          <ol class="list-decimal space-y-1.5 pl-4 text-sm text-muted-foreground">
            <li>Audit existing control-value accessors and convert to signal models.</li>
            <li>Introduce Shiki + Marked async rendering with JS regex engine.</li>
            <li>Add NgDoc interactive examples and Vitest coverage.</li>
          </ol>
        </lk-plan-content>
        <lk-plan-footer>
          <span class="text-xs text-muted-foreground">
            {{ streaming() ? 'Drafting plan...' : 'Ready for approval' }}
          </span>
        </lk-plan-footer>
      </lk-plan>
    </div>
  `,
})
export class PlanDemoComponent {
  readonly streaming = signal(false);
  readonly open = signal(true);
}
