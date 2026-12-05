import { Component } from '@angular/core';
import { LkLabel, LkTextarea } from 'lk';

@Component({
  selector: 'app-textarea-with-text',
  imports: [LkLabel, LkTextarea],
  template: `
    <div class="grid w-full gap-3">
      <label lkLabel for="textarea-text-message">Your Message</label>
      <textarea lkTextarea id="textarea-text-message" placeholder="Type your message here."></textarea>
      <p class="text-sm text-muted-foreground">
        Your message will be copied to the support team.
      </p>
    </div>
  `,
})
export class TextareaWithTextComponent {}
