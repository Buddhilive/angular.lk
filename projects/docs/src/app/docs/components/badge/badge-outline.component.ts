import { Component } from '@angular/core';
import { LkBadge } from 'lk';

@Component({
  selector: 'app-badge-outline',
  imports: [LkBadge],
  template: `<lk-badge variant="outline">Outline</lk-badge>`,
})
export class BadgeOutlineComponent {}
