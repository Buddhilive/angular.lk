import { Component } from '@angular/core';
import {
  LkButton,
  LkCard,
  LkCardAction,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
} from 'lk';

@Component({
  selector: 'app-card-demo',
  imports: [
    LkButton,
    LkCard,
    LkCardHeader,
    LkCardTitle,
    LkCardDescription,
    LkCardAction,
    LkCardContent,
    LkCardFooter,
  ],
  template: `
    <lk-card class="w-full max-w-sm">
      <lk-card-header>
        <lk-card-title>Release 2.4</lk-card-title>
        <lk-card-description>Deployment summary for production</lk-card-description>
        <lk-card-action>
          <button lkButton variant="outline" size="sm">Inspect</button>
        </lk-card-action>
      </lk-card-header>
      <lk-card-content>
        <p class="text-sm text-muted-foreground">
          All build checks and accessibility gates passed before rollout.
        </p>
      </lk-card-content>
      <lk-card-footer class="justify-end gap-2">
        <button lkButton variant="ghost" size="sm">Dismiss</button>
        <button lkButton size="sm">Approve</button>
      </lk-card-footer>
    </lk-card>
  `,
})
export class CardDemoComponent {}
