import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldSeparator,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-signup-04',
  imports: [
    LkButton,
    LkCard,
    LkCardContent,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldSeparator,
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div class="w-full max-w-sm md:max-w-4xl">
        <div class="flex flex-col gap-6">
          <lk-card class="overflow-hidden p-0">
            <lk-card-content class="grid p-0 md:grid-cols-2">
              <form class="p-6 md:p-8" (submit)="onSubmit($event)">
                <lk-field-group>
                  <div class="flex flex-col items-center gap-2 text-center">
                    <h1 class="text-2xl font-bold">Create your account</h1>
                    <p class="text-sm text-balance text-muted-foreground">
                      Enter your email below to create your account
                    </p>
                  </div>
                  <lk-field>
                    <label lkFieldLabel for="signup04-email">Email</label>
                    <input
                      lkInput
                      id="signup04-email"
                      type="email"
                      autocomplete="email"
                      placeholder="m@example.com"
                      required
                    />
                    <p lkFieldDescription>
                      We'll use this to contact you. We will not share your email with anyone else.
                    </p>
                  </lk-field>
                  <div class="grid grid-cols-2 gap-4">
                    <lk-field>
                      <label lkFieldLabel for="signup04-password">Password</label>
                      <input
                        lkInput
                        id="signup04-password"
                        type="password"
                        autocomplete="new-password"
                        minlength="8"
                        required
                      />
                    </lk-field>
                    <lk-field>
                      <label lkFieldLabel for="signup04-confirm">Confirm Password</label>
                      <input
                        lkInput
                        id="signup04-confirm"
                        type="password"
                        autocomplete="new-password"
                        minlength="8"
                        required
                      />
                    </lk-field>
                  </div>
                  <p lkFieldDescription>Must be at least 8 characters long.</p>
                  <lk-field>
                    <button lkButton type="submit" class="w-full">Create Account</button>
                  </lk-field>
                  <lk-field-separator>Or continue with</lk-field-separator>
                  <lk-field class="grid grid-cols-3 gap-4">
                    <button lkButton variant="outline" type="button" aria-label="Sign up with Apple">
                      Apple
                    </button>
                    <button lkButton variant="outline" type="button" aria-label="Sign up with Google">
                      Google
                    </button>
                    <button lkButton variant="outline" type="button" aria-label="Sign up with Meta">
                      Meta
                    </button>
                  </lk-field>
                  <lk-field-description class="text-center">
                    Already have an account?
                    <a href="#signin" (click)="$event.preventDefault()">Sign in</a>
                  </lk-field-description>
                  @if (submitted()) {
                    <p role="status" class="text-center text-sm text-muted-foreground">
                      Account creation submitted.
                    </p>
                  }
                </lk-field-group>
              </form>
              <div class="relative hidden bg-muted md:block">
                <img
                  src="/placeholder.svg"
                  alt="Workspace preview"
                  class="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
              </div>
            </lk-card-content>
          </lk-card>
          <p class="px-6 text-center text-xs text-muted-foreground">
            By clicking continue, you agree to our
            <a href="#terms" (click)="$event.preventDefault()" class="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </a>
            and
            <a href="#privacy" (click)="$event.preventDefault()" class="underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </a>.
          </p>
        </div>
      </div>
    </main>
  `,
})
export class Signup04Component {
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
