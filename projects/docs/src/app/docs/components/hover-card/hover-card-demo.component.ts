import { Component } from '@angular/core';
import { LkButton, LkHoverCard, LkHoverCardContent, LkHoverCardTrigger } from 'lk';

@Component({
  selector: 'app-hover-card-demo',
  imports: [LkButton, LkHoverCard, LkHoverCardTrigger, LkHoverCardContent],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-hover-card [openDelay]="200" [closeDelay]="200">
        <button lkButton variant="link" type="button" lkHoverCardTrigger>@angular</button>
        <lk-hover-card-content>
          <div class="space-y-1">
            <h4 class="text-sm font-semibold">@angular</h4>
            <p class="text-sm text-muted-foreground">
              The web development framework for building the future.
            </p>
          </div>
        </lk-hover-card-content>
      </lk-hover-card>
    </div>
  `,
})
export class HoverCardDemoComponent {}
