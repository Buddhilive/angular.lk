import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { LkButton, LkFormDescription, LkFormField, LkFormLabel, LkFormMessage, LkInput } from 'lk';

@Component({
  selector: 'app-form-demo',
  imports: [
    FormField,
    LkButton,
    LkFormDescription,
    LkFormField,
    LkFormLabel,
    LkFormMessage,
    LkInput,
  ],
  template: `
    <form class="grid max-w-sm gap-4 rounded-lg border border-border bg-card p-6" (submit)="$event.preventDefault()">
      <lk-form-field [signalField]="sf.email">
        <label lkFormLabel>Work Email</label>
        <input lkInput type="email" placeholder="ada@analytical.io" [formField]="sf.email" />
        <p lkFormDescription>We only send release notifications.</p>
        <p lkFormMessage></p>
      </lk-form-field>
      <button lkButton type="submit">Subscribe</button>
    </form>
  `,
})
export class FormDemoComponent {
  readonly model = signal({ email: '' });
  readonly sf = form(this.model, (p) => {
    required(p.email, { message: 'Email is required.' });
    email(p.email, { message: 'Enter a valid email address.' });
  });
}
