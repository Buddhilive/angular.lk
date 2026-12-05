import { Component } from '@angular/core';
import { LkButton, LkInput } from 'lk';

@Component({
  selector: 'app-input-with-button',
  imports: [LkButton, LkInput],
  template: `
    <form class="flex w-full max-w-sm items-center gap-2" (submit)="$event.preventDefault()">
      <input lkInput type="email" placeholder="Email" aria-label="Email address" />
      <button lkButton type="submit" variant="outline">Subscribe</button>
    </form>
  `,
})
export class InputWithButtonComponent {}
