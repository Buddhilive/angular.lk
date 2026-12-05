import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-signup-01',
  imports: [
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardHeader,
    LkCardTitle,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div class="w-full max-w-sm">
        <lk-card>
          <lk-card-header>
            <lk-card-title>
              <h1 class="text-lg font-semibold leading-none tracking-tight">Create an account</h1>
            </lk-card-title>
            <lk-card-description>
              Enter your information below to create your account
            </lk-card-description>
          </lk-card-header>
          <lk-card-content>
            <form (submit)="onSubmit($event)">
              <lk-field-group>
                <lk-field>
                  <label lkFieldLabel for="signup01-name">Full Name</label>
                  <input
                    lkInput
                    id="signup01-name"
                    type="text"
                    autocomplete="name"
                    placeholder="John Doe"
                    required
                  />
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup01-email">Email</label>
                  <input
                    lkInput
                    id="signup01-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                  <p lkFieldDescription>
                    We'll use this to contact you. We will not share your email with anyone else.
                  </p>
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup01-password">Password</label>
                  <input
                    lkInput
                    id="signup01-password"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    required
                  />
                  <p lkFieldDescription>Must be at least 8 characters long.</p>
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup01-confirm">Confirm Password</label>
                  <input
                    lkInput
                    id="signup01-confirm"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    required
                  />
                  <p lkFieldDescription>Please confirm your password.</p>
                </lk-field>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Create Account</button>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Sign up with Google
                  </button>
                  <lk-field-description class="px-6 text-center">
                    Already have an account?
                    <a href="#signin" (click)="$event.preventDefault()">Sign in</a>
                  </lk-field-description>
                </lk-field>
                @if (submitted()) {
                  <p role="status" class="text-center text-sm text-muted-foreground">
                    Account creation submitted.
                  </p>
                }
              </lk-field-group>
            </form>
          </lk-card-content>
        </lk-card>
      </div>
    </main>
  `,
})
export class Signup01Component {
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
