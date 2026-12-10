import { Component } from '@angular/core';
import { LucideGitBranch } from '@lucide/angular';
import { LkButton, LkIcon } from 'lk';

@Component({
  selector: 'app-button-with-icon',
  imports: [LkButton, LkIcon],
  template: `
    <button lkButton type="button" variant="outline" size="sm">
      <lk-icon [icon]="gitBranchIcon" size="sm" />
      New Branch
    </button>
  `,
})
export class ButtonWithIconComponent {
  protected readonly gitBranchIcon = LucideGitBranch;
}
