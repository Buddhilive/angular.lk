import { Component, signal } from '@angular/core';
import { LucideTextAlignCenter, LucideTextAlignEnd, LucideTextAlignStart } from '@lucide/angular';
import { LkIcon, LkToggleGroup, LkToggleGroupItem } from 'lk';

@Component({
  selector: 'app-toggle-group-demo',
  imports: [LkToggleGroup, LkToggleGroupItem, LkIcon],
  template: `
    <div class="space-y-3 rounded-lg border border-border bg-card p-6">
      <lk-toggle-group type="single" variant="outline" [(value)]="align">
        <button lkToggleGroupItem value="left" aria-label="Align left">
          <lk-icon [icon]="leftIcon" size="sm" />
        </button>
        <button lkToggleGroupItem value="center" aria-label="Align center">
          <lk-icon [icon]="centerIcon" size="sm" />
        </button>
        <button lkToggleGroupItem value="right" aria-label="Align right">
          <lk-icon [icon]="rightIcon" size="sm" />
        </button>
      </lk-toggle-group>
      <p class="text-xs text-muted-foreground">Alignment: {{ align() || '(none)' }}</p>
    </div>
  `,
})
export class ToggleGroupDemoComponent {
  protected readonly leftIcon = LucideTextAlignStart;
  protected readonly centerIcon = LucideTextAlignCenter;
  protected readonly rightIcon = LucideTextAlignEnd;
  readonly align = signal<string | null>('left');
}
