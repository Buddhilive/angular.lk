import { Component } from '@angular/core';
import { LkLabel } from 'lk';

@Component({
  selector: 'app-label-demo',
  imports: [LkLabel],
  template: `
    <div class="grid max-w-sm gap-2 rounded-lg border border-border bg-card p-6">
      <label lkLabel for="demo-email">Email address</label>
      <input
        id="demo-email"
        type="email"
        placeholder="name@example.com"
        class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-2 outline-transparent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
      />
    </div>
  `,
})
export class LabelDemoComponent {}
