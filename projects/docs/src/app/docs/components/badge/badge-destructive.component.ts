import { Component } from '@angular/core';
import { LkBadge } from 'lk';

@Component({
  selector: 'app-badge-destructive',
  imports: [LkBadge],
  template: `<lk-badge variant="destructive">Destructive</lk-badge>`,
})
export class BadgeDestructiveComponent {}
