import { Component } from '@angular/core';
import { LkTextarea } from 'lk';

@Component({
  selector: 'app-textarea-disabled',
  imports: [LkTextarea],
  template: `<textarea lkTextarea placeholder="Type your message here." disabled aria-label="Disabled message"></textarea>`,
})
export class TextareaDisabledComponent {}
