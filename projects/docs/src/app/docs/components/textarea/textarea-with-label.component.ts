import { Component } from '@angular/core';
import { LkLabel, LkTextarea } from 'lk';

@Component({
  selector: 'app-textarea-with-label',
  imports: [LkLabel, LkTextarea],
  template: `
    <div class="grid w-full gap-3">
      <label lkLabel for="textarea-label-message">Your message</label>
      <textarea lkTextarea id="textarea-label-message" placeholder="Type your message here."></textarea>
    </div>
  `,
})
export class TextareaWithLabelComponent {}
