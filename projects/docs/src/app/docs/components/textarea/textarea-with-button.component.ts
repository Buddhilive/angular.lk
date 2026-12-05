import { Component } from '@angular/core';
import { LkButton, LkTextarea } from 'lk';

@Component({
  selector: 'app-textarea-with-button',
  imports: [LkButton, LkTextarea],
  template: `
    <div class="grid w-full gap-2">
      <textarea lkTextarea placeholder="Type your message here." aria-label="Your message"></textarea>
      <button lkButton type="button">Send message</button>
    </div>
  `,
})
export class TextareaWithButtonComponent {}
