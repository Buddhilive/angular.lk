import { Component } from '@angular/core';
import { LkInput, LkLabel } from 'lk';

@Component({
  selector: 'app-input-with-text',
  imports: [LkInput, LkLabel],
  template: `
    <div class="grid w-full max-w-sm items-center gap-3">
      <label lkLabel for="input-text-email">Email</label>
      <input lkInput type="email" id="input-text-email" placeholder="Email" />
      <p class="text-sm text-muted-foreground">Enter your email address.</p>
    </div>
  `,
})
export class InputWithTextComponent {}
