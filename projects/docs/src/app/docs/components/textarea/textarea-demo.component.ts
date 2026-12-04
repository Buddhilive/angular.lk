import { Component } from '@angular/core';
import { LkLabel, LkTextarea } from 'lk';

@Component({
  selector: 'app-textarea-demo',
  imports: [LkTextarea, LkLabel],
  template: `
    <div class="grid max-w-md gap-3 rounded-lg border border-border bg-card p-6">
      <label lkLabel for="demo-bio">Bio</label>
      <textarea lkTextarea id="demo-bio" [autoResize]="true" placeholder="Tell us about yourself..."></textarea>
    </div>
  `,
})
export class TextareaDemoComponent {}
