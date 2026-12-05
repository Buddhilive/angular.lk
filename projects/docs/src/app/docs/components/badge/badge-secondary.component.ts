import { Component } from '@angular/core';
import { LkBadge } from 'lk';

@Component({
  selector: 'app-badge-secondary',
  imports: [LkBadge],
  template: `<lk-badge variant="secondary">Secondary</lk-badge>`,
})
export class BadgeSecondaryComponent {}
